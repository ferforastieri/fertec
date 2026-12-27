'use client'

import {useTranslations} from 'next-intl'
import {SiteHeader} from '@/app/(portfolio)/_components/site-header'

export default function NotFound() {
  const t = useTranslations('Article')
  return (
    <div className="landing-shell min-h-svh">
      <SiteHeader />
      <main className="page-container grid min-h-[70svh] place-content-center py-16 text-center">
        <p className="m-0 text-xs font-bold tracking-[.2em] uppercase text-muted">404</p>
        <h1 className="mt-3 mb-0 font-display text-[clamp(2.5rem,8vw,4.25rem)] leading-[.95] font-normal tracking-[-.035em] text-paper">{t('notFoundTitle')}</h1>
        <p className="mx-auto mt-3 mb-0 max-w-[44ch] text-[15px] leading-[1.7] text-soft">{t('notFoundText')}</p>
        <a className="mx-auto mt-7 inline-flex min-h-11 w-full max-w-xs items-center justify-center rounded-full bg-paper px-5 text-sm font-bold text-ink no-underline transition-transform hover:-translate-y-0.5 sm:w-auto" href="/">
          {t('back')} →
        </a>
      </main>
    </div>
  )
}
