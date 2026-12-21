import type { Publication, PublicationAuthor } from './publications'

import { getDoiUrl } from './publications'

export type CitationFormat = 'apa' | 'ieee' | 'bibtex'

export const CITATION_FORMATS: Array<{ id: CitationFormat; label: string }> = [
  { id: 'apa', label: 'APA' },
  { id: 'ieee', label: 'IEEE' },
  { id: 'bibtex', label: 'BibTeX' },
]

function initials(given: string) {
  return given
    .split(/[\s.]+/)
    .filter(Boolean)
    .map((part) => `${part[0]?.toUpperCase()}.`)
    .join(' ')
}

function apaAuthor(author: PublicationAuthor) {
  return `${author.family}, ${initials(author.given)}`
}

function ieeeAuthor(author: PublicationAuthor) {
  return `${initials(author.given)} ${author.family}`
}

function joinApaAuthors(authors: PublicationAuthor[]) {
  const names = authors.map((author) => apaAuthor(author))
  if (names.length === 1) return names[0] ?? ''
  if (names.length <= 20) return `${names.slice(0, -1).join(', ')}, & ${names.at(-1)}`
  return `${names.slice(0, 19).join(', ')}, … ${names.at(-1)}`
}

function joinIeeeAuthors(authors: PublicationAuthor[]) {
  const names = authors.map((author) => ieeeAuthor(author))
  if (names.length > 6) return `${names[0]} et al.`
  if (names.length === 1) return names[0] ?? ''
  if (names.length === 2) return `${names[0]} and ${names[1]}`
  return `${names.slice(0, -1).join(', ')}, and ${names.at(-1)}`
}

function absoluteUrl(path: string, siteUrl: string) {
  return new URL(path, siteUrl).href
}

function formatApa(publication: Publication, siteUrl: string) {
  const authors = joinApaAuthors(publication.authors)
  const year = `(${publication.year})`

  if (publication.type === 'thesis') {
    const kind = publication.degree?.startsWith('M.Sc.') ? 'Master’s dissertation' : 'Bachelor’s project'
    return `${authors} ${year}. ${publication.title} [${kind}, ${publication.institution}]. ${absoluteUrl(publication.pdf, siteUrl)}`
  }

  let source = publication.venue
  if (publication.volume) source += `, ${publication.volume}`
  if (publication.issue) source += `(${publication.issue})`
  if (publication.pages) source += `, ${publication.pages}`

  const link = publication.doi ? getDoiUrl(publication.doi) : absoluteUrl(publication.pdf, siteUrl)
  return `${authors} ${year}. ${publication.title}. ${source}. ${link}`
}

function formatIeee(publication: Publication, siteUrl: string) {
  const authors = joinIeeeAuthors(publication.authors)

  if (publication.type === 'thesis') {
    const kind = publication.degree?.startsWith('M.Sc.') ? 'M.Sc. dissertation' : 'B.Sc. project'
    return `${authors}, “${publication.title},” ${kind}, ${publication.institution}, Nigeria, ${publication.year}. [Online]. Available: ${absoluteUrl(publication.pdf, siteUrl)}`
  }

  const parts = [`${authors}, “${publication.title},” ${publication.venue}`]
  if (publication.volume) parts.push(`vol. ${publication.volume}`)
  if (publication.issue) parts.push(`no. ${publication.issue}`)
  if (publication.pages) parts.push(`pp. ${publication.pages}`)
  parts.push(String(publication.year))

  const citation = parts.join(', ')
  return publication.doi ? `${citation}, doi: ${publication.doi}.` : `${citation}.`
}

function escapeBibtex(value: string) {
  return value
    .replaceAll('\\', '\\textbackslash{}')
    .replaceAll(/([&%$#_{}])/g, '\\$1')
    .replaceAll('–', '--')
    .replaceAll('—', '---')
    .replaceAll(/[“”]/g, '"')
    .replaceAll(/[‘’]/g, "'")
}

const STOP_WORDS = new Set(['a', 'an', 'the', 'on', 'of', 'for', 'in', 'to', 'and', 'using', 'with'])

function getCitationKey(publication: Publication) {
  const family = (publication.authors[0]?.family ?? 'anon').toLowerCase().replaceAll(/[^a-z]/g, '')
  const word =
    publication.title
      .toLowerCase()
      .split(/[^a-z]+/)
      .find((part) => part.length > 2 && !STOP_WORDS.has(part)) ?? 'paper'
  // Theses get a suffix so they never share a key with the paper written from them.
  return `${family}${publication.year}${word}${publication.type === 'thesis' ? 'thesis' : ''}`
}

export function formatBibtex(publication: Publication, siteUrl: string) {
  const fields: Array<[string, string | undefined]> = [
    ['author', publication.authors.map((author) => `${author.family}, ${author.given}`).join(' and ')],
    ['title', publication.title],
  ]

  let entryType = 'article'

  if (publication.type === 'thesis') {
    if (publication.degree?.startsWith('M.Sc.')) {
      entryType = 'mastersthesis'
      fields.push(['school', publication.institution], ['type', publication.degree])
    } else {
      entryType = 'misc'
      fields.push(['howpublished', `${publication.degree}, ${publication.institution}`])
    }
  } else {
    fields.push(
      ['journal', publication.venue],
      ['volume', publication.volume],
      ['number', publication.issue],
      ['pages', publication.pages],
      ['issn', publication.issn],
      ['doi', publication.doi],
    )
  }

  fields.push(['year', String(publication.year)], ['url', absoluteUrl(publication.pdf, siteUrl)])

  const body = fields
    .filter((field): field is [string, string] => Boolean(field[1]))
    .map(([key, value]) => {
      if (key === 'url' || key === 'doi') return `  ${key} = {${value}}`
      // Double braces keep the title's capitalization in every bibliography style.
      if (key === 'title') return `  ${key} = {{${escapeBibtex(value)}}}`
      return `  ${key} = {${escapeBibtex(value)}}`
    })
    .join(',\n')

  return `@${entryType}{${getCitationKey(publication)},\n${body}\n}`
}

export function formatCitation(publication: Publication, format: CitationFormat, siteUrl: string) {
  if (format === 'apa') return formatApa(publication, siteUrl)
  if (format === 'ieee') return formatIeee(publication, siteUrl)
  return formatBibtex(publication, siteUrl)
}
