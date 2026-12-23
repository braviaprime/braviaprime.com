import type { Publication } from './publications'

import { Button } from '@detent/ui/components/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@detent/ui/components/dialog'
import { QuoteIcon } from 'lucide-react'

import { m } from '@/paraglide/messages'

import { CitationPanel } from './citation-panel'

type CiteDialogProps = {
  publication: Publication
}

export function CiteDialog(props: CiteDialogProps) {
  const { publication } = props

  return (
    <Dialog>
      <DialogTrigger render={<Button variant='ghost' size='sm' />}>
        <QuoteIcon aria-hidden='true' data-icon='inline-start' />
        {m.research_cite()}
      </DialogTrigger>
      <DialogContent className='sm:max-w-xl'>
        <DialogHeader>
          <DialogTitle className='text-lg'>{m.research_cite_title()}</DialogTitle>
          <DialogDescription className='line-clamp-2'>{publication.title}</DialogDescription>
        </DialogHeader>
        <CitationPanel publication={publication} />
      </DialogContent>
    </Dialog>
  )
}
