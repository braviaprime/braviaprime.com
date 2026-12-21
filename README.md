<div align="center">
  <a href="https://braviaprime.com">
    <img alt="Bravíaprime homepage" src=".github/images/header.png" width="100%">
  </a>

  <h1>braviaprime.com</h1>

  <p>
    <strong>Software at the surface. Research in the deep.</strong><br />
    The personal site, research hub and blog of Olanrewaju Toyyib Olaitan, full-stack engineer and AI researcher.
  </p>

  <p>
    <a href="https://braviaprime.com">Live site</a> •
    <a href="#whats-inside">What's inside</a> •
    <a href="#local-development">Local development</a> •
    <a href="DEPLOYMENT.md">Deploying</a> •
    <a href="#credits">Credits</a>
  </p>

  <p>
    <img src="https://img.shields.io/badge/TanStack_Start-111111?style=for-the-badge&logo=reactquery&logoColor=white" alt="TanStack Start" />
    <img src="https://img.shields.io/badge/React_19-149ECA?style=for-the-badge&logo=react&logoColor=white" alt="React 19" />
    <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Tailwind_CSS_4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4" />
    <img src="https://img.shields.io/badge/Drizzle_ORM-C5F74F?style=for-the-badge&logo=drizzle&logoColor=black" alt="Drizzle ORM" />
    <img src="https://img.shields.io/badge/pnpm_+_Turborepo-F69220?style=for-the-badge&logo=pnpm&logoColor=white" alt="pnpm and Turborepo" />
  </p>
</div>

---

## What's inside

The site is a dive: every section sits deeper in the ocean, and a depth meter on the side follows you down from the sunlight zone to the abyss.

**Research hub (new)**

- `/research` lists every paper, review and thesis with search, type filters and year groups, plus live counts of publications, peer-reviewed work and journals.
- Each publication has its own page with the abstract summary, keywords, authors, DOI, PDF and related project.
- One-click citations in APA, IEEE and BibTeX, and the whole list as a single file at [`/research.bib`](https://braviaprime.com/research.bib).
- Google Scholar `citation_*` tags and Schema.org `ScholarlyArticle` / `Thesis` data on every publication page, and a `Person` profile with ORCID and affiliation for search engines.
- Featured research on the home page, and Open Graph images generated for each paper.

**Everywhere**

- Command palette: press <kbd>Ctrl</kbd> / <kbd>⌘</kbd> + <kbd>K</kbd> to jump to any page, paper, article or project.
- Six languages (English, 繁體中文, 简体中文, 日本語, Español, Português) with a URL prefix for each language.
- Blog with MDX, comments, replies, likes and view counts; guestbook; dashboard with GitHub, YouTube and WakaTime stats; an admin area.
- Sign-in with GitHub or Google, email notifications for comments and replies, RSS feed and sitemap.

### Email notifications

<table width="100%">
  <tr>
    <td align="center" width="50%">
      <strong>Comment notification</strong><br /><br />
      <img alt="Comment notification email" src=".github/images/comment-notification-email.png" width="90%">
    </td>
    <td align="center" width="50%">
      <strong>Reply notification</strong><br /><br />
      <img alt="Reply notification email" src=".github/images/reply-notification-email.png" width="90%">
    </td>
  </tr>
</table>

## Tech stack

| Area                | Tools                                                             |
| ------------------- | ----------------------------------------------------------------- |
| Framework           | TanStack Start, React 19, Vite, Nitro                             |
| Language and checks | TypeScript, oxlint, oxfmt, cspell, knip, Lefthook                 |
| Data                | PostgreSQL with Drizzle ORM, Upstash Redis (cache, rate limiting) |
| API and auth        | oRPC, Better Auth                                                 |
| Content             | MDX via Content Collections, Shiki                                |
| Languages           | Paraglide JS (inlang)                                             |
| UI                  | Base UI, Tailwind CSS 4, Storybook                                |
| Environment         | varlock (typed, validated `.env.schema`)                          |
| Tests               | Vitest, Playwright                                                |

## Repository layout

```text
braviaprime.com/
├── apps/
│   ├── web/                 # The website (routes, features, content, public assets)
│   └── storybook/           # UI component workshop
├── packages/
│   ├── api/                 # oRPC routers (GitHub, YouTube, comments, likes, ...)
│   ├── auth/                # Better Auth setup
│   ├── db/                  # Drizzle schema, migrations, seed, upgrade/ SQL
│   ├── email/               # React Email templates
│   ├── kv/                  # Redis cache and rate limiting
│   ├── mdx/                 # MDX plugins
│   ├── scripts/             # README image generator
│   ├── ui/                  # Shared components
│   └── utils/               # Shared helpers
├── DEPLOYMENT.md            # Vercel, environment variables, database upgrade
└── vercel.json
```

## Local development

You'll need Node.js 24+, the pnpm version pinned in [`package.json`](package.json) (run `corepack enable` once), and Docker Compose. Run the commands below from the repository root.

Create `apps/web/.env.local` with these settings. Generate a different value for each blank secret with `openssl rand -hex 32`, and keep `IP_ADDRESS_SALT` stable. See the [environment schema](apps/web/.env.schema) for optional integrations.

```dotenv
DATABASE_URL="postgres://postgres:postgres@localhost:5432/braviaprime"
UPSTASH_REDIS_REST_URL="http://localhost:8079"
UPSTASH_REDIS_REST_TOKEN="local-uprest-token-7f3c9a2e6b1d4f80"
IP_ADDRESS_SALT=""
BETTER_AUTH_SECRET=""
JWT_SECRET=""
RESEND_FROM_EMAIL="Local Development <noreply@example.com>"
```

```bash
pnpm install
pnpm env:check
pnpm env:generate
docker compose up -d --wait
pnpm db:migrate
pnpm db:seed
pnpm dev
```

Open [localhost:3000](http://localhost:3000).

| Command                               | What it does                                  |
| ------------------------------------- | --------------------------------------------- |
| `pnpm dev`                            | Website on port 3000                          |
| `pnpm email:dev`                      | Email template preview on port 3001           |
| `pnpm storybook`                      | Component workshop on port 6006               |
| `pnpm build`                          | Production build                              |
| `pnpm lint` / `pnpm format`           | Lint and format                               |
| `pnpm typecheck`                      | Type-check every package                      |
| `pnpm test:unit` / `pnpm test:e2e`    | Unit and end-to-end tests                     |
| `pnpm i18n:check` / `pnpm spellcheck` | Translation and spelling checks               |
| `pnpm readme:images`                  | Re-create the screenshots used in this README |

## Adding a publication

1. Put the PDF in `apps/web/public/academic-writings/` (in `publication/`, `dissertation/` or `project/`).
2. Add an entry to [`apps/web/src/features/research/publications.ts`](apps/web/src/features/research/publications.ts): title, authors (mark yourself with `me: true`), year, venue, volume, issue, pages, DOI, keywords and a short summary. Set `featured: true` to show it on the home page.

The research page, the publication page, citations, `/research.bib`, the sitemap, the command palette and the Open Graph image all update from that one entry.

## Deploying

See [DEPLOYMENT.md](DEPLOYMENT.md) for the Vercel settings, the environment variables that changed from the old Next.js site, and the one-time database upgrade.

## Credits

The ocean design and the codebase this site is built on are [Seafold](https://github.com/nelsonlaidev/nelsonlai.dev) by [Nelson Lai](https://nelsonlai.dev), released under the MIT License. The research hub, publication pages, citation tools and command palette were added for this site.

## License

The code is under the [MIT License](LICENSE). The publications and their PDFs remain © their authors.
