import type { Database } from '@detent/db'
import type { SocialProviders } from 'better-auth'

import { drizzleAdapter } from '@better-auth/drizzle-adapter/relations-v2'
import * as schema from '@detent/db/schema/auth'
import { betterAuth } from 'better-auth'
import { APIError } from 'better-auth/api'
import { admin, lastLoginMethod } from 'better-auth/plugins'
import { tanstackStartCookies } from 'better-auth/tanstack-start'

import { ENV } from './env'
import { UpdateNameInputSchema } from './schema'

export { isAPIError } from 'better-auth/api'

function getSocialProviders(): SocialProviders {
  const providers: SocialProviders = {}

  if (ENV.GOOGLE_CLIENT_ID && ENV.GOOGLE_CLIENT_SECRET) {
    providers.google = {
      clientId: ENV.GOOGLE_CLIENT_ID,
      clientSecret: ENV.GOOGLE_CLIENT_SECRET,
    }
  }

  if (ENV.GITHUB_CLIENT_ID && ENV.GITHUB_CLIENT_SECRET) {
    providers.github = {
      clientId: ENV.GITHUB_CLIENT_ID,
      clientSecret: ENV.GITHUB_CLIENT_SECRET,
    }
  }

  return providers
}

// Trust both the bare and the www form of the site address. Hosts often redirect one to the other,
// and sign-in requests from the form that SITE_URL does not name would otherwise fail with
// "Invalid origin".
export function getTrustedOrigins(url: string) {
  const { protocol, hostname, port } = new URL(url)
  const suffix = port ? `:${port}` : ''
  const origins = [`${protocol}//${hostname}${suffix}`]
  const isDomain = hostname.includes('.') && !/^[\d.]+$/.test(hostname) && !hostname.includes(':')

  if (isDomain) {
    const twin = hostname.startsWith('www.') ? hostname.slice(4) : `www.${hostname}`
    origins.push(`${protocol}//${twin}${suffix}`)
  }

  return origins
}

export function createAuth(database: Database) {
  return betterAuth({
    baseURL: ENV.BETTER_AUTH_URL,
    secret: ENV.BETTER_AUTH_SECRET,
    advanced: {
      ipAddress: {
        // Cloudflare sets cf-connecting-ip; the Vercel edge overwrites x-real-ip with the visitor's address.
        ipAddressHeaders: [process.env.VERCEL === '1' ? 'x-real-ip' : 'cf-connecting-ip'],
      },
    },
    database: drizzleAdapter(database, {
      provider: 'pg',
      schema,
      usePlural: true,
    }),
    user: {
      additionalFields: {
        passNumber: { type: 'number', required: false, input: false },
        avatarSeed: { type: 'number', required: false, input: false },
      },
    },
    databaseHooks: {
      user: {
        update: {
          before: async (user) => {
            if (user.name === undefined) return

            const result = await UpdateNameInputSchema.safeParseAsync(user)
            if (!result.success) {
              throw new APIError('BAD_REQUEST', { code: 'INVALID_DISPLAY_NAME', message: 'Invalid display name.' })
            }

            return {
              data: { ...user, ...result.data },
            }
          },
        },
      },
    },
    trustedOrigins: getTrustedOrigins(ENV.BETTER_AUTH_URL),
    socialProviders: getSocialProviders(),
    plugins: [admin(), lastLoginMethod({ storeInDatabase: true }), tanstackStartCookies()],
  })
}

export type Session = ReturnType<typeof createAuth>['$Infer']['Session']
