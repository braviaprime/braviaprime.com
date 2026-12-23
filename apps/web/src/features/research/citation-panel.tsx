import type { CitationFormat } from './citation'
import type { Publication } from './publications'

import { Button } from '@detent/ui/components/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@detent/ui/components/tabs'
import { toast } from '@detent/ui/components/toast'
import { cn } from 'cn'
import { CheckIcon, CopyIcon } from 'lucide-react'
import { useEffect, useState } from 'react'

import { ENV } from '@/env'
import { m } from '@/paraglide/messages'

import { CITATION_FORMATS, formatCitation } from './citation'

type CitationPanelProps = {
  publication: Publication
  className?: string
}

export function CitationPanel(props: CitationPanelProps) {
  const { publication, className } = props
  const [format, setFormat] = useState<CitationFormat>('apa')
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return

    const timeout = setTimeout(() => {
      setCopied(false)
    }, 2000)

    return () => {
      clearTimeout(timeout)
    }
  }, [copied])

  async function copyCitation() {
    try {
      await navigator.clipboard.writeText(formatCitation(publication, format, ENV.SITE_URL))
      setCopied(true)
      toast.add({ type: 'success', title: m.research_cite_copied() })
    } catch {
      toast.add({ type: 'error', title: m.common_copy_manually(), description: m.common_copy_instructions() })
    }
  }

  return (
    <Tabs
      value={format}
      onValueChange={(value: CitationFormat) => {
        setFormat(value)
        setCopied(false)
      }}
      className={cn('min-w-0', className)}
    >
      <div className='flex items-center justify-between gap-3'>
        <TabsList>
          {CITATION_FORMATS.map((item) => (
            <TabsTrigger key={item.id} value={item.id}>
              {item.label}
            </TabsTrigger>
          ))}
        </TabsList>
        <Button
          type='button'
          variant='outline'
          size='sm'
          onClick={() => {
            void copyCitation()
          }}
          aria-label={copied ? m.common_copied() : `${m.research_copy()} (${format.toUpperCase()})`}
        >
          {copied ? <CheckIcon aria-hidden='true' /> : <CopyIcon aria-hidden='true' />}
          {copied ? m.common_copied() : m.research_copy()}
        </Button>
      </div>
      {CITATION_FORMATS.map((item) => (
        <TabsContent key={item.id} value={item.id}>
          <pre className='max-h-72 overflow-auto rounded-lg border bg-muted p-4 font-mono text-xs/relaxed wrap-break-word whitespace-pre-wrap text-foreground/90 select-all'>
            {formatCitation(publication, item.id, ENV.SITE_URL)}
          </pre>
        </TabsContent>
      ))}
    </Tabs>
  )
}
