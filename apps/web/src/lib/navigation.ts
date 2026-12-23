import { linkOptions } from '@tanstack/react-router'
import {
  BookOpenIcon,
  ChartColumnIcon,
  GraduationCapIcon,
  HandIcon,
  HouseIcon,
  LaptopMinimalIcon,
  LayersIcon,
  MessageSquareTextIcon,
} from 'lucide-react'

import { m } from '@/paraglide/messages'

import { devices } from './devices'

export const HEADER_LINKS = linkOptions([
  {
    to: devices.nl01.to,
    label: devices.nl01.label,
    icon: HouseIcon,
    description: m.metadata_site_description,
    art: 'nl01',
    aliases: 'home Bravíaprime Olanrewaju Toyyib BP01',
  },
  {
    to: '/projects',
    label: m.nav_projects,
    icon: LayersIcon,
    description: m.command_projects,
    art: 'projects',
    aliases: 'projects work portfolio',
  },
  {
    to: '/research',
    label: m.nav_research,
    icon: GraduationCapIcon,
    description: m.research_intro,
    art: 'research',
    aliases: 'research publications papers thesis citations ORCID BibTeX',
  },
  {
    to: devices.nl02.to,
    label: devices.nl02.label,
    icon: BookOpenIcon,
    description: m.blog_intro,
    art: 'nl02',
    aliases: 'blog articles writing BP02',
  },
  {
    to: devices.nl05.to,
    label: devices.nl05.label,
    icon: HandIcon,
    description: m.command_about,
    art: 'nl05',
    aliases: 'about Olanrewaju Toyyib Ilorin Nigeria BP05',
  },
  {
    to: devices.nl03.to,
    label: devices.nl03.label,
    icon: MessageSquareTextIcon,
    description: m.guestbook_intro,
    art: 'nl03',
    aliases: 'guestbook messages BP03',
  },
  {
    to: devices.nl04.to,
    label: devices.nl04.label,
    icon: ChartColumnIcon,
    description: m.dashboard_intro,
    art: 'nl04',
    aliases: 'dashboard stats github spotify BP04',
  },
  {
    to: devices.nl06.to,
    label: devices.nl06.label,
    icon: LaptopMinimalIcon,
    description: m.uses_intro,
    art: 'nl06',
    aliases: 'uses setup desk gear tools BP06',
  },
])
