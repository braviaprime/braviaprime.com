import type { LucideIcon } from 'lucide-react'

import { Dialog, DialogContent, DialogDescription, DialogPrimitive, DialogTitle } from '@repo/ui/components/dialog'
import { toast } from '@repo/ui/components/toast'
import { useQuery } from '@tanstack/react-query'
import { useNavigate } from '@tanstack/react-router'
import { cn } from 'cn'
import {
  BookOpenIcon,
  CodeIcon,
  CopyIcon,
  FileTextIcon,
  FlaskConicalIcon,
  FolderIcon,
  HouseIcon,
  LayoutDashboardIcon,
  LinkIcon,
  MailIcon,
  MessageSquareIcon,
  NotebookPenIcon,
  SearchIcon,
  UserIcon,
  WrenchIcon,
} from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'

import { getPosts } from '@/features/posts/posts.functions'
import { getProjects } from '@/features/projects/projects.functions'
import { getPublicationTypeLabel } from '@/features/research/publication-labels'
import { PUBLICATIONS, sortPublications } from '@/features/research/publications'
import { SITE } from '@/lib/site'
import { m } from '@/paraglide/messages'
import { getLocale } from '@/paraglide/runtime'

export const commandMenuHandle = DialogPrimitive.createHandle<unknown>()

type CommandItem = {
  id: string
  group: string
  label: string
  hint?: string
  keywords?: string
  icon: LucideIcon
  run: () => void | Promise<void>
}

function normalize(value: string) {
  return value
    .normalize('NFKD')
    .replaceAll(/[\u0300-\u036F]/g, '')
    .toLowerCase()
}

function matches(item: CommandItem, query: string) {
  if (!query) return true
  const haystack = normalize([item.label, item.hint, item.keywords, item.group].filter(Boolean).join(' '))
  return normalize(query)
    .split(/\s+/)
    .filter(Boolean)
    .every((term) => haystack.includes(term))
}

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    toast.add({ type: 'success', title: m.common_copied() })
  } catch {
    toast.add({ type: 'error', title: m.error_copy_to_clipboard_error() })
  }
}

export function CommandMenu() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.defaultPrevented || event.isComposing) return
      if (event.key.toLowerCase() === 'k' && (event.metaKey || event.ctrlKey)) {
        event.preventDefault()
        if (commandMenuHandle.isOpen) commandMenuHandle.close()
        else commandMenuHandle.open(null)
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  return (
    <Dialog handle={commandMenuHandle} onOpenChange={setOpen}>
      <DialogContent
        showCloseButton={false}
        className='top-[min(18vh,140px)] -translate-x-1/2 translate-y-0 gap-0 overflow-hidden p-0 sm:max-w-xl'
      >
        <DialogTitle className='sr-only'>{m.command_title()}</DialogTitle>
        <DialogDescription className='sr-only'>{m.command_description()}</DialogDescription>
        {open && <CommandPalette />}
      </DialogContent>
    </Dialog>
  )
}

function CommandPalette() {
  const navigate = useNavigate()
  const locale = getLocale()
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const listRef = useRef<HTMLDivElement>(null)
  const listId = useId()
  const optionId = (index: number) => `${listId}-option-${index}`

  const postsQuery = useQuery({
    queryKey: ['command-menu', 'posts', locale],
    queryFn: async () => getPosts({ data: { locale, limit: null } }),
    staleTime: 5 * 60 * 1000,
    meta: { errorHandledLocally: true },
  })
  const projectsQuery = useQuery({
    queryKey: ['command-menu', 'projects', locale],
    queryFn: async () => getProjects({ data: { locale, limit: null, selectedOnly: false } }),
    staleTime: 5 * 60 * 1000,
    meta: { errorHandledLocally: true },
  })

  function go(to: string, params?: Record<string, string>) {
    commandMenuHandle.close()
    void navigate({ to, params } as Parameters<typeof navigate>[0])
  }

  const pages: CommandItem[] = [
    {
      id: 'page-home',
      label: m.nav_home(),
      icon: HouseIcon,
      run: () => {
        go('/')
      },
    },
    {
      id: 'page-blog',
      label: m.nav_blog(),
      icon: NotebookPenIcon,
      run: () => {
        go('/blog')
      },
    },
    {
      id: 'page-projects',
      label: m.nav_projects(),
      icon: FolderIcon,
      run: () => {
        go('/projects')
      },
    },
    {
      id: 'page-research',
      label: m.nav_research(),
      icon: FlaskConicalIcon,
      run: () => {
        go('/research')
      },
    },
    {
      id: 'page-guestbook',
      label: m.nav_guestbook(),
      icon: MessageSquareIcon,
      run: () => {
        go('/guestbook')
      },
    },
    {
      id: 'page-dashboard',
      label: m.nav_dashboard(),
      icon: LayoutDashboardIcon,
      run: () => {
        go('/dashboard')
      },
    },
    {
      id: 'page-about',
      label: m.nav_about(),
      icon: UserIcon,
      run: () => {
        go('/about')
      },
    },
    {
      id: 'page-uses',
      label: m.nav_uses(),
      icon: WrenchIcon,
      run: () => {
        go('/uses')
      },
    },
  ].map((item) => ({ ...item, group: m.command_group_pages() }))

  const articles: CommandItem[] = (postsQuery.data ?? []).map((post) => ({
    id: `post-${post.slug}`,
    group: m.command_group_articles(),
    label: post.title,
    keywords: post.description,
    icon: BookOpenIcon,
    run: () => {
      go('/blog/$slug', { slug: post.slug })
    },
  }))

  const projects: CommandItem[] = (projectsQuery.data ?? []).map((project) => ({
    id: `project-${project.slug}`,
    group: m.command_group_projects(),
    label: project.title,
    keywords: `${project.description} ${project.techstack.join(' ')}`,
    icon: CodeIcon,
    run: () => {
      go('/projects/$slug', { slug: project.slug })
    },
  }))

  const research: CommandItem[] = sortPublications(PUBLICATIONS).map((publication) => ({
    id: `research-${publication.slug}`,
    group: m.command_group_research(),
    label: publication.title,
    hint: `${getPublicationTypeLabel(publication.type)} · ${publication.year}`,
    keywords: `${publication.venue} ${publication.keywords.join(' ')}`,
    icon: FileTextIcon,
    run: () => {
      go('/research/$slug', { slug: publication.slug })
    },
  }))

  const actions: CommandItem[] = [
    {
      id: 'action-copy-email',
      label: m.command_copy_email(),
      hint: SITE.email,
      icon: CopyIcon,
      run: async () => copyText(SITE.email),
    },
    {
      id: 'action-copy-link',
      label: m.command_copy_link(),
      icon: LinkIcon,
      run: async () => copyText(globalThis.location.href),
    },
    {
      id: 'action-email',
      label: m.command_send_email(),
      hint: SITE.email,
      icon: MailIcon,
      run: () => {
        globalThis.location.href = `mailto:${SITE.email}`
      },
    },
    {
      id: 'action-source',
      label: m.command_view_source(),
      icon: CodeIcon,
      run: () => {
        globalThis.open(SITE.repository, '_blank', 'noopener')
      },
    },
  ].map((item) => ({ ...item, group: m.command_group_actions() }))

  const trimmed = query.trim()
  // Every page stays listed; long groups are trimmed until the visitor types.
  const groupLimit = trimmed ? 8 : 4
  const groups = [pages, research, articles, projects, actions]
    .map((items) => {
      const found = items.filter((item) => matches(item, trimmed))
      return items === pages ? found : found.slice(0, groupLimit)
    })
    .filter((items) => items.length > 0)
  const flat = groups.flat()
  const current = Math.min(activeIndex, Math.max(flat.length - 1, 0))

  useEffect(() => {
    listRef.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' })
  }, [current])

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActiveIndex(flat.length === 0 ? 0 : (current + 1) % flat.length)
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActiveIndex(flat.length === 0 ? 0 : (current - 1 + flat.length) % flat.length)
    } else if (event.key === 'Home') {
      event.preventDefault()
      setActiveIndex(0)
    } else if (event.key === 'End') {
      event.preventDefault()
      setActiveIndex(Math.max(flat.length - 1, 0))
    } else if (event.key === 'Enter') {
      event.preventDefault()
      void flat[current]?.run()
    }
  }

  let index = -1

  return (
    <div className='flex max-h-[min(70vh,560px)] w-full min-w-0 flex-col'>
      <div className='flex items-center gap-3 border-b px-4'>
        <SearchIcon aria-hidden='true' className='size-4 shrink-0 text-muted-foreground' />
        <input
          role='combobox'
          aria-expanded='true'
          aria-controls={listId}
          aria-activedescendant={flat.length > 0 ? optionId(current) : undefined}
          aria-autocomplete='list'
          aria-label={m.command_placeholder()}
          value={query}
          onChange={(event) => {
            setQuery(event.target.value)
            setActiveIndex(0)
          }}
          onKeyDown={handleKeyDown}
          placeholder={m.command_placeholder()}
          className='h-14 w-full bg-transparent text-base outline-none placeholder:text-muted-foreground'
        />
        <kbd className='hidden shrink-0 rounded-sm border px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground sm:inline'>
          Esc
        </kbd>
      </div>
      <div
        ref={listRef}
        id={listId}
        // A combobox popup: focus stays in the input and aria-activedescendant points at the options.
        // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role
        role='listbox'
        aria-label={m.command_title()}
        className='overflow-y-auto p-2'
      >
        {flat.length === 0 && <p className='px-3 py-10 text-center text-muted-foreground'>{m.command_empty()}</p>}
        {groups.map((items) => (
          <div
            key={items[0]?.group}
            // Option groups inside a listbox have no native equivalent outside <select>.
            // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role
            role='group'
            aria-label={items[0]?.group}
            className='mb-2 last:mb-0'
          >
            <p aria-hidden='true' className='px-3 pt-2 pb-1.5 text-xs text-muted-foreground'>
              {items[0]?.group}
            </p>
            {items.map((item) => {
              index += 1
              const itemIndex = index
              const Icon = item.icon

              return (
                <div
                  key={item.id}
                  id={optionId(itemIndex)}
                  // Rich options (icon, label, hint) cannot be rendered inside a native <option>.
                  // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role
                  role='option'
                  aria-selected={itemIndex === current}
                  onPointerMove={() => {
                    if (itemIndex !== current) setActiveIndex(itemIndex)
                  }}
                  tabIndex={-1}
                  onClick={() => {
                    void item.run()
                  }}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter') void item.run()
                  }}
                  className={cn(
                    'flex cursor-pointer items-center gap-3 rounded-md px-3 py-2.5 text-sm',
                    'aria-selected:bg-accent aria-selected:text-accent-foreground',
                  )}
                >
                  <Icon aria-hidden='true' className='size-4 shrink-0 text-muted-foreground' />
                  <span className='min-w-0 flex-1 truncate'>{item.label}</span>
                  {item.hint && (
                    <span className='hidden shrink-0 text-xs text-muted-foreground sm:inline'>{item.hint}</span>
                  )}
                </div>
              )
            })}
          </div>
        ))}
      </div>
    </div>
  )
}
