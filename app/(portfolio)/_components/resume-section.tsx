'use client'

import type {ReactNode} from 'react'
import {useTranslations} from 'next-intl'
import {useSite} from '@/app/components/providers/content-provider'
import {useResumeDownload} from './use-resume-download'

function splitRole(role: string) {
  const [position, ...progressionParts] = role.split(' · ')
  return {position, progression: progressionParts.join(' · ')}
}

function ResumeBlock({title, children}: {title: string; children: ReactNode}) {
  return (
    <div className="grid gap-4 border-t border-line pt-8 md:grid-cols-[190px_minmax(0,1fr)] md:gap-10">
      <h3 className="m-0 text-xs font-bold tracking-[.18em] uppercase text-muted md:pt-2">{title}</h3>
      <div className="min-w-0">{children}</div>
    </div>
  )
}

export function ResumeSection() {
  const site = useSite()
  const t = useTranslations('Resume')
  const {download, exporting} = useResumeDownload()
  const pillBase = 'inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-full border px-4 text-[11px] font-bold tracking-[.1em] uppercase no-underline transition-colors disabled:cursor-wait disabled:opacity-60 sm:min-h-10 sm:w-auto'
  const pill = `${pillBase} border-line-strong text-paper hover:bg-paper hover:text-ink`
  const solidPill = `${pillBase} border-paper bg-paper text-ink hover:opacity-85`

  return (
    <section id="curriculo" aria-labelledby="resume-title" className="border-t border-line">
      <div className="page-container py-14 md:py-20">
        <header className="flex w-full flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-6">
          <div>
            <p className="m-0 text-xs font-bold tracking-[.2em] uppercase text-muted">{t('eyebrow')}</p>
            <h2 id="resume-title" className="mt-2 mb-0 font-display text-[clamp(2.5rem,7vw,4rem)] leading-[.95] font-normal tracking-[-.03em] text-paper">{site.copy.resumeEyebrow || t('title')}</h2>
          </div>
          <div className="grid w-full grid-cols-1 gap-2.5 sm:flex sm:w-auto sm:flex-wrap sm:items-center">
            <a className={pill} href={`mailto:${site.contacts.email}`}>{t('email')} <span aria-hidden="true">↗</span></a>
            <a className={pill} href={site.contacts.linkedin} target="_blank" rel="noreferrer">{t('linkedin')} <span aria-hidden="true">↗</span></a>
            <button className={solidPill} type="button" onClick={download} disabled={exporting}>
              {exporting ? t('generating') : t('download')}
              <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8 2v8m0 0 3-3m-3 3L5 7M3 13h10" /></svg>
            </button>
          </div>
        </header>

        <div className="mt-10 grid gap-10 md:mt-14">
          <ResumeBlock title={t('summary')}>
            <p className="m-0 max-w-[66ch] font-display text-[clamp(1.35rem,2.6vw,1.75rem)] leading-[1.35] text-paper">{site.copy.resumeSummary}</p>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-soft">
              <span>{site.copy.resumeRole}</span>
              <span>{site.copy.resumeLocation}</span>
            </div>
          </ResumeBlock>

          <ResumeBlock title={t('experience')}>
            <div className="grid gap-7">
              {site.experience.map(entry => {
                const {position, progression} = splitRole(entry.role)
                const [previousRole, nextRole] = progression.split('→').map(value => value.trim())
                return (
                  <article className="relative border-l border-line pl-5 last:pb-0" key={entry.id}>
                    <span className="absolute top-1.5 -left-[4px] h-[7px] w-[7px] rounded-full bg-paper" aria-hidden="true" />
                    <div className="flex flex-col gap-0.5 sm:flex-row sm:flex-wrap sm:items-baseline sm:justify-between sm:gap-x-4 sm:gap-y-1">
                      <p className="m-0 text-xs font-bold tracking-[.14em] uppercase text-muted">{entry.company}</p>
                      <p className="m-0 text-sm text-muted">{entry.period}</p>
                    </div>
                    <h4 className="mt-1.5 mb-0 font-display text-[1.55rem] leading-[1.05] font-normal text-paper">{position}</h4>
                    {previousRole && nextRole && (
                      <div className="mt-2.5 flex flex-wrap items-center gap-2 text-[11px] font-bold tracking-[.06em] uppercase">
                        <span className="rounded-md border border-line px-2 py-1 text-soft">{previousRole}</span>
                        <span className="text-muted" aria-hidden="true">→</span>
                        <span className="rounded-md border border-paper bg-paper px-2 py-1 text-ink">{nextRole}</span>
                      </div>
                    )}
                    <p className="mt-2 mb-0 text-[11px] tracking-[.1em] uppercase text-muted">{entry.location}</p>
                    <p className="mt-2.5 mb-0 max-w-[68ch] text-[15px] leading-[1.7] text-soft">{entry.description}</p>
                  </article>
                )
              })}
            </div>
          </ResumeBlock>

          <ResumeBlock title={t('education')}>
            <div className="grid gap-4 sm:grid-cols-2">
              {site.education.map(entry => (
                <article className="rounded-2xl border border-line bg-card p-4 sm:p-5" key={entry.id}>
                  <p className="m-0 text-xs text-muted">{entry.period}</p>
                  <h4 className="mt-1.5 mb-0 font-display text-[1.35rem] leading-[1.1] font-normal text-paper">{entry.course}</h4>
                  <p className="mt-1.5 mb-0 text-sm text-soft">{entry.school}</p>
                  {entry.note && <p className="mt-2 mb-0 text-xs leading-[1.5] text-muted">{entry.note}</p>}
                </article>
              ))}
            </div>
          </ResumeBlock>

          <ResumeBlock title={t('skills')}>
            <div className="grid gap-6 sm:grid-cols-2">
              {Object.entries(site.resumeSkills).map(([group, items]) => (
                <div key={group}>
                  <h4 className="m-0 mb-3 text-xs font-bold tracking-[.14em] uppercase text-muted">{t(`skillGroups.${group}`)}</h4>
                  <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                    {items.map(item => (
                      <li className="rounded-lg border border-line bg-card px-2.5 py-1.5 text-xs leading-none text-soft" key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </ResumeBlock>

          <ResumeBlock title={t('languages')}>
            <ul className="m-0 grid max-w-xl list-none gap-3 p-0 sm:grid-cols-2">
              {site.resumeLanguages.map(language => (
                <li className="flex items-center justify-between gap-4 rounded-2xl border border-line bg-card px-4 py-3" key={language.id}>
                  <span className="font-display text-xl leading-none text-paper">{language.name}</span>
                  <span className="text-[11px] font-bold tracking-[.1em] uppercase text-muted">{language.level} · {language.cefr}</span>
                </li>
              ))}
            </ul>
          </ResumeBlock>
        </div>
      </div>
    </section>
  )
}
