# Deploying braviaprime.com

This version moves the site onto the newest Detent design with its own Bravíaprime instruments, fixes signing in, and upgrades the database automatically on the first production deploy. Do the steps in order. Each one takes a few minutes.

## Why signing in failed

The site is served at `https://www.braviaprime.com` (Vercel sends `braviaprime.com` there), but `SITE_URL` said `https://braviaprime.com`. Sign-in compares the page's address with `SITE_URL`, saw two different sites and refused with "Invalid origin". The code now accepts both addresses, and step 2 sets `SITE_URL` to the address your visitors actually see, which also keeps people signed in after GitHub or Google sends them back.

## 1. Put the code on GitHub

Your last push was rejected because a branch called `ocean-redesign` already exists on GitHub from the previous upload (it was merged in pull request #1). Use a new branch name instead.

In your Downloads folder, right-click `braviaprime.com-detent.zip`, choose **Extract All…** and keep the suggested folder name. Open the new `braviaprime.com-detent` folder and check that `package.json` and the `apps` folder are directly inside it. Then, in Command Prompt:

```bat
cd "C:\my website\braviaprime.com\braviaprime.com\braviaprime.com"
git checkout main
git pull
git checkout -b detent-redesign
git rm -r -q .
robocopy "%USERPROFILE%\Downloads\braviaprime.com-detent" . /E /XD .git
git add -A
git commit -m "Move to the Detent design with the Bravíaprime collection"
git push -u origin detent-redesign
```

`git rm` clears the old files so nothing from the previous version is left behind, and `robocopy` copies the new ones in, hidden files included. Robocopy reports a number when it finishes; 1 means the files were copied. If you unzipped somewhere else, change the folder in the `robocopy` line.

On GitHub, open a pull request from `detent-redesign` into `main`. Don't merge it until steps 2 to 4 are done.

## 2. Update the Vercel project

In the Vercel dashboard, open the project, then **Settings**.

**Domains**: keep `www.braviaprime.com` as the main domain with `braviaprime.com` redirecting to it, as it is now.

**Build and Deployment**: leave **Root Directory** empty and turn off any override for the build, install or output settings. [`vercel.json`](vercel.json) gives Vercel the commands. **Node.js Version**: 24.x.

**Environment Variables** (Production, and Preview if you use previews):

| Variable                                    | Value                                                                                            |
| ------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| `SITE_URL`                                  | **Change to** `https://www.braviaprime.com`, with no slash at the end. This is the sign-in fix.  |
| `BETTER_AUTH_URL`                           | Delete it if you added it. It follows `SITE_URL` by itself.                                      |
| `ENABLE_EXPERIMENTAL_COREPACK`              | `1` (keep it if it is already there). Lets Vercel use the pnpm version pinned in `package.json`. |
| `R2_*`, `GOOGLE_API_KEY`, `VITE_COMMIT_SHA` | No longer used. You can delete them.                                                             |
| `SENTRY_DSN`                                | Optional. Error reports, if you use Sentry.                                                      |
| `UMAMI_API_TOKEN`                           | Optional. Lets the dashboard read your Umami analytics.                                          |

These stay as they are: `DATABASE_URL`, `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`, `IP_ADDRESS_SALT`, `BETTER_AUTH_SECRET`, `JWT_SECRET` (each secret at least 32 characters), `RESEND_FROM_EMAIL`, and the optional `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GITHUB_TOKEN`, `WAKATIME_API_KEY`, `SPOTIFY_*`, `RESEND_API_KEY`, `AUTHOR_EMAIL`, `DISCORD_WEBHOOK_URL`, `IPINFO_TOKEN`, `UMAMI_URL` and `UMAMI_WEBSITE_ID`. The full list with descriptions is in [`apps/web/.env.schema`](apps/web/.env.schema). If one is missing or wrong, the build stops and prints a table naming it.

The values are checked and baked in at build time, so redeploy after changing any of them.

## 3. Update the sign-in apps

**GitHub**: Settings → Developer settings → OAuth Apps → your app.

- Homepage URL: `https://www.braviaprime.com`
- Authorization callback URL: `https://www.braviaprime.com/api/auth/callback/github`

**Google**: Google Cloud Console → APIs & Services → Credentials → your OAuth client.

- Authorized JavaScript origins: `https://www.braviaprime.com` and `https://braviaprime.com`
- Authorized redirect URIs: `https://www.braviaprime.com/api/auth/callback/google`

## 4. Back up the database

Use your provider's backup or branch feature (Neon, Supabase, Vercel Postgres), or run this with your database address in place of `DATABASE_URL`:

```bash
pg_dump "DATABASE_URL" --format=custom --file=braviaprime-before-upgrade.dump
```

## 5. Deploy

Merge the pull request. Vercel installs, builds, and then runs the database step (`pnpm --filter @detent/db db:deploy`), which looks at the database and does the right thing once:

| The database is             | What happens                                                                                                                                                                                                  |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| The original Next.js site's | [`from-nextjs-site.sql`](packages/db/upgrade/from-nextjs-site.sql) moves the old tables into a `legacy` schema and copies users, sign-ins, comments, likes, views and guestbook messages into the new tables. |
| The previous redesign's     | [`from-previous-version.sql`](packages/db/upgrade/from-previous-version.sql) adds visitor passes, avatars, reply threads, guest visitors, guestbook likes and replies, and moderation logs.                   |
| Empty                       | All tables are created.                                                                                                                                                                                       |
| Already current             | Nothing changes.                                                                                                                                                                                              |

Each upgrade runs in a single transaction: if anything fails, the database is left exactly as it was, the build stops, and the previous deployment stays live. The log says what went wrong. Preview deployments never touch the database; only production deploys do.

The step takes seconds. In the minute between the upgrade and the new deployment going live, the old site may show errors for comments and the guestbook.

When everything works, you can drop the copy of the original tables in your database's SQL editor:

```sql
DROP SCHEMA legacy CASCADE;
```

## 6. Check the site

- Sign in with GitHub and with Google, then reload: you should stay signed in.
- Leave a guestbook message, like a post and post a comment.
- Open the dashboard, the uses desk at night, and an article's cartridge.

If your account was an admin before, it stays one and gets visitor pass number 1. To make an account admin by hand, run `UPDATE users SET role = 'admin' WHERE email = 'you@example.com';` in the SQL editor, then sign out and in again to open `/admin`.

## Troubleshooting

| What you see                                   | What to do                                                                                                           |
| ---------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| "Invalid origin" when signing in               | `SITE_URL` doesn't match the address in the browser. Set it to `https://www.braviaprime.com` and redeploy.           |
| Sign-in works but you are signed out after it  | Same cause: the session belongs to the address in `SITE_URL`. Make it the address visitors end up on, then redeploy. |
| GitHub says the redirect URI is not associated | Update the callback URL in step 3.                                                                                   |
| The build stops with an environment table      | Add or fix the variables it names.                                                                                   |
| The build stops at "Database generation"       | Read the message under it. The database was not changed. Fix the cause and redeploy, or run the SQL file yourself.   |
| pnpm version errors                            | Add `ENABLE_EXPERIMENTAL_COREPACK=1`.                                                                                |

To run the database step from your computer instead, set `DATABASE_URL` and run `pnpm --filter @detent/db db:deploy -- --force` from the repository root.

## Making it yours

| To change                        | Edit                                                                                                                                                    |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Name, links, location, time zone | [`apps/web/src/lib/site.ts`](apps/web/src/lib/site.ts) and [`social-links.ts`](apps/web/src/lib/social-links.ts)                                        |
| Papers and theses                | [`apps/web/src/features/research/publications.ts`](apps/web/src/features/research/publications.ts) and the PDFs in `apps/web/public/academic-writings/` |
| Projects, blog posts, pages      | [`apps/web/content/`](apps/web/content/), one folder per language                                                                                       |
| Gear on the uses page            | [`apps/web/src/features/pages/equipment.ts`](apps/web/src/features/pages/equipment.ts)                                                                  |
| Interface text and translations  | [`apps/web/messages/`](apps/web/messages/)                                                                                                              |

## Self-hosting with Docker instead

The [`Dockerfile`](Dockerfile) builds a Node.js server image. It reads a `.env` file next to it at build time and starts the server with `node --import varlock/auto-load .output/server/index.mjs`. Run `pnpm db:migrate` against an empty database, or the database step above against an existing one. [`docker-compose.yaml`](docker-compose.yaml) is only for local PostgreSQL and Redis.
