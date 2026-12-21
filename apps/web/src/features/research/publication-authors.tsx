import type { PublicationAuthor } from './publications'

import { cn } from 'cn'

import { getAuthorName } from './publications'

type PublicationAuthorsProps = {
  authors: PublicationAuthor[]
  className?: string
}

export function PublicationAuthors(props: PublicationAuthorsProps) {
  const { authors, className } = props

  return (
    <p className={cn('leading-relaxed text-muted-foreground', className)}>
      {authors.map((author, index) => (
        <span key={`${author.family}-${author.given}`}>
          {index > 0 && ', '}
          <span
            className={cn(
              author.me && 'font-medium text-foreground underline decoration-primary/60 underline-offset-4',
            )}
          >
            {getAuthorName(author)}
          </span>
        </span>
      ))}
    </p>
  )
}
