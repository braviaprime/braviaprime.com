import type { Publication, PublicationType } from './publications'

import { m } from '@/paraglide/messages'

export function getPublicationTypeLabel(type: PublicationType) {
  if (type === 'journal') return m.research_type_journal()
  if (type === 'review') return m.research_type_review()
  return m.research_type_thesis()
}

/** "Journal, 1(3), 279–304" or "M.Sc. dissertation, Kwara State University, Malete". */
export function getPublicationSource(publication: Publication) {
  if (publication.type === 'thesis') return `${publication.degree}, ${publication.institution}`

  let source = publication.venue
  if (publication.volume) source += `, ${publication.volume}`
  if (publication.issue) source += `(${publication.issue})`
  if (publication.pages) source += `, ${publication.pages}`
  return source
}
