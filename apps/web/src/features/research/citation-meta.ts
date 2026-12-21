import type { Publication } from './publications'

import { ENV } from '@/env'

/**
 * Highwire Press tags read by Google Scholar and reference managers (Zotero, Mendeley).
 * https://scholar.google.com/intl/en/scholar/inclusion.html#indexing
 */
export function createCitationMeta(publication: Publication) {
  // citation_author repeats once per author, which route `head` meta cannot express (it keeps one tag
  // per name), so those tags are rendered by <CitationAuthorsMeta /> and hoisted into <head> by React.
  const meta: Array<{ name: string; content: string }> = [
    { name: 'citation_title', content: publication.title },
    { name: 'citation_publication_date', content: String(publication.year) },
    { name: 'citation_pdf_url', content: new URL(publication.pdf, ENV.SITE_URL).href },
    { name: 'citation_language', content: 'en' },
    { name: 'citation_keywords', content: publication.keywords.join('; ') },
  ]

  if (publication.type === 'thesis') {
    if (publication.institution) {
      meta.push({ name: 'citation_dissertation_institution', content: publication.institution })
    }
    return meta
  }

  meta.push({ name: 'citation_journal_title', content: publication.venue })
  if (publication.volume) meta.push({ name: 'citation_volume', content: publication.volume })
  if (publication.issue) meta.push({ name: 'citation_issue', content: publication.issue })
  if (publication.pages) {
    const [first, last] = publication.pages.split(/[–-]/)
    if (first) meta.push({ name: 'citation_firstpage', content: first.trim() })
    if (last) meta.push({ name: 'citation_lastpage', content: last.trim() })
  }
  if (publication.issn) meta.push({ name: 'citation_issn', content: publication.issn })
  if (publication.doi) meta.push({ name: 'citation_doi', content: publication.doi })

  return meta
}

export function getCitationAuthors(publication: Publication) {
  return publication.authors.map((author) => `${author.family}, ${author.given}`)
}
