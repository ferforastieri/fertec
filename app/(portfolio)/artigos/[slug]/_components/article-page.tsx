'use client'

import {useTranslations} from 'next-intl'
import type {Article} from '@/lib/content/types'
import {formatDate} from '@/lib/i18n'
import {renderMarkdown} from '@/lib/markdown'
import {usePreferences} from '@/app/components/ui/preferences-provider'
import {useSite} from '@/app/components/providers/content-provider'
import {SiteHeader} from '../../../_components/site-header'

export function ArticlePage({article}: {article: Article}) {
  const t = useTranslations('Article')
  const {locale} = usePreferences()
  const site = useSite()
  const words = article.content.trim().split(/\s+/).filter(Boolean).length
  const minutes = Math.max(1, Math.ceil(words / 200))
  const published = formatDate(article.publishedAt, locale)
  const updatedDate = article.updatedAt ? article.updatedAt.slice(0, 10) : ''
  const showUpdated = updatedDate && updatedDate !== article.publishedAt
  const backLink = 'inline-flex min-h-9 items-center gap-1.5 text-xs font-bold tracking-[.1em] uppercase text-soft no-underline transition-colors hover:text-paper'

  return (
    <div className="landing-shell min-h-svh">
      <SiteHeader />
      <main className="page-container py-10 md:py-16">
        <div className="mx-auto w-full max-w-3xl">
          <a className={backLink} href="/">← {t('back')}</a>
          <header className="mt-8 border-b border-line pb-8">
            <p className="m-0 text-xs font-bold tracking-[.2em] uppercase text-muted">{t('eyebrow')}</p>
            <h1 className="mt-3 mb-0 font-display text-[clamp(2.4rem,7vw,4.25rem)] leading-[.95] font-normal tracking-[-.035em] text-paper">{article.title}</h1>
            {article.summary && <p className="mt-4 mb-0 max-w-[60ch] text-lg leading-[1.6] text-soft">{article.summary}</p>}
            <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-bold tracking-[.1em] uppercase text-muted">
              <time dateTime={article.publishedAt}>{t('published', {date: published})}</time>
              <span aria-hidden="true">·</span>
              <span>{t('readingTime', {minutes})}</span>
              {showUpdated && <><span aria-hidden="true">·</span><span>{t('updated', {date: formatDate(updatedDate, locale)})}</span></>}
            </div>
          </header>
          {article.coverImage && (
            <img className="mt-8 block w-full rounded-2xl border border-line object-cover" src={article.coverImage} alt="" />
          )}
          <article className="article-prose mt-8">{renderMarkdown(article.content)}</article>
          <footer className="mt-12 flex w-full flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
            <a className={backLink} href="/">← {t('back')}</a>
            <a className="w-full text-sm break-all text-soft underline decoration-line-strong underline-offset-4 transition-colors hover:text-paper sm:w-auto" href={`mailto:${site.contacts.email}`}>{site.contacts.email} ↗</a>
          </footer>
        </div>
      </main>
    </div>
  )
}
