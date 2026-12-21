import { Link } from '@tanstack/react-router'
import { ArrowRightIcon } from 'lucide-react'

import { PublicationRow } from '@/features/research/publication-row'
import { getFeaturedPublications, PUBLICATIONS } from '@/features/research/publications'
import { m } from '@/paraglide/messages'

import { Section } from './section'
import { SectionHeading } from './section-heading'

export function SelectedResearch() {
  const publications = getFeaturedPublications(3)
  const peerReviewed = PUBLICATIONS.filter((publication) => publication.peerReviewed).length

  return (
    <Section id='research' className='grid gap-10 py-24 md:grid-cols-[1fr_1.05fr] md:gap-16 md:py-36'>
      <div className='md:sticky md:top-32 md:self-start'>
        <SectionHeading
          id='research-title'
          title={m.home_research_title()}
          emphasis={m.home_research_emphasis()}
          description={m.home_research_description()}
        />
        <dl className='mt-10 flex gap-10'>
          <div className='flex flex-col-reverse gap-1'>
            <dt className='text-xs text-muted-foreground'>{m.research_stat_total()}</dt>
            <dd className='font-serif text-5xl text-primary tabular-nums'>{PUBLICATIONS.length}</dd>
          </div>
          <div className='flex flex-col-reverse gap-1'>
            <dt className='text-xs text-muted-foreground'>{m.research_peer_reviewed()}</dt>
            <dd className='font-serif text-5xl text-primary tabular-nums'>{peerReviewed}</dd>
          </div>
        </dl>
      </div>
      <div className='min-w-0'>
        <div className='mb-8 border-t'>
          {publications.map((publication) => (
            <PublicationRow key={publication.slug} publication={publication} compact />
          ))}
        </div>
        <Link to='/research' className='group inline-flex items-center gap-2 text-sm text-primary'>
          {m.home_research_all()}
          <ArrowRightIcon
            className='size-5 motion-safe:transition-transform motion-safe:group-hover:translate-x-1 motion-safe:group-focus-visible:translate-x-1'
            aria-hidden='true'
          />
        </Link>
      </div>
    </Section>
  )
}
