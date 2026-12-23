import { SITE } from './site'

export const PRIMARY_SOCIAL_LINKS = [
  {
    href: SITE.socials.github,
    title: 'GitHub',
  },
  {
    href: SITE.socials.orcid,
    title: 'ORCID',
  },
  {
    href: SITE.socials.twitter,
    title: 'X',
  },
  {
    href: SITE.socials.instagram,
    title: 'Instagram',
  },
] as const

export const SOCIAL_LINKS = [
  ...PRIMARY_SOCIAL_LINKS,
  {
    href: SITE.socials.youtube,
    title: 'YouTube',
  },
  {
    href: SITE.socials.tiktok,
    title: 'TikTok',
  },
  {
    href: SITE.socials.facebook,
    title: 'Facebook',
  },
]
