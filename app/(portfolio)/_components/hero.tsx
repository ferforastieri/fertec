'use client'

import Image from 'next/image'
import {useTranslations} from 'next-intl'
import {useProjects, useSite} from '@/app/components/providers/content-provider'
import {SocialIcon} from '@/app/components/ui/social-icon'
import {useResumeDownload} from './use-resume-download'

export function Hero() {
  const site = useSite()
  const projects = useProjects()
  const t = useTranslations('Hero')
  const resume = useTranslations('Resume')
  const {download, exporting} = useResumeDownload()

  return (
    <section id="inicio" aria-labelledby="hero-title" className="mx-auto grid w-full max-w-6xl gap-8 px-5 pt-10 pb-14 sm:px-6 sm:pt-14 md:min-h-[calc(100svh-56px)] md:grid-cols-[minmax(0,1fr)_320px] md:items-center md:gap-12 md:px-8 md:py-20 lg:grid-cols-[minmax(0,1fr)_360px]">
      <div className="order-2 min-w-0 md:order-1">
        <p className="m-0 text-xs font-bold tracking-[.2em] uppercase text-muted">{site.identity.jobTitle}</p>
        <h1 id="hero-title" className="mt-3 mb-0 font-display text-[clamp(3rem,11vw,5.5rem)] leading-[.88] font-normal tracking-[-.045em] text-paper">{site.identity.name}</h1>
        <p className="mt-4 mb-0 whitespace-pre-line font-display text-[clamp(1.45rem,4vw,2.35rem)] leading-[1.05] text-soft">{site.copy.homeRole}</p>
        {site.copy.homePassion && <p className="mt-3 mb-0 max-w-[52ch] text-sm leading-[1.6] text-muted">{site.copy.homePassion}</p>}
        <p className="mt-4 mb-0 max-w-[52ch] text-[15px] leading-[1.7] text-soft sm:text-base">{site.copy.homeAbout.replace(/\n/g, ' ')}</p>

        <div className="mt-7 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={download}
            disabled={exporting}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-paper px-5 text-sm font-bold text-ink transition-transform duration-200 hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-60"
          >
            {exporting ? t('generatingCv') : t('downloadCv')}
            <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8 2v8m0 0 3-3m-3 3L5 7M3 13h10" /></svg>
          </button>
          <a
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-line-strong px-5 text-sm font-bold text-paper no-underline transition-colors hover:bg-paper hover:text-ink"
            href="#projetos"
          >
            {t('viewProjects')} <span aria-hidden="true">↓</span>
          </a>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
          <a className="inline-flex items-center gap-2 text-soft underline decoration-line-strong underline-offset-4 transition-colors hover:text-paper" href={`mailto:${site.contacts.email}`}>
            <SocialIcon network="email" className="h-4 w-4" />{resume('email')}
          </a>
          <a className="inline-flex items-center gap-2 text-soft underline decoration-line-strong underline-offset-4 transition-colors hover:text-paper" href={site.contacts.linkedin} target="_blank" rel="noreferrer">
            <SocialIcon network="linkedin" className="h-4 w-4" />{resume('linkedin')}
          </a>
          <a className="inline-flex items-center gap-2 text-soft underline decoration-line-strong underline-offset-4 transition-colors hover:text-paper" href={site.contacts.github} target="_blank" rel="noreferrer">
            <SocialIcon network="github" className="h-4 w-4" />{resume('github')}
          </a>
        </div>

        <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4 border-t border-line pt-6">
          <div>
            <dt className="text-[11px] font-bold tracking-[.14em] uppercase text-muted">{t('experienceLabel')}</dt>
            <dd className="mt-1.5 font-display text-3xl leading-none text-paper">{site.metrics.years}</dd>
          </div>
          <div>
            <dt className="text-[11px] font-bold tracking-[.14em] uppercase text-muted">{t('projectsLabel')}</dt>
            <dd className="mt-1.5 font-display text-3xl leading-none text-paper">{projects.length}</dd>
          </div>
        </dl>
      </div>

      <div className="order-1 flex justify-center md:order-2 md:justify-end">
        <div className="relative aspect-[4/5] w-[min(52vw,190px)] overflow-hidden rounded-[22px] border border-line-strong bg-card shadow-[0_24px_60px_rgba(0,0,0,.28)] md:w-full md:max-w-[340px] md:rounded-[28px]">
          <Image src="/assets/fernando.png" alt={t('portraitAlt')} fill priority sizes="(max-width: 767px) 190px, 360px" className="object-cover" />
        </div>
      </div>
    </section>
  )
}
