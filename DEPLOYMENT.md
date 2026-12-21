# Deploying braviaprime.com

The site moved from a single Next.js app to a pnpm + Turborepo monorepo. The website now lives in `apps/web` and is built with TanStack Start, Vite and Nitro. The Vercel project, its environment variables and the database each need a one-time update. Do the steps in this order.

## 1. Replace the code in the GitHub repository

Every old file (`src/`, `next.config.ts`, `bun.lock` and so on) must go, so replace the repository's contents instead of uploading the new files on top. On a computer, with the zip unpacked next to the repository:

```bash
git clone https://github.com/braviaprime/braviaprime.com.git
cd braviaprime.com
git checkout -b ocean-redesign
git rm -r -q .
cp -a ../braviaprime.com-new/. .   # the folder from the zip, hidden files included
git add -A
git commit -m "Move to the ocean redesign on TanStack Start"
git push -u origin ocean-redesign
```

Then open a pull request. Don't merge it until steps 2 and 3 are done.

## 2. Update the Vercel project

In the Vercel dashboard, open the project, then **Settings**.

**Build and Deployment**

- **Root Directory**: leave it empty (the repository root). [`vercel.json`](vercel.json) sets the framework to "Other" and gives Vercel the install and build commands, so nothing else needs to change here.
- If you had turned on an override for **Build Command**, **Install Command** or **Output Directory** for the old Next.js site, switch it off.
- **Node.js Version**: 24.x.

**Environment Variables**: make these changes for Production (and Preview, if you use preview deployments).

| Old site (Next.js)                   | New site                       | Notes                                                                                                                                |
| ------------------------------------ | ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ |
| —                                    | `ENABLE_EXPERIMENTAL_COREPACK` | **Add**, value `1`. Lets Vercel use the pnpm version pinned in `package.json`.                                                       |
| `NEXT_PUBLIC_SITE_URL`               | `SITE_URL`                     | `https://braviaprime.com`, with no slash at the end.                                                                                 |
| `DATABASE_URL`                       | `DATABASE_URL`                 | Unchanged.                                                                                                                           |
| `UPSTASH_REDIS_REST_URL`, `_TOKEN`   | unchanged                      | Old cached values are ignored automatically, so there is nothing to flush.                                                           |
| `IP_ADDRESS_SALT`                    | `IP_ADDRESS_SALT`              | Must now be at least 32 characters. If yours is shorter, make a new one: past likes stay, but visitors can like each post once more. |
| `BETTER_AUTH_SECRET`                 | `BETTER_AUTH_SECRET`           | At least 32 characters.                                                                                                              |
| `JWT_SECRET`                         | `JWT_SECRET`                   | Now required, at least 32 characters (`openssl rand -hex 32`).                                                                       |
| —                                    | `RESEND_FROM_EMAIL`            | **Add.** Sender for notification emails, e.g. `Bravíaprime <noreply@braviaprime.com>`. Required even without Resend.                 |
| `CLOUDFLARE_R2_ENDPOINT`             | `R2_ENDPOINT`                  | Rename.                                                                                                                              |
| `CLOUDFLARE_R2_ACCESS_KEY_ID`        | `R2_ACCESS_KEY_ID`             | Rename.                                                                                                                              |
| `CLOUDFLARE_R2_SECRET_ACCESS_KEY`    | `R2_SECRET_ACCESS_KEY`         | Rename.                                                                                                                              |
| `CLOUDFLARE_R2_BUCKET_NAME`          | `R2_BUCKET`                    | Rename.                                                                                                                              |
| `CLOUDFLARE_R2_PUBLIC_URL`           | `R2_PUBLIC_URL`                | Rename; no slash at the end.                                                                                                         |
| `NEXT_PUBLIC_UMAMI_URL`              | `UMAMI_URL`                    | Rename.                                                                                                                              |
| `NEXT_PUBLIC_UMAMI_WEBSITE_ID`       | `UMAMI_WEBSITE_ID`             | Rename.                                                                                                                              |
| `POSTHOG_*`, `NEXT_PUBLIC_POSTHOG_*` | —                              | No longer used; you can delete them.                                                                                                 |
| —                                    | `IPINFO_TOKEN`                 | Optional. Shows the country of each signed-in session on the account page ([ipinfo.io](https://ipinfo.io/developers), free plan).    |

These keep their names: `SPOTIFY_CLIENT_ID`, `SPOTIFY_CLIENT_SECRET`, `SPOTIFY_REFRESH_TOKEN`, `GOOGLE_API_KEY`, `GITHUB_TOKEN`, `WAKATIME_API_KEY`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET`, `DISCORD_WEBHOOK_URL`, `RESEND_API_KEY`, `AUTHOR_EMAIL`. Sign-in still uses `/api/auth/callback/github` and `/api/auth/callback/google`, so the GitHub and Google OAuth apps need no changes.

The full list, with types and descriptions, is in [`apps/web/.env.schema`](apps/web/.env.schema). The build checks every value against it and stops with a table naming any variable that is missing or wrong.

How the environment reaches the site on Vercel: the values are checked at build time and bundled into the server function, never into browser code. After changing a variable, redeploy so the new value is used.

## 3. Back up the database

Take a backup before anything touches the database: your provider's backup or branch feature (Neon, Supabase, Vercel Postgres), or

```bash
pg_dump "$DATABASE_URL" --format=custom --file=braviaprime-before-upgrade.dump
```

## 4. Deploy

Merge the pull request (or push to `main`). Vercel runs:

```bash
pnpm install --frozen-lockfile
pnpm --filter '@repo/web...' run env:generate
VITE_COMMIT_SHA=$VERCEL_GIT_COMMIT_SHA pnpm --filter '@repo/web...' run build
```

The build writes Vercel's Build Output folder (`.vercel/output`) at the repository root. The footer links to the deployed commit.

Pages, research, PDFs and blog posts work as soon as the deployment is live. Comments, likes, the guestbook and sign-in need step 5.

## 5. Upgrade the database (one time)

The new site uses new table names, so the old data has to be moved. [`packages/db/upgrade/from-nextjs-site.sql`](packages/db/upgrade/from-nextjs-site.sql) does it in one transaction: if anything fails, nothing changes.

- It moves the old tables into a schema called `legacy` (nothing is deleted).
- It creates the new tables and marks the new migration as applied.
- It copies users, sign-in accounts, active sessions, post views and likes, comments, comment votes, guestbook messages, notification settings and unsubscribes.
- It refuses to run on a database that was already upgraded.

Run it right after the new deployment is live (the old site stops working with the database once it runs). Either paste the whole file into your provider's SQL editor, or run:

```bash
psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -f packages/db/upgrade/from-nextjs-site.sql
```

Then check the guestbook, a blog post's comments and signing in. When everything looks right, you can drop the old copy:

```sql
DROP SCHEMA legacy CASCADE;
```

Starting with an empty database instead? Point `DATABASE_URL` at it and run `pnpm db:migrate` from the repository root. Future schema changes also go through `pnpm db:migrate`.

## Self-hosting with Docker instead

The [`Dockerfile`](Dockerfile) builds a Node.js server image. It reads a `.env` file next to it at build time and starts the server with `node --import varlock/auto-load .output/server/index.mjs`. [`docker-compose.yaml`](docker-compose.yaml) is only for local Postgres and Redis.
