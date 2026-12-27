'use client'

import {useTranslations} from 'next-intl'
import {TypedText} from '@/app/components/ui/typed-text'
import {HomePillLink} from '@/app/components/ui/home-pill-link'
import {useProjects, useSite} from '@/app/components/providers/content-provider'
import {useResumeDownload} from './use-resume-download'

export function CornerDetails() {
  const site = useSite()
  const projects = useProjects()
  const t = useTranslations('Hero')
  const {download, exporting} = useResumeDownload()

  return (
    <>
      <aside className="order-3 grid w-full gap-4 md:hidden" aria-label={t('metricsAria')}>
        <dl className="m-0 grid w-full grid-cols-2 border-y border-[color-mix(in_srgb,var(--paper)_22%,transparent)]">
          <div className="flex flex-col-reverse px-2 py-4 text-center">
            <dt className="mt-1.5 text-[10px] leading-[1.3] font-[760] tracking-[.12em] text-[color-mix(in_srgb,var(--paper)_76%,transparent)] uppercase">{t('experienceLabel')}</dt>
            <dd className="m-0 font-display text-[clamp(2rem,9vw,2.5rem)] leading-none text-paper">{site.metrics.years}</dd>
          </div>
          <div className="flex flex-col-reverse border-l border-[color-mix(in_srgb,var(--paper)_22%,transparent)] px-2 py-4 text-center">
            <dt className="mt-1.5 text-[10px] leading-[1.3] font-[760] tracking-[.12em] text-[color-mix(in_srgb,var(--paper)_76%,transparent)] uppercase">{t('projectsLabel')}</dt>
            <dd className="m-0 font-display text-[clamp(2rem,9vw,2.5rem)] leading-none text-paper">{projects.length}</dd>
          </div>
        </dl>
        <div className="grid w-full grid-cols-1 gap-2.5">
          <button
            type="button"
            onClick={download}
            disabled={exporting}
            className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-paper bg-paper px-4 text-sm font-bold text-ink transition-[opacity,transform] duration-200 hover:-translate-y-0.5 hover:opacity-90 disabled:cursor-wait disabled:opacity-60"
          >
            {exporting ? t('generatingCv') : t('downloadCv')}
            <svg className="h-4 w-4 shrink-0" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8 2v8m0 0 3-3m-3 3L5 7M3 13h10" /></svg>
          </button>
          <HomePillLink className="w-full" href="#projetos" label={t('projectsCta')} arrow="down" />
        </div>
      </aside>

      <aside className="hero-fade absolute bottom-2 left-0 z-20 hidden w-[min(22vw,240px)] text-left text-soft md:block">
        <p className="m-0 origin-left -rotate-2 font-display text-[clamp(24px,2vw,30px)] leading-none italic"><TypedText text={t('resumeEyebrow')} /></p>
        <p className="mt-3 mb-0 max-w-[34ch] text-xs leading-[1.55] font-[560] text-soft"><TypedText text={t('resumeIntro')} /></p>
        <HomePillLink className="mt-3" href="#curriculo" label={t('resumeCta')} arrow="down" />
      </aside>

      <aside className="hero-fade absolute right-0 bottom-2 z-20 hidden w-[min(22vw,240px)] text-right text-soft md:block" aria-label={t('metricsAria')}>
        <p className="m-0 origin-right -rotate-2 font-display text-[clamp(24px,2vw,30px)] leading-[.92] italic">
          <TypedText text={`${site.metrics.years} ${t('experienceLabel').toLowerCase()}`} />
        </p>
        <TypedText className="mt-4 ml-auto block max-w-[34ch] text-xs leading-[1.55] font-[560] text-soft" text={`${projects.length} ${t('projectsLabel').toLowerCase()}`} />
        <HomePillLink className="mt-4" href="#projetos" label={t('projectsCta')} arrow="down" />
      </aside>
    </>
  )
}
