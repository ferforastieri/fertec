'use client'

import Link from 'next/link'
import {useTranslations} from 'next-intl'
import {useSite} from '@/app/components/providers/content-provider'
import {Logo} from '@/app/components/ui/logo'
import {ThemeToggle} from './theme-toggle'

export function SiteHeader() {
  const site = useSite()
  const t = useTranslations('Nav')
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink/85 backdrop-blur-xl">
      <div className="page-container flex h-14 items-center justify-between gap-1.5 min-[380px]:gap-2 sm:gap-4">
        <Link href="/" className="flex min-h-9 shrink-0 items-center text-paper no-underline" aria-label={`${site.identity.brand} — ${t('home')}`}>
          <Logo withName={false} />
        </Link>
        <nav className="flex items-center gap-2 text-[9px] font-bold tracking-[.02em] whitespace-nowrap uppercase min-[380px]:gap-2.5 min-[380px]:text-[10px] min-[380px]:tracking-[.06em] sm:gap-6 sm:text-[11px] sm:tracking-[.14em]" aria-label={t('main')}>
          <a className="text-soft no-underline transition-colors hover:text-paper" href="/#curriculo">{t('resume')}</a>
          <a className="text-soft no-underline transition-colors hover:text-paper" href="/#projetos">{t('projects')}</a>
          <a className="text-soft no-underline transition-colors hover:text-paper" href="/#contato">{t('contact')}</a>
        </nav>
        <ThemeToggle />
      </div>
    </header>
  )
}
