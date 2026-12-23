<a href="https://www.braviaprime.com">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/images/hero-dark.webp">
    <img alt="Olanrewaju Toyyib · BP–01, an ivory field console with a live display, a rotary dial and three keys" src=".github/images/hero-light.webp" width="100%">
  </picture>
</a>

This is the source of [braviaprime.com](https://www.braviaprime.com), the portfolio, blog and research home of Olanrewaju Toyyib, a full-stack engineer and AI researcher in Ilorin, Nigeria.

Every page is played on an instrument. Turn the dial on the home page to browse my projects, switch it to the clock to travel from Ilorin to Munich, London and New York, or press the teal key to open what you have selected.

[Visit braviaprime.com](https://www.braviaprime.com) · [Deploy it](DEPLOYMENT.md) · [Run it locally](docs/development.md)

## The Bravíaprime collection

![Six instruments of the Bravíaprime collection: a field console, a cartridge, a signal board, a data deck, a slide viewer and a receiver](.github/images/collection.webp)

Each instrument is a Blender render with an ivory shell, graphite trays and a teal signal line. The screens, keys and dials on top are live HTML and canvas, placed with projected coordinates so they stay aligned as the image scales.

| Instrument          | Page                                 | What you do with it                                      |
| ------------------- | ------------------------------------ | -------------------------------------------------------- |
| BP–01 Field Console | Home                                 | Turn the dial through projects, music, stats and clock   |
| BP–02 Cartridge     | [Blog](apps/web/src/features/posts/) | Every article is a cartridge with its own label          |
| BP–03 Signal Board  | Guestbook                            | Recent visitors light up as pixel avatars                |
| BP–04 Data Deck     | Dashboard                            | Page views, coding time, GitHub and music on one dial    |
| BP–05 Slide Viewer  | About                                | Pull the lever to move through four chapters of my story |
| BP–06 Desk          | Uses                                 | Tap a pin on the desk to see the gear behind it          |
| BP–08 Receiver      | Not found                            | Tune the dial to find another channel                    |
| BP–09 Monitor       | Admin                                | Traffic trends for the site owner                        |
| BP–10 Printer       | Email notifications                  | Prints a slip for each comment and reply                 |

| [Uses desk](apps/web/src/routes/_main/uses.tsx)                           | [Slide viewer](apps/web/src/routes/_main/-components/about/album.tsx)          |
| ------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| ![The BP–06 desk with pins on each device](.github/images/desk.webp)      | ![The BP–05 slide viewer showing the first chapter](.github/images/album.webp) |
| **[Receiver](apps/web/src/components/receiver.tsx)**                      |                                                                                |
| ![The BP–08 receiver on the not-found page](.github/images/receiver.webp) |                                                                                |

## Research

The [research hub](apps/web/src/features/research/) lists my papers and theses with filters, search and a page for each publication. Every entry has ready-to-copy APA, IEEE and BibTeX citations, the whole list downloads as one `research.bib` file, and each page carries the Highwire Press tags that Google Scholar, Zotero and Mendeley read.

## Codebase

| Area                         | Implementation                                                                  |
| ---------------------------- | ------------------------------------------------------------------------------- |
| [Web](apps/web/)             | TanStack Start, React, TypeScript, TanStack Query and Paraglide (six languages) |
| [Detent](packages/ui/)       | Base UI and Tailwind CSS, with a [Storybook catalog](apps/storybook/)           |
| [Content](packages/mdx/)     | MDX, syntax highlighting and [sharing cards](apps/web/README.md#sharing-images) |
| [API](packages/api/)         | oRPC, [Better Auth](packages/auth/) and [React Email](packages/email/)          |
| [Storage](packages/db/)      | PostgreSQL with Drizzle ORM and [Redis](packages/kv/)                           |
| [Tooling](packages/scripts/) | pnpm, Turborepo, Vite, Vitest and Playwright                                    |

## Credits and license

This site is built on [Nelson Lai's open-source portfolio](https://github.com/nelsonlaidev/nelsonlai.dev) and its Detent design system. Thank you, Nelson. The code is licensed under the [GNU AGPL v3 only](LICENSE), like the original, and the [third-party notices](NOTICE.md) list what else it includes.

The Bravíaprime instruments, renders, illustrations, logo and my own writing are separate from the code. See [artwork and content](ASSETS.md).

[Olanrewaju Toyyib](https://github.com/braviaprime) · [ORCID](https://orcid.org/0000-0002-9286-5110) · [Say hello in the guestbook](https://www.braviaprime.com/guestbook)
