import type { Publication } from './publications'

import { buttonVariants } from '@detent/ui/components/button'
import { Link } from '@tanstack/react-router'
import { cn } from 'cn'
import { ArrowUpRightIcon, FileTextIcon } from 'lucide-react'

import { m } from '@/paraglide/messages'

import { CiteDialog } from './cite-dialog'
import { PublicationAuthors } from './publication-authors'
import { getPublicationSource, getPublicationTypeLabel } from './publication-labels'
import { getDoiUrl, isLeadAuthor } from './publications'

type PublicationRowProps = {
  publication: Publication
  headingLevel?: 'h2' | 'h3'
  compact?: boolean
}

export function PublicationRow(props: PublicationRowProps) {
  const { publication, headingLevel = 'h3', compact = false } = props
  const Heading = headingLevel

  return (
    <article className='group/publication border-b py-8'>
      <div className='mb-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-muted-foreground'>
        <span className='text-signal-ink'>{getPublicationTypeLabel(publication.type)}</span>
        {isLeadAuthor(publication) && (
          <span className='rounded-full border border-(--edge) px-2 py-0.5 text-foreground'>
            {m.research_lead_author()}
          </span>
        )}
        {publication.peerReviewed && <span>{m.research_peer_reviewed()}</span>}
        <span aria-hidden='true'>·</span>
        <span>{publication.year}</span>
      </div>
      <Heading className='mb-3 text-lg tracking-tight text-balance md:text-xl'>
        <Link
          to='/research/$slug'
          params={{ slug: publication.slug }}
          className='hover:text-signal-ink focus-visible:text-signal-ink'
        >
          {publication.title}
        </Link>
      </Heading>
      <PublicationAuthors authors={publication.authors} className='mb-2 text-sm' />
      <p className='text-sm text-muted-foreground italic'>{getPublicationSource(publication)}</p>
      {!compact && (
        <div className='mt-5 -ml-2.5 flex flex-wrap items-center gap-1'>
          <a
            href={publication.pdf}
            target='_blank'
            rel='noopener'
            className={cn(buttonVariants({ variant: 'ghost', size: 'sm' }))}
          >
            <FileTextIcon aria-hidden='true' data-icon='inline-start' />
            {m.research_read_pdf()}
          </a>
          {publication.doi && (
            <a
              href={getDoiUrl(publication.doi)}
              target='_blank'
              rel='noopener noreferrer'
              className={cn(buttonVariants({ variant: 'ghost', size: 'sm' }), 'font-mono text-xs')}
            >
              DOI
              <ArrowUpRightIcon aria-hidden='true' data-icon='inline-end' />
            </a>
          )}
          <CiteDialog publication={publication} />
        </div>
      )}
    </article>
  )
}
