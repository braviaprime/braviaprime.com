import type { ReactNode } from 'react'
import type { PostSummary } from '@/features/posts/types'
import type { ProjectArtwork } from '@/features/projects/types'

import { Logo } from '@detent/ui/components/logo'
import { renderToStaticMarkup } from 'react-dom/server'

import receiver from '@/components/nl08.json'
import guest from '@/features/guestbook/nl03.json'
import album from '@/features/pages/nl05.json'
import desk from '@/features/pages/nl06.json'
import { cartridgeLabel, PostIcon } from '@/features/posts/cartridge'
import cartridge from '@/features/posts/nl02.json'
import { KeycapPrint, projectCover, RadarPrint } from '@/features/projects/project-art'
import { devices } from '@/lib/devices'
import { visitorPath } from '@/lib/pixel-avatar'
import { placement } from '@/lib/projection'
import dashboard from '@/routes/_main/-components/dashboard/nl04.json'

const artwork = import.meta.glob<string>(
  [
    '/public/images/email/bp10-comment.png',
    '/public/images/devices/projects/*.webp',
    '/public/images/devices/{bp02,bp02-switch,bp03,bp04,bp05,bp05-lever,slide-desk,bp06-day,bp08,keycap,sonar,research}.webp',
  ],
  { query: '?inline', import: 'default' },
)

async function device(name: string) {
  const load = artwork[`/public${name}`]
  if (!load) throw new Error(`Missing artwork: ${name}`)
  return load()
}

function Model(props: { src: string; size: number[]; children?: ReactNode; project?: boolean }) {
  const {
    src,
    size: [width = 1, height = 1],
    children,
    project,
  } = props
  const scale = Math.min((project ? 560 : 488) / width, 460 / height)
  return (
    <div
      style={{
        position: 'absolute',
        left: 921 - (width * scale) / 2,
        top: 315 - (height * scale) / 2,
        width,
        height,
        transformOrigin: 'top left',
        transform: `scale(${scale})`,
      }}
    >
      <img src={src} width={width} height={height} alt='' />
      {children}
    </div>
  )
}

export async function articleArtwork(post: PostSummary) {
  const [src, lever] = await Promise.all([device(devices.nl02.src), device('/images/devices/bp02-switch.webp')])
  const { icon, color, lines, stamp, serial, barcode, labelMatrix } = cartridgeLabel(post)
  const [width, height] = cartridge.size
  return {
    accent: color,
    label: lines.map((line) => line.text).join(' '),
    stamp,
    artwork: (
      <Model src={src} size={cartridge.size}>
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            width: 860,
            height: 348,
            transformOrigin: 'top left',
            transform: `matrix(${labelMatrix.join(',')})`,
            color: '#1b1a19',
          }}
        >
          <svg width={860} height={348} viewBox='0 0 860 348' fill='#1b1a19'>
            <rect x='12' y='12' width='322' height='324' rx='12' fill={color} />
            <PostIcon icon={icon} color={color} print />
            <rect x='374' y='239' width='453' height='4' />
            <path d={barcode} />
          </svg>
          <div
            style={{
              position: 'absolute',
              left: 626,
              top: 305,
              width: 201,
              display: 'flex',
              justifyContent: 'center',
              fontFamily: 'Geist Mono',
              fontSize: 21,
              letterSpacing: 3,
            }}
          >
            {serial}
          </div>
          {lines.map((line, i) => (
            <div
              key={i ? 'subtitle' : 'title'}
              style={{
                position: 'absolute',
                left: 369,
                top: 26 + i * 90,
                width: 464,
                height: 98,
                display: 'flex',
                alignItems: 'center',
                fontSize: line.size,
                fontWeight: i ? 570 : 670,
                letterSpacing: -3,
                lineClamp: 1,
                overflow: 'hidden',
              }}
            >
              {line.text}
            </div>
          ))}
          <div
            style={{
              position: 'absolute',
              left: 370,
              top: 264,
              fontFamily: 'Geist Mono',
              fontSize: 37,
              fontWeight: 550,
            }}
          >
            {stamp}
          </div>
        </div>
        <img src={lever} width={width} height={height} alt='' style={{ position: 'absolute', inset: 0 }} />
      </Model>
    ),
  }
}

export async function projectModel(project: ProjectArtwork) {
  const file = project.model
  // Lucide reads React context. Resolve it with React before passing the SVG to Takumi.
  let print: string | undefined
  if (file === 'keycap') print = renderToStaticMarkup(<KeycapPrint icon={project.icon} />)
  if (file === 'sonar') print = renderToStaticMarkup(<RadarPrint />)
  return (
    <Model src={await device(`/images/devices/${file}.webp`)} size={[1100, 740]} project>
      {print && (
        <img
          alt=''
          src={`data:image/svg+xml;base64,${Buffer.from(print).toString('base64')}`}
          width={1100}
          height={740}
          style={{ position: 'absolute', inset: 0 }}
        />
      )}
    </Model>
  )
}

async function emailsArtwork() {
  return (
    <img
      src={await device(devices.nl10.src)}
      width={420}
      height={420}
      style={{ position: 'absolute', left: 695, top: 101 }}
      alt=''
    />
  )
}

async function projectsArtwork() {
  return projectModel(projectCover)
}

async function guestbookArtwork() {
  const [[left = 0, top = 0] = [], [right = 0] = [], [, bottom = 0] = []] = guest.screen
  const width = right - left
  const height = bottom - top
  const size = Math.min(width / 6.4, height * 0.62)
  const gap = (width - size * 5) / 6
  return (
    <Model src={await device(devices.nl03.src)} size={guest.size}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        width={width}
        height={height}
        style={{ position: 'absolute', ...placement(guest.size, guest.screen) }}
      >
        {['#1dd6b1', '#f6cb55', '#c3a1ff', '#83d9b5', '#8ebffc'].map((color, i) => (
          <path
            key={color}
            transform={`translate(${gap + i * (size + gap)} ${(height - size) / 2}) scale(${size / 11})`}
            fill={color}
            d={visitorPath(i)}
          />
        ))}
      </svg>
    </Model>
  )
}

async function dashboardArtwork() {
  const [[left = 0, top = 0] = [], [right = 0] = [], [, bottom = 0] = []] = dashboard.screen
  const width = right - left
  const height = bottom - top
  const values = [
    0.18, 0.34, 0.27, 0.46, 0.38, 0.55, 0.49, 0.71, 0.42, 0.6, 0.52, 0.74, 0.66, 0.83, 0.7, 0.9, 0.78, 0.86,
  ]
  const points = values.map((value, i) => {
    const x = width * 0.05 + (width * 0.9 * i) / (values.length - 1)
    const y = height * 0.82 - height * 0.66 * value
    return `${x.toFixed(0)} ${y.toFixed(0)}`
  })
  return (
    <Model src={await device(devices.nl04.src)} size={dashboard.size}>
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        style={{ position: 'absolute', ...placement(dashboard.size, dashboard.screen) }}
      >
        <path
          d={`M${points.join(' ')}`}
          stroke='#19bb9b'
          strokeWidth='14'
          strokeLinejoin='round'
          strokeLinecap='round'
          fill='none'
        />
      </svg>
    </Model>
  )
}

async function aboutArtwork() {
  const [src, slide, lever] = await Promise.all([
    device(devices.nl05.src),
    device('/images/devices/slide-desk.webp'),
    device('/images/devices/bp05-lever.webp'),
  ])
  return (
    <Model src={src} size={album.size}>
      <img src={slide} style={{ position: 'absolute', ...placement(album.size, album.gate) }} alt='' />
      <div
        style={{
          position: 'absolute',
          ...placement(album.size, album.counter),
          color: '#1abe9d',
          fontFamily: 'Geist Mono',
          fontSize: 42,
          textAlign: 'center',
        }}
      >
        01 / 04
      </div>
      <img src={lever} width={album.size[0]} height={album.size[1]} style={{ position: 'absolute', inset: 0 }} alt='' />
    </Model>
  )
}

async function usesArtwork() {
  return <Model src={await device(devices.nl06.src)} size={desk.size} />
}

async function errorArtwork(path: string) {
  const screen = receiver.screen.map((point) => point.map((n, i) => n * (receiver.size[i] ?? 1)))
  return (
    <Model src={await device(devices.nl08.src)} size={receiver.size}>
      <div
        style={{
          position: 'absolute',
          ...placement(receiver.size, screen),
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          color: '#18b092',
          fontFamily: 'Geist Mono',
          fontSize: 320,
        }}
      >
        <span style={{ transform: 'scaleY(1.5)' }}>{path}</span>
      </div>
    </Model>
  )
}

function fallbackArtwork() {
  return (
    <div
      style={{
        position: 'absolute',
        left: 774,
        top: 125,
        width: 325,
        height: 384,
        borderRadius: 12,
        backgroundColor: '#fff',
        border: '1px solid #d4d4d2',
        boxShadow: '-16px 17px 0 #181819',
        transform: 'rotate(12deg)',
      }}
    >
      <Logo variant='light' width={68} height={48} style={{ position: 'absolute', left: 39, top: 53 }} />
      <div style={{ position: 'absolute', left: 241, top: -5, width: 42, height: 102, backgroundColor: '#18ad8f' }} />
      {[171, 193, 215, 237, 259, 281, 303, 325].map((top, i) => (
        <div
          key={top}
          style={{
            position: 'absolute',
            left: 36,
            top,
            width: i === 7 ? 148 : 239,
            height: 6,
            backgroundColor: '#181818',
          }}
        />
      ))}
    </div>
  )
}

export async function pageArtwork(path: string) {
  switch (path) {
    case 'emails': {
      return emailsArtwork()
    }
    case 'projects': {
      return projectsArtwork()
    }
    case 'guestbook': {
      return guestbookArtwork()
    }
    case 'dashboard': {
      return dashboardArtwork()
    }
    case 'about': {
      return aboutArtwork()
    }
    case 'uses': {
      return usesArtwork()
    }
    case '404':
    case '500': {
      return errorArtwork(path)
    }
    default: {
      return fallbackArtwork()
    }
  }
}
