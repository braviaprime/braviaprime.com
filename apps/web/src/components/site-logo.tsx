import { Logo } from '@repo/ui/components/logo'
import { cn } from 'cn'

import { SITE } from '@/lib/site'

type SiteLogoProps = {
  large?: boolean
}

export function SiteLogo(props: SiteLogoProps) {
  const { large } = props

  return (
    <span
      className={cn('inline-flex items-center tracking-tight', large ? 'gap-3 text-2xl' : 'gap-2 md:gap-3 md:text-lg')}
    >
      <span
        aria-hidden='true'
        className={cn(
          'grid shrink-0 place-items-center rounded-full border border-primary/30 bg-primary/8 text-primary shadow-[0_0_24px_#b5d9ca1f]',
          large ? 'size-10' : 'size-8 md:size-10',
        )}
      >
        <Logo className={large ? 'size-5' : 'size-4 md:size-5'} />
      </span>
      <span>{SITE.name}</span>
    </span>
  )
}
