import { ArrowDownIcon } from 'lucide-react'

import { SITE } from '@/lib/site'
import { m } from '@/paraglide/messages'

import { Section } from './section'

export function Hero() {
  return (
    <Section id='home' className='flex min-h-svh flex-col justify-center pt-44 pb-28 md:pt-[max(170px,24vh)] md:pb-24'>
      {SITE.availability === 'phd' && (
        <p className='mb-7 inline-flex w-fit items-center gap-2.5 rounded-full border border-primary/25 bg-backdrop/40 py-1.5 pr-3.5 pl-3 text-xs text-foreground/90 backdrop-blur-sm md:mb-9 md:text-sm'>
          <span aria-hidden='true' className='relative flex size-2'>
            <span className='absolute inline-flex size-full rounded-full bg-primary opacity-70 motion-safe:animate-ping' />
            <span className='relative inline-flex size-2 rounded-full bg-primary' />
          </span>
          {m.home_hero_availability()}
        </p>
      )}
      <h1
        id='home-title'
        className='mb-7 max-w-6xl text-5xl tracking-tight sm:text-6xl md:mb-9 lg:text-7xl xl:text-8xl'
      >
        {m.home_hero_title()}
        <br />
        {m.home_hero_below()} <em className='font-serif text-primary'>{m.home_hero_emphasis()}</em>
      </h1>
      <div className='max-w-4xl items-end justify-between gap-10 md:flex'>
        <p className='leading-relaxed whitespace-pre-line text-muted-foreground max-md:mb-9'>
          {m.home_hero_description()}
        </p>
        <a href='#projects' className='group flex w-fit items-center gap-5 text-sm'>
          {m.home_hero_dive()}
          <span className='grid size-10 place-items-center rounded-full border motion-safe:transition-transform motion-safe:group-hover:translate-y-1 motion-safe:group-focus-visible:translate-y-1 md:size-12'>
            <ArrowDownIcon className='size-5' aria-hidden='true' />
          </span>
        </a>
      </div>
    </Section>
  )
}
