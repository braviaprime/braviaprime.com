import type { HEADER_LINKS } from '@/lib/navigation'

import { cn } from 'cn'
import { useEffect, useState } from 'react'

import album from '@/features/pages/nl05.json'
import { ProjectArt, projectCover } from '@/features/projects/project-art'
import { instruments } from '@/lib/devices'
import { SITE } from '@/lib/site'
import { m } from '@/paraglide/messages'
import { getLocale } from '@/paraglide/runtime'
import instrument from '@/routes/_main/-components/home/nl01.json'

export type NavigationArtName = (typeof HEADER_LINKS)[number]['art']

const directory = '/images/navigation/'
const { screen } = instrument.controls
const clockTransform = `matrix(${[...screen.matrix, ...(screen.corners[0] ?? [])].join(' ')})`

// The album thumbnail maps a 900-unit slide into the gate and a 252 × 60 counter box onto its window.
function frameTransform(corners: number[][], width: number, height: number) {
  const [[x = 0, y = 0] = [], [right = 0, top = 0] = [], [left = 0, bottom = 0] = []] = corners
  return `matrix(${[(right - x) / width, (top - y) / width, (left - x) / height, (bottom - y) / height, x, y].join(' ')})`
}
const slideTransform = frameTransform(album.gate, 900, 900)
const counterTransform = frameTransform(album.counter, 252, 60)

export function NavigationArt(props: { art: NavigationArtName; dark: boolean; thumbnail?: boolean }) {
  const { art, dark, thumbnail } = props
  const prefix = thumbnail ? `${directory}thumb-` : '/images/devices/'
  const loading = thumbnail ? 'eager' : 'lazy'
  const [time, setTime] = useState('--:--')

  useEffect(() => {
    if (art !== 'nl01') return

    let twelve = false
    try {
      twelve = localStorage.getItem('nl.clock') === '12'
    } catch {
      // Use the default 24-hour display when storage is unavailable.
    }

    const createFormatter = () =>
      new Intl.DateTimeFormat(getLocale(), {
        hour: '2-digit',
        minute: '2-digit',
        timeZone: SITE.timeZone,
        hourCycle: twelve ? 'h12' : 'h23',
      })

    let formatter = createFormatter()

    function syncClock(event: StorageEvent) {
      if (event.key !== null && event.key !== 'nl.clock') return

      twelve = event.newValue === '12'
      formatter = createFormatter()
      clearTimeout(timer)
      update()
    }

    function update() {
      const now = Date.now()
      const digits = formatter.formatToParts(now).filter(({ type }) => type === 'hour' || type === 'minute')
      setTime(digits.map(({ value }) => value).join(':'))
      timer = setTimeout(update, 60_000 - (now % 60_000))
    }

    let timer = setTimeout(update, 0)
    globalThis.addEventListener('storage', syncClock)

    return () => {
      globalThis.removeEventListener('storage', syncClock)
      clearTimeout(timer)
    }
  }, [art])

  if (art === 'research') {
    return (
      <span aria-hidden='true' className='relative block w-[89%] drop-shadow-[1px_11px_8px_#12131635]'>
        <img loading={loading} src={`${prefix}research.webp`} width='1100' height='740' className='w-full' alt='' />
      </span>
    )
  }

  if (art === 'projects') {
    return (
      <ProjectArt project={projectCover} loading={loading} className='w-[89%] drop-shadow-[1px_11px_8px_#12131635]' />
    )
  }

  const device = instruments[art]
  const src = dark && 'dark' in device ? device.dark : device.src

  return (
    <span
      className={cn(
        'relative block w-[81%] drop-shadow-[1px_11px_8px_#12131635]',
        'data-[art=nl03]:w-[95%] data-[art=nl04]:w-[95%]',
        'data-[art=nl05]:w-[72%] data-[art=nl06]:w-[95%]',
        '*:size-full [&>:not(:first-child)]:absolute [&>:not(:first-child)]:inset-0',
      )}
      style={{ aspectRatio: device.ratio }}
      data-art={art}
      aria-hidden='true'
    >
      <img loading={loading} src={src.replace('/images/devices/', prefix)} alt='' />
      {art === 'nl01' && (
        <svg viewBox={`0 0 ${instrument.size.join(' ')}`} className='font-mono'>
          <g transform={clockTransform} fill='#1ccaa7'>
            <text x='58' y='120' fontSize='54'>
              {m.common_home_city()}
            </text>
            <text x='45' y='333' fontSize='222' letterSpacing='-13'>
              {time}
            </text>
            {Array.from({ length: 41 }, (_, index) => (
              <rect key={56 + 17.5 * index} x={56 + 17.5 * index} y='393' width='5' height={index % 5 ? 21 : 46} />
            ))}
          </g>
        </svg>
      )}
      {art === 'nl05' && (
        <svg viewBox={`0 0 ${album.size.join(' ')}`} className='font-mono'>
          <image href={`${prefix}slide-desk.webp`} width='900' height='900' transform={slideTransform} />
          <text transform={counterTransform} fill='#1bc9a6' x='31' y='48' fontSize='44'>
            01 / 04
          </text>
        </svg>
      )}
      {(art === 'nl02' || art === 'nl03' || art === 'nl04') && (
        <svg
          viewBox={{ nl02: '0 0 1456 1060', nl03: '0 0 1560 936', nl04: '0 0 2360 918' }[art]}
          className='stroke-none'
          strokeWidth={1.7}
          strokeLinecap='round'
          strokeLinejoin='round'
        >
          <use href={`${directory + art}.svg#display`} />
        </svg>
      )}
      {art === 'nl05' && <img loading={loading} src={`${prefix}bp05-lever.webp`} alt='' />}
      {art === 'nl02' && <img loading={loading} src={`${prefix}bp02-switch.webp`} alt='' />}
    </span>
  )
}
