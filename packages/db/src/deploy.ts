// Brings the production database up to the current schema during a Vercel production build.
//
// 1. Works out which generation the database is: empty, the original Next.js site, the previous
//    redesign, or current.
// 2. Runs the matching one-time upgrade from ../upgrade (each one is a single transaction that refuses
//    to touch the wrong database).
// 3. Applies any migrations that are still pending.
//
// It only runs when VERCEL_ENV is "production", so preview deployments never change the production data.
// Run it yourself with `pnpm --filter @detent/db db:deploy -- --force`.
import { readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

import { consola } from 'consola'
import { drizzle } from 'drizzle-orm/node-postgres'
import { migrate } from 'drizzle-orm/node-postgres/migrator'
import pg from 'pg'

type Generation = 'empty' | 'nextjs' | 'previous' | 'current' | 'unknown'

const forced = process.argv.includes('--force')
const url = process.env.DATABASE_URL

async function detect(client: pg.Client): Promise<Generation> {
  const { rows } = await client.query<{ name: string }>(
    `select table_name as name from information_schema.tables where table_schema = 'public' and table_type = 'BASE TABLE'`,
  )
  const tables = new Set(rows.map((row) => row.name))
  if (tables.size === 0) return 'empty'
  if (tables.has('messages') && tables.has('votes') && !tables.has('guestbook_messages')) return 'nextjs'
  if (tables.has('guestbook_messages') && tables.has('guestbook_visitors')) return 'current'
  if (tables.has('guestbook_messages') && tables.has('comment_votes')) return 'previous'
  return 'unknown'
}

async function upgrade(client: pg.Client, file: string) {
  const sql = await readFile(new URL(`../upgrade/${file}`, import.meta.url), 'utf-8')
  try {
    await client.query(sql)
  } catch (error) {
    await client.query('ROLLBACK').catch(() => {})
    throw error
  }
}

async function main() {
  if (!forced && process.env.VERCEL_ENV !== 'production') {
    consola.info('Database deploy skipped: it runs on Vercel production builds, or with --force.')
    return
  }
  if (!url) {
    consola.warn('Database deploy skipped: DATABASE_URL is not set for this build.')
    return
  }

  const client = new pg.Client({ connectionString: url, connectionTimeoutMillis: 15_000 })
  await client.connect()
  try {
    const generation = await detect(client)
    consola.info(`Database generation: ${generation}`)

    if (generation === 'unknown') {
      throw new Error(
        'The database has tables this site does not recognize. Nothing was changed. See DEPLOYMENT.md → "Database".',
      )
    }
    if (generation === 'nextjs') {
      consola.start('Upgrading the original site database (old tables are kept in the "legacy" schema)…')
      await upgrade(client, 'from-nextjs-site.sql')
      consola.success('Upgraded from the original site.')
    }
    if (generation === 'previous') {
      consola.start('Upgrading the previous redesign database…')
      await upgrade(client, 'from-previous-version.sql')
      consola.success('Upgraded from the previous redesign.')
    }
  } finally {
    await client.end()
  }

  const db = drizzle({ connection: { connectionString: url, max: 1, connectionTimeoutMillis: 15_000 } })
  try {
    await migrate(db, { migrationsFolder: fileURLToPath(new URL('migrations', import.meta.url)) })
    consola.success('Database schema is current.')
  } finally {
    await db.$client.end()
  }
}

try {
  await main()
} catch (error) {
  consola.error(error)
  consola.error('The database was not changed by the failed step. The previous deployment stays live.')
  process.exitCode = 1
}
