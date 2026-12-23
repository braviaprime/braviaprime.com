import { ExternalLink } from '@detent/ui/components/external-link'
import { createFileRoute, notFound } from '@tanstack/react-router'
import { cn } from 'cn'
import { ArrowRightIcon, DownloadIcon } from 'lucide-react'

import { actionStyle } from '@/components/action-styles'
import { deviceTitle, infoHeading, infoIntro, infoPage, infoSection, infoStage } from '@/features/pages/info-layout'
import { getPage } from '@/features/pages/pages.functions'
import { PublicationBrowser } from '@/features/research/publication-browser'
import { getJournalCount, PUBLICATIONS, sortPublications } from '@/features/research/publications'
import { createJsonLdCollectionPage } from '@/lib/json-ld'
import { createSeoHead } from '@/lib/seo'
import { SITE } from '@/lib/site'
import { getLocalizedUrl } from '@/lib/url'
import { m } from '@/paraglide/messages'
import { getLocale } from '@/paraglide/runtime'

export const Route = createFileRoute('/_main/research/')({
  loader: async () => {
    const locale = getLocale()
    const page = await getPage({ data: { slug: 'research', locale } })

    if (!page) throw notFound()

    return { page, locale }
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {}

    const { page, locale } = loaderData
    const pathname = '/research'
    const head = createSeoHead({
      title: page.title,
      description: page.description,
      pathname,
      locale,
      jsonLd: createJsonLdCollectionPage({
        title: page.title,
        description: page.description,
        pathname,
        locale,
        items: sortPublications(PUBLICATIONS).map((publication) => ({
          item: {
            '@type': publication.type === 'thesis' ? 'Thesis' : 'ScholarlyArticle',
            name: publication.title,
            url: getLocalizedUrl(`/research/${publication.slug}`, locale),
            datePublished: String(publication.year),
          },
        })),
      }),
    })

    return {
      ...head,
      links: [
        ...head.links,
        { rel: 'alternate', type: 'application/x-bibtex', title: 'BibTeX', href: '/research.bib' },
      ],
    }
  },
  component: RouteComponent,
})

const INTERESTS = [
  m.research_interest_proctoring,
  m.research_interest_responsible_ai,
  m.research_interest_scheduling,
  m.research_interest_medical,
]

function RouteComponent() {
  const { page } = Route.useLoaderData()
  const peerReviewed = PUBLICATIONS.filter((publication) => publication.peerReviewed).length

  const stats = [
    { label: m.research_stat_total(), value: PUBLICATIONS.length },
    { label: m.research_peer_reviewed(), value: peerReviewed },
    { label: m.research_stat_journals(), value: getJournalCount(PUBLICATIONS) },
  ]

  return (
    <div className={infoPage}>
      <div className='grid items-center gap-10 min-[921px]:grid-cols-[minmax(0,1fr)_minmax(0,.78fr)]'>
        <div>
          <h1 className={deviceTitle}>{page.title}</h1>
          <p className={cn(infoIntro, 'whitespace-pre-line')}>{m.research_intro()}</p>
          <div className='mt-[1.6rem] flex flex-wrap items-center gap-[.82rem] max-[921px]:gap-2.5'>
            <ExternalLink href={SITE.socials.orcid} className={actionStyle}>
              {m.research_orcid()}
              <ArrowRightIcon aria-hidden='true' />
            </ExternalLink>
            <a href='/research.bib' download='braviaprime-publications.bib' className={actionStyle}>
              <DownloadIcon aria-hidden='true' />
              {m.research_download_bibtex()}
            </a>
          </div>
        </div>
        <div aria-hidden='true' className={cn(infoStage, 'mx-auto w-full max-w-[33rem] max-[920px]:hidden')}>
          <img
            src='/images/devices/research.webp'
            width={1100}
            height={740}
            alt=''
            fetchPriority='high'
            className='w-full drop-shadow-[1px_16px_14px_#1213162e] motion-safe:animate-in motion-safe:duration-700 motion-safe:fade-in'
          />
        </div>
      </div>

      <section
        className={cn(
          infoSection,
          'mt-[clamp(2.6rem,5vw,4rem)] grid gap-10 pt-[clamp(2rem,3.6vw,3rem)] pb-[clamp(2.4rem,4vw,3.4rem)] min-[801px]:grid-cols-[1fr_auto] min-[801px]:gap-16',
        )}
      >
        <div>
          <h2 className='mb-5 text-[.92rem] text-muted-foreground'>{m.research_interests_label()}</h2>
          <ul className='grid gap-x-8 gap-y-3 text-[clamp(1.05rem,1.3vw,1.2rem)] tracking-[-.015em] min-[641px]:grid-cols-2'>
            {INTERESTS.map((interest) => (
              <li key={interest()} className='flex gap-3'>
                <span aria-hidden='true' className='mt-[.8em] h-px w-4 shrink-0 bg-(--orange)' />
                {interest()}
              </li>
            ))}
          </ul>
        </div>
        <dl className='flex gap-8 min-[801px]:gap-10'>
          {stats.map((stat) => (
            <div key={stat.label} className='flex flex-col-reverse gap-1'>
              <dt className='text-[.86rem] text-muted-foreground'>{stat.label}</dt>
              <dd className='text-[clamp(2.6rem,4vw,3.4rem)] leading-none font-[570] tracking-[-.04em] text-foreground tabular-nums'>
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={cn(infoSection, 'pt-[clamp(2rem,3.6vw,3rem)] pb-(--page-gap)')}>
        <h2 className={cn(infoHeading, 'mb-8')}>{m.research_all()}</h2>
        <PublicationBrowser publications={PUBLICATIONS} />
      </section>
    </div>
  )
}
