import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import { cn } from 'cn'
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon, FileTextIcon } from 'lucide-react'

import { actionStyle, primaryStyle } from '@/components/action-styles'
import { adjacent, infoHeading, infoPage, infoSection, infoTitle } from '@/features/pages/info-layout'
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
    <div className={infoPage}>
      {getCitationAuthors(publication).map((author) => (
        <meta key={author} name='citation_author' content={author} />
      ))}
      <Link
        to='/research'
        className='group mb-[clamp(1.6rem,3vw,2.4rem)] inline-flex items-center gap-2 text-[.94rem] text-link hover:text-foreground'
      >
        <ArrowLeftIcon
          aria-hidden='true'
          className='size-4 motion-safe:transition-transform motion-safe:group-hover:-translate-x-0.5'
        />
        {m.research_all()}
      </Link>
      <header className='max-w-[60rem] pb-[clamp(2.2rem,4vw,3.4rem)]'>
        <div className='mb-5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[.92rem] text-muted-foreground'>
          <span className='font-[520] text-signal-ink'>{getPublicationTypeLabel(publication.type)}</span>
          {isLeadAuthor(publication) && (
            <span className='rounded-full border border-(--edge) px-2.5 py-0.5 text-[.8rem] text-foreground'>
              {m.research_lead_author()}
            </span>
          )}
          {publication.peerReviewed && <span>{m.research_peer_reviewed()}</span>}
          <span aria-hidden='true'>·</span>
          <span className='font-mono'>{publication.year}</span>
        </div>
        <h1
          className={cn(
            infoTitle,
            'text-[clamp(2.3rem,4.2vw,3.9rem)] leading-[1.08] after:hidden max-[801px]:text-[clamp(2rem,8.4vw,2.9rem)]',
          )}
        >
          {publication.title}
        </h1>
        <PublicationAuthors authors={publication.authors} className='mt-6 text-[1.1rem] text-foreground' />
        <p className='mt-2 text-link italic'>{getPublicationSource(publication)}</p>
        <div className='mt-8 flex flex-wrap items-center gap-[.82rem] max-[921px]:gap-2.5'>
          <a href={publication.pdf} target='_blank' rel='noopener' className={cn(actionStyle, primaryStyle)}>
            <FileTextIcon aria-hidden='true' />
            {m.research_read_pdf()}
          </a>
          {publication.doi && (
            <a href={getDoiUrl(publication.doi)} target='_blank' rel='noopener noreferrer' className={actionStyle}>
              <span className='font-mono text-[.8rem]'>DOI</span>
              {publication.doi}
              <ArrowUpRightIcon aria-hidden='true' />
            </a>
          )}
          <span className='px-1 text-[.9rem] text-muted-foreground'>{m.research_open_access()}</span>
        </div>
      </header>

      <div
        className={cn(
          infoSection,
          'grid gap-12 pt-[clamp(2rem,3.6vw,3rem)] pb-[clamp(2.8rem,5vw,4.4rem)] min-[1001px]:grid-cols-2 min-[1001px]:gap-16',
        )}
      >
        <section aria-labelledby='summary-title'>
          <h2 id='summary-title' className={cn(infoHeading, 'mb-5')}>
            {m.research_summary()}
          </h2>
          <p className='text-[clamp(1.05rem,1.3vw,1.18rem)] leading-[1.7] tracking-[-.012em] text-link'>
            {publication.summary}
          </p>
          <h3 className='mt-8 mb-3 text-[.92rem] text-muted-foreground'>{m.research_keywords()}</h3>
          <ul className='flex flex-wrap gap-2'>
            {publication.keywords.map((keyword) => (
              <li key={keyword} className='rounded-full border border-(--edge) bg-(--white) px-3 py-1 text-[.86rem]'>
                {keyword}
              </li>
            ))}
          </ul>
          {publication.relatedProject && (
            <Link
              to='/projects/$slug'
              params={{ slug: publication.relatedProject }}
              className='group mt-9 inline-flex items-center gap-2 text-[.95rem]'
            >
              <span className='text-muted-foreground'>{m.research_related_project()}</span>
              {projectTitle && <span className='font-[520] text-foreground'>{projectTitle}</span>}
              <ArrowRightIcon
                aria-hidden='true'
                className='size-4 text-signal-ink motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5'
              />
            </Link>
          )}
        </section>
        <section aria-labelledby='cite-title'>
          <h2 id='cite-title' className={cn(infoHeading, 'mb-5')}>
            {m.research_cite_title()}
          </h2>
          <CitationPanel publication={publication} />
        </section>
      </div>

      {next && (
        <nav aria-label={m.research_next()} className={cn(infoSection, 'py-[clamp(2.2rem,4vw,3.2rem)]')}>
          <Link to='/research/$slug' params={{ slug: next.slug }} className={adjacent}>
            <small>{m.research_next()}</small>
            <strong>{next.title}</strong>
          </Link>
          <p className='mt-2 text-[.92rem] text-muted-foreground'>{getPublicationSource(next)}</p>
        </nav>
      )}
    </div>
  )
}
