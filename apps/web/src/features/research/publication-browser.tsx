import type { Publication, PublicationType } from './publications'

import { Input } from '@detent/ui/components/input'
import { cn } from 'cn'
import { SearchIcon } from 'lucide-react'
import { useDeferredValue, useId, useState } from 'react'

import { m } from '@/paraglide/messages'

import { getPublicationTypeLabel } from './publication-labels'
import { PublicationRow } from './publication-row'
import { getAuthorName, PUBLICATION_TYPES, sortPublications } from './publications'

type PublicationBrowserProps = {
  publications: Publication[]
}

type Filter = PublicationType | 'all'

function matches(publication: Publication, query: string) {
  if (!query) return true
  const haystack = [
    publication.title,
    publication.venue,
    publication.summary,
    String(publication.year),
    ...publication.keywords,
    ...publication.authors.map(getAuthorName),
  ]
    .join(' ')
    .toLowerCase()
  return query
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((term) => haystack.includes(term))
}

export function PublicationBrowser(props: PublicationBrowserProps) {
  const { publications } = props
  const [filter, setFilter] = useState<Filter>('all')
  const [query, setQuery] = useState('')
  const deferredQuery = useDeferredValue(query.trim())
  const searchId = useId()

  const searched = sortPublications(publications).filter((publication) => matches(publication, deferredQuery))
  const visible = searched.filter((publication) => filter === 'all' || publication.type === filter)
  const years = [...new Set(visible.map((publication) => publication.year))]

  const filters: Array<{ id: Filter; label: string; count: number }> = [
    { id: 'all', label: m.research_filter_all(), count: searched.length },
    ...PUBLICATION_TYPES.map((type) => ({
      id: type,
      label: getPublicationTypeLabel(type),
      count: searched.filter((publication) => publication.type === type).length,
    })),
  ]

  return (
    <div>
      <div className='mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between'>
        <fieldset className='flex flex-wrap gap-2'>
          <legend className='sr-only'>{m.research_filter_label()}</legend>
          {filters.map((item) => (
            <button
              key={item.id}
              type='button'
              aria-pressed={filter === item.id}
              onClick={() => {
                setFilter(item.id)
              }}
              className={cn(
                'inline-flex h-8 items-center gap-2 rounded-full border px-3.5 text-sm text-muted-foreground transition-colors hover:text-foreground',
                'aria-pressed:border-(--edge-hover) aria-pressed:bg-(--white) aria-pressed:text-foreground',
              )}
            >
              {item.label}
              <span className='text-xs text-muted-foreground tabular-nums'>{item.count}</span>
            </button>
          ))}
        </fieldset>
        <div className='relative w-full md:max-w-xs'>
          <label htmlFor={searchId} className='sr-only'>
            {m.research_search_placeholder()}
          </label>
          <SearchIcon
            aria-hidden='true'
            className='pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground'
          />
          <Input
            id={searchId}
            type='search'
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
            }}
            placeholder={m.research_search_placeholder()}
            className='h-10 pl-9'
          />
        </div>
      </div>
      <p className='mb-2 text-sm text-muted-foreground' aria-live='polite'>
        {m.research_count({ count: visible.length })}
      </p>
      {visible.length === 0 && <p className='border-t py-10 text-muted-foreground'>{m.research_empty()}</p>}
      {years.map((year) => (
        <section key={year} aria-labelledby={`year-${year}`} className='grid gap-x-10 border-t md:grid-cols-[7rem_1fr]'>
          <h2
            id={`year-${year}`}
            className='pt-8 font-mono text-sm text-signal-ink md:sticky md:top-28 md:self-start md:text-base'
          >
            {year}
          </h2>
          <div className='[&>article:last-child]:border-b-0'>
            {visible
              .filter((publication) => publication.year === year)
              .map((publication) => (
                <PublicationRow key={publication.slug} publication={publication} />
              ))}
          </div>
        </section>
      ))}
    </div>
  )
}
