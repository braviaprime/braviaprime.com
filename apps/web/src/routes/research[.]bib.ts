import { createFileRoute } from '@tanstack/react-router'

import { ENV } from '@/env'
import { formatBibtex } from '@/features/research/citation'
import { PUBLICATIONS, sortPublications } from '@/features/research/publications'
import { SITE } from '@/lib/site'

export const Route = createFileRoute('/research.bib')({
  server: {
    handlers: {
      GET: () => {
        const header = [
          `% Publications of ${SITE.scholarName}`,
          `% ${new URL('/research', ENV.SITE_URL).href}`,
          `% ORCID: ${SITE.socials.orcid}`,
          '',
        ].join('\n')

        const entries = sortPublications(PUBLICATIONS).map((publication) => formatBibtex(publication, ENV.SITE_URL))

        return new Response(`${header}\n${entries.join('\n\n')}\n`, {
          headers: {
            'Content-Type': 'application/x-bibtex; charset=utf-8',
            'Content-Disposition': 'inline; filename="braviaprime-publications.bib"',
            'Cache-Control': 'public, max-age=3600',
          },
        })
      },
    },
  },
})
