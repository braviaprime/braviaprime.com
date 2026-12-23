import { PublicationRow } from '@/features/research/publication-row'
import { getFeaturedPublications, getJournalCount, PUBLICATIONS } from '@/features/research/publications'
import { m } from '@/paraglide/messages'

import { Section } from './section'

export function SelectedResearch() {
  const publications = getFeaturedPublications(3)
  const peerReviewed = PUBLICATIONS.filter((publication) => publication.peerReviewed).length
  const stats = [
    { label: m.research_stat_total(), value: PUBLICATIONS.length },
    { label: m.research_peer_reviewed(), value: peerReviewed },
    { label: m.research_stat_journals(), value: getJournalCount(PUBLICATIONS) },
  ]

  return (
    <Section
      id='research'
      title={`${m.home_research_title()} ${m.home_research_emphasis()}`}
      link={m.home_research_all()}
    >
      <div className='grid gap-10 min-[901px]:grid-cols-[1fr_1.35fr] min-[901px]:gap-16'>
        <div className='min-[901px]:sticky min-[901px]:top-28 min-[901px]:self-start'>
          <p className='max-w-[34em] text-[1.08rem]/[1.6] tracking-[-.015em] whitespace-pre-line text-link'>
            {m.home_research_description()}
          </p>
          <dl className='mt-8 flex gap-8'>
            {stats.map((stat) => (
              <div key={stat.label} className='flex flex-col-reverse gap-1'>
                <dt className='text-[.84rem] text-muted-foreground'>{stat.label}</dt>
                <dd className='text-[clamp(2.3rem,3.4vw,3rem)] leading-none font-[570] tracking-[-.04em] tabular-nums'>
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div className='min-w-0 border-t'>
          {publications.map((publication) => (
            <PublicationRow key={publication.slug} publication={publication} compact />
          ))}
        </div>
      </div>
    </Section>
  )
}
