'use client'

import {useState} from 'react'
import {useTranslations} from 'next-intl'
import {useProjects} from '@/app/components/providers/content-provider'
import {ProjectLogo} from './project-logo'

type Filter = 'all' | 'professional' | 'personal'
const INITIAL_VISIBLE = 6
const FILTERS: Filter[] = ['all', 'professional', 'personal']

export function ProjectsSection() {
  const projects = useProjects()
  const t = useTranslations('Projects')
  const [filter, setFilter] = useState<Filter>('all')
  const [showAll, setShowAll] = useState(false)

  const filtered = filter === 'all' ? projects : projects.filter(project => project.group === filter)
  const visible = showAll ? filtered : filtered.slice(0, INITIAL_VISIBLE)
  const count = (group: Filter) => group === 'all' ? projects.length : projects.filter(project => project.group === group).length

  return (
    <section id="projetos" aria-labelledby="projects-title" className="border-t border-line">
      <div className="page-container py-14 md:py-20">
        <header className="w-full max-w-2xl">
          <p className="m-0 text-xs font-bold tracking-[.2em] uppercase text-muted">{t('eyebrow')}</p>
          <h2 id="projects-title" className="mt-2 mb-0 font-display text-[clamp(2.5rem,7vw,4rem)] leading-[.95] font-normal tracking-[-.03em] text-paper">{t('title')}</h2>
          <p className="mt-4 mb-0 text-[15px] leading-[1.7] text-soft md:text-base">{t('description')}</p>
        </header>

        <div className="mt-8 grid w-full grid-cols-1 gap-2 sm:flex sm:flex-wrap sm:items-center" role="group" aria-label={t('eyebrow')}>
          {FILTERS.map(item => (
            <button
              key={item}
              type="button"
              aria-pressed={filter === item}
              onClick={() => { setFilter(item); setShowAll(false) }}
              className={`inline-flex min-h-11 w-full items-center justify-center rounded-full border px-4 text-xs font-bold tracking-[.08em] uppercase transition-colors sm:min-h-9 sm:w-auto ${filter === item ? 'border-paper bg-paper text-ink' : 'border-line text-soft hover:bg-card-hover hover:text-paper'}`}
            >
              {t(item)} <span className="ml-1 opacity-60">{count(item)}</span>
            </button>
          ))}
        </div>

        {filtered.length === 0
          ? <p className="mt-8 text-[15px] text-soft">{t('empty')}</p>
          : (
            <div className="mt-6 grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {visible.map(project => (
                <article className="flex w-full min-w-0 flex-col rounded-2xl border border-line bg-card p-4 transition-colors hover:border-line-strong hover:bg-card-hover sm:p-5" key={project.id}>
                  <div className="flex items-start justify-between gap-3">
                    <ProjectLogo id={project.id} title={project.title} />
                    <span className="shrink-0 rounded-full border border-line px-2.5 py-1 text-[10px] font-bold tracking-[.08em] whitespace-nowrap text-muted uppercase">{t(`groups.${project.group}`)}</span>
                  </div>
                  <h3 className="mt-4 mb-0 font-display text-[1.65rem] leading-[1.05] font-normal text-paper">{project.title}</h3>
                  <p className="mt-2 mb-0 flex-1 text-sm leading-[1.65] text-soft">{project.description}</p>
                  <ul className="m-0 mt-4 flex list-none flex-wrap gap-1.5 p-0" aria-label={t('technologies')}>
                    {project.tags.slice(0, 4).map(tag => (
                      <li className="rounded-md border border-line px-2 py-1 text-[11px] leading-none text-soft" key={tag}>{tag}</li>
                    ))}
                    {project.tags.length > 4 && <li className="rounded-md border border-line px-2 py-1 text-[11px] leading-none text-muted">+{project.tags.length - 4}</li>}
                  </ul>
                  {project.url && (
                    <a className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-full border border-line-strong px-4 text-xs font-bold tracking-[.1em] uppercase text-paper no-underline transition-colors hover:bg-paper hover:text-ink sm:min-h-9 sm:w-max sm:border-0 sm:px-0 sm:hover:bg-transparent sm:hover:text-paper sm:hover:opacity-70" href={project.url} target="_blank" rel="noreferrer">
                      {t('visit')} <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </article>
              ))}
            </div>
          )}

        {filtered.length > INITIAL_VISIBLE && (
          <div className="mt-8 flex w-full justify-center">
            <button
              type="button"
              onClick={() => setShowAll(value => !value)}
              className="min-h-11 w-full rounded-full border border-line-strong px-5 text-xs font-bold tracking-[.1em] uppercase text-paper transition-colors hover:bg-paper hover:text-ink sm:min-h-10 sm:w-auto"
            >
              {showAll ? t('showLess') : t('showAll', {count: filtered.length})}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
