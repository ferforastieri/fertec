'use client'

import {useTranslations} from 'next-intl'
import {useSite} from '@/app/components/providers/content-provider'
import {SocialIcon, type SocialNetwork} from '@/app/components/ui/social-icon'

const networks: SocialNetwork[] = ['linkedin', 'github', 'x']

export function SiteFooter() {
  const site = useSite()
  const t = useTranslations('Footer')
  const nav = useTranslations('Nav')
  const resume = useTranslations('Resume')
  const year = new Date().getFullYear()

  return (
    <footer id="contato" className="border-t border-line">
      <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-6 md:px-8 md:py-20">
        <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_280px] md:items-start">
          <div>
            <p className="m-0 text-xs font-bold tracking-[.2em] uppercase text-muted">{t('eyebrow')}</p>
            <h2 className="mt-2 mb-0 font-display text-[clamp(2.5rem,7vw,4rem)] leading-[.95] font-normal tracking-[-.03em] text-paper">{t('title')}</h2>
            <p className="mt-4 mb-0 max-w-[48ch] text-[15px] leading-[1.7] text-soft">{site.copy.profileIntroduction || t('text')}</p>
            <a className="mt-6 inline-flex max-w-full items-center gap-2 font-display text-[clamp(1.25rem,3.5vw,2rem)] leading-tight break-all text-paper underline decoration-line-strong underline-offset-[6px] transition-opacity hover:opacity-75" href={`mailto:${site.contacts.email}`}>
              {site.contacts.email} <span className="font-sans text-base" aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="grid gap-6 rounded-2xl border border-line bg-card p-5">
            <div>
              <p className="m-0 text-[11px] font-bold tracking-[.16em] uppercase text-muted">{t('location')}</p>
              <p className="mt-1.5 mb-0 text-sm text-soft">{site.identity.location}</p>
            </div>
            <div>
              <p className="m-0 text-[11px] font-bold tracking-[.16em] uppercase text-muted">{t('networks')}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {networks.map(network => (
                  <a
                    key={network}
                    className="grid h-10 w-10 place-items-center rounded-full border border-line text-paper transition-colors hover:bg-paper hover:text-ink"
                    href={site.contacts[network]}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={site.networks[network]}
                    title={site.networks[network]}
                  >
                    <SocialIcon network={network} className="h-4 w-4" />
                  </a>
                ))}
                <a
                  className="grid h-10 w-10 place-items-center rounded-full border border-line text-paper transition-colors hover:bg-paper hover:text-ink"
                  href={`mailto:${site.contacts.email}`}
                  aria-label={resume('email')}
                  title={resume('email')}
                >
                  <SocialIcon network="email" className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p className="m-0">© {year} {site.identity.name} · {t('rights')}</p>
          <a className="inline-flex w-max items-center gap-1.5 text-xs font-bold tracking-[.1em] uppercase text-soft no-underline transition-colors hover:text-paper" href="#inicio">
            {nav('backTop')} <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  )
}
