import { m } from '@/paraglide/messages'

// Use the native frame ratio even when the thumbnail height was rounded.
export const instruments = {
  nl01: {
    code: 'BP–01',
    to: '/',
    label: m.nav_home,
    src: '/images/devices/bp01.webp',
    dark: '/images/devices/bp01-night.webp',
    ratio: '1716 / 1320',
  },
  nl02: { code: 'BP–02', to: '/blog', label: m.nav_blog, src: '/images/devices/bp02.webp', ratio: '1456 / 1060' },
  nl03: {
    code: 'BP–03',
    to: '/guestbook',
    label: m.nav_guestbook,
    src: '/images/devices/bp03.webp',
    ratio: '1560 / 936',
  },
  nl04: {
    code: 'BP–04',
    to: '/dashboard',
    label: m.nav_dashboard,
    src: '/images/devices/bp04.webp',
    ratio: '2360 / 918',
  },
  nl05: { code: 'BP–05', to: '/about', label: m.nav_about, src: '/images/devices/bp05.webp', ratio: '1760 / 1530' },
  nl06: {
    code: 'BP–06',
    to: '/uses',
    label: m.nav_uses,
    src: '/images/devices/bp06-day.webp',
    dark: '/images/devices/bp06-night.webp',
    ratio: '3 / 2',
  },
} as const

export const devices = {
  ...instruments,
  nl07: { code: 'BP–07', action: 'profile', label: m.design_pass, src: '/mark.svg' },
  nl08: { code: 'BP–08', to: '/404', label: m.receiver_title, src: '/images/devices/bp08.webp' },
  nl09: {
    code: 'BP–09',
    to: '/admin',
    label: m.design_admin,
    src: '/images/devices/bp09.webp',
    compact: '/images/devices/bp09-compact.webp',
  },
  nl10: { code: 'BP–10', to: '/emails', label: m.design_printer, src: '/images/email/bp10-comment.png' },
} as const
