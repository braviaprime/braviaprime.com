import { buttonVariants } from '@repo/ui/components/button'
import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import { cn } from 'cn'
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon, FileTextIcon } from 'lucide-react'

import { OceanPage } from '@/components/ocean-page'
import { getProject } from '@/features/projects/projects.functions'
import { createCitationMeta, getCitationAuthors } from '@/features/research/citation-meta'
import { CitationPanel } from '@/features/research/citation-panel'
import { PublicationAuthors } from '@/features/research/publication-authors'
import { getPublicationSource, getPublicationTypeLabel } from '@/features/research/publication-labels'
import { findPublication, getAdjacentPublication, getDoiUrl, isLeadAuthor } from '@/features/research/publications'
import { createJsonLdPublication } from '@/lib/json-ld'
import { createSeoHead } from '@/lib/seo'
import { m } from '@/paraglide/messages'
import { getLocale } from '@/paraglide/runtime'

export const Route = createFileRoute('/_main/research/$slug')({
  loader: async ({ params }) => {
    const publication = findPublication(params.slug)

    if (!publication) throw notFound()

    const locale = getLocale()
    const project = publication.relatedProject
      ? await getProject({ data: { slug: publication.relatedProject, locale } })
      : null

    return { slug: publication.slug, locale, projectTitle: project?.title ?? null }
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {}

    const publication = findPublication(loaderData.slug)
    if (!publication) return {}

    const { locale } = loaderData
    const pathname = `/research/${publication.slug}` as const
    const head = createSeoHead({
      title: publication.title,
      description: publication.summary,
      pathname,
      locale,
      type: 'article',
      publishedAt: publication.sortDate,
      jsonLd: createJsonLdPublication({ publication, locale }),
    })

    return { ...head, meta: [...head.meta, ...createCitationMeta(publication)] }
  },
  component: RouteComponent,
})

function RouteComponent() {
  const { slug, projectTitle } = Route.useLoaderData()
  const publication = findPublication(slug)
  const next = getAdjacentPublication(slug)

  if (!publication) return null

  return (
    <OceanPage>
      {getCitationAuthors(publication).map((author) => (
        <meta key={author} name='citation_author' content={author} />
      ))}
      <Link to='/research' className='group mb-10 inline-flex items-center gap-3 text-sm text-link md:mb-14'>
        <ArrowLeftIcon
          className='size-4 motion-safe:transition-transform motion-safe:group-hover:-translate-x-1 motion-safe:group-focus-visible:-translate-x-1'
          aria-hidden='true'
        />
        {m.research_all()}
      </Link>
      <header className='mb-12 max-w-5xl md:mb-16'>
        <div className='mb-6 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-muted-foreground'>
          <span className='text-primary'>{getPublicationTypeLabel(publication.type)}</span>
          {isLeadAuthor(publication) && (
            <span className='rounded-full border border-primary/40 px-2.5 py-0.5 text-xs text-primary'>
              {m.research_lead_author()}
            </span>
          )}
          {publication.peerReviewed && <span>{m.research_peer_reviewed()}</span>}
          <span aria-hidden='true'>·</span>
          <span>{publication.year}</span>
        </div>
        <h1 className='mb-8 text-4xl tracking-tight text-balance md:text-5xl lg:text-6xl'>{publication.title}</h1>
        <PublicationAuthors authors={publication.authors} className='mb-3 text-lg' />
        <p className='text-muted-foreground/80 italic'>{getPublicationSource(publication)}</p>
        <div className='mt-8 flex flex-wrap items-center gap-2'>
          <a href={publication.pdf} target='_blank' rel='noopener' className={cn(buttonVariants({ size: 'lg' }))}>
            <FileTextIcon aria-hidden='true' data-icon='inline-start' />
            {m.research_read_pdf()}
          </a>
          {publication.doi && (
            <a
              href={getDoiUrl(publication.doi)}
              target='_blank'
              rel='noopener noreferrer'
              className={cn(buttonVariants({ variant: 'outline', size: 'lg' }))}
            >
              <span className='font-mono text-xs'>DOI</span>
              {publication.doi}
              <ArrowUpRightIcon aria-hidden='true' data-icon='inline-end' />
            </a>
          )}
          <span className='px-2 text-sm text-muted-foreground'>{m.research_open_access()}</span>
        </div>
      </header>
      <div className='mb-16 grid gap-12 border-t pt-10 md:mb-24 lg:grid-cols-[1fr_1fr] lg:gap-16'>
        <section aria-labelledby='summary-title'>
          <h2 id='summary-title' className='mb-5 text-xs text-muted-foreground'>
            {m.research_summary()}
          </h2>
          <p className='mb-8 text-lg/relaxed text-foreground/90'>{publication.summary}</p>
          <h2 className='mb-4 text-xs text-muted-foreground'>{m.research_keywords()}</h2>
          <ul className='flex flex-wrap gap-2'>
            {publication.keywords.map((keyword) => (
              <li key={keyword} className='rounded-full border px-3 py-1 text-sm text-muted-foreground'>
                {keyword}
              </li>
            ))}
          </ul>
          {publication.relatedProject && (
            <Link
              to='/projects/$slug'
              params={{ slug: publication.relatedProject }}
              className='group mt-10 inline-flex items-center gap-2 text-sm text-primary'
            >
              {m.research_related_project()}
              {projectTitle && <span className='text-foreground'>{projectTitle}</span>}
              <ArrowRightIcon
                aria-hidden='true'
                className='size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-1 motion-safe:group-focus-visible:translate-x-1'
              />
            </Link>
          )}
        </section>
        <section aria-labelledby='cite-title'>
          <h2 id='cite-title' className='mb-5 text-xs text-muted-foreground'>
            {m.research_cite_title()}
          </h2>
          <CitationPanel publication={publication} />
        </section>
      </div>
      {next && (
        <div className='border-y py-11 sm:py-20'>
          <Link
            to='/research/$slug'
            params={{ slug: next.slug }}
            className='group flex items-center justify-between gap-5 md:gap-8'
          >
            <div className='min-w-0'>
              <span className='mb-6 block text-xs text-muted-foreground'>{m.research_next()}</span>
              <h2 className='mb-5 text-3xl tracking-tight text-balance md:text-4xl'>{next.title}</h2>
              <p className='leading-relaxed text-muted-foreground/80'>{getPublicationSource(next)}</p>
            </div>
            <ArrowRightIcon
              aria-hidden='true'
              className='size-7 shrink-0 motion-safe:transition-transform motion-safe:group-hover:translate-x-1 motion-safe:group-focus-visible:translate-x-1'
            />
          </Link>
        </div>
      )}
    </OceanPage>
  )
}
