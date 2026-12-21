import { ExternalLink } from '@repo/ui/components/external-link'
import { createFileRoute, notFound } from '@tanstack/react-router'
import { ArrowRightIcon, DownloadIcon } from 'lucide-react'

import { OceanPage } from '@/components/ocean-page'
import { PageHeader } from '@/components/page-header'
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
    <OceanPage>
      <PageHeader title={page.title} description={m.research_intro()}>
        <div className='mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm'>
          <ExternalLink href={SITE.socials.orcid} className='group inline-flex items-center gap-2 text-link'>
            {m.research_orcid()}
            <ArrowRightIcon
              aria-hidden='true'
              className='size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-1 motion-safe:group-focus-visible:translate-x-1'
            />
          </ExternalLink>
          <a
            href='/research.bib'
            download='braviaprime-publications.bib'
            className='inline-flex items-center gap-2 text-link'
          >
            <DownloadIcon aria-hidden='true' className='size-4' />
            {m.research_download_bibtex()}
          </a>
        </div>
      </PageHeader>
      <div className='mb-16 grid gap-10 border-t pt-8 md:mb-24 md:grid-cols-[1fr_auto] md:gap-16'>
        <div>
          <h2 className='mb-5 text-xs text-muted-foreground'>{m.research_interests_label()}</h2>
          <ul className='grid gap-x-8 gap-y-3 text-lg tracking-tight sm:grid-cols-2'>
            {INTERESTS.map((interest) => (
              <li key={interest()} className='flex gap-3'>
                <span aria-hidden='true' className='mt-3 h-px w-4 shrink-0 bg-primary' />
                {interest()}
              </li>
            ))}
          </ul>
        </div>
        <dl className='flex gap-8 md:gap-10'>
          {stats.map((stat) => (
            <div key={stat.label} className='flex flex-col-reverse gap-1'>
              <dt className='text-xs text-muted-foreground'>{stat.label}</dt>
              <dd className='font-serif text-5xl text-primary tabular-nums'>{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <PublicationBrowser publications={PUBLICATIONS} />
    </OceanPage>
  )
}
