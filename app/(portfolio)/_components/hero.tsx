'use client'

import {useEffect} from 'react'
import Image from 'next/image'
import {useTranslations} from 'next-intl'
import {HomePillLink} from '@/app/components/ui/home-pill-link'
import {TypedText} from '@/app/components/ui/typed-text'
import {useSite} from '@/app/components/providers/content-provider'
import {AnimatedIdentity} from './animated-identity'
import {CornerDetails} from './corner-details'
import {HeroBackdrop} from './hero-backdrop'

export function Hero() {
  const site = useSite()
  const t = useTranslations('Hero')

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>('.hero-fade'))
    if (!elements.length) return
    const desktop = matchMedia('(min-width: 768px)')
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
    let raf = 0
    const reset = () => elements.forEach(element => {
      element.style.opacity = ''
      element.style.transform = ''
      element.style.pointerEvents = ''
    })
    const update = () => {
      raf = 0
      if (!desktop.matches) {
        reset()
        return
      }
      const distance = Math.max(220, innerHeight * .34)
      const progress = Math.min(1, Math.max(0, scrollY / distance))
      elements.forEach(element => {
        element.style.opacity = String(1 - progress)
        element.style.transform = reducedMotion.matches ? 'none' : `translate3d(0,${-progress * 18}px,0)`
        element.style.pointerEvents = progress > .85 ? 'none' : ''
      })
    }
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    window.addEventListener('scroll', schedule, {passive: true})
    window.addEventListener('resize', schedule, {passive: true})
    desktop.addEventListener('change', schedule)
    reducedMotion.addEventListener('change', schedule)
    schedule()
    return () => {
      if (raf) cancelAnimationFrame(raf)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      desktop.removeEventListener('change', schedule)
      reducedMotion.removeEventListener('change', schedule)
      reset()
    }
  }, [])

  return (
    <section id="inicio" aria-labelledby="portfolio-title" className="home-hero relative isolate flex min-h-[calc(100svh-3.5rem)] w-full flex-col overflow-hidden py-7 md:py-10">
      <HeroBackdrop />

      <div className="page-container relative z-10 flex flex-1 flex-col gap-7 md:block md:min-h-[560px]">
        <div className="hero-stage order-1 grid w-full place-items-center md:absolute md:top-1/2 md:left-1/2 md:block md:w-[min(72vw,920px)] md:-translate-x-1/2 md:-translate-y-1/2">
          <AnimatedIdentity passion={site.copy.homePassion} role={site.copy.homeRole} />
          <div className="scene-portrait relative mx-auto mt-6 aspect-square w-full max-w-[360px] overflow-hidden rounded-[26px] border border-[color-mix(in_srgb,var(--paper)_22%,transparent)] bg-card shadow-[0_25px_50px_-12px_rgba(0,0,0,.5)] md:mt-5 md:w-[clamp(140px,14vw,190px)] md:max-w-none md:rounded-3xl">
            <Image src="/assets/fernando.png" alt={t('portraitAlt')} fill priority sizes="(max-width: 767px) 100vw, 190px" className="object-cover" />
          </div>
        </div>

        <div className="order-2 grid w-full gap-2 text-center text-[15px] leading-[1.6] text-[color-mix(in_srgb,var(--paper)_90%,transparent)] md:hidden">
          <span className="text-[10px] font-[760] tracking-[.18em] text-[color-mix(in_srgb,var(--paper)_70%,transparent)] uppercase">{t('aboutLabel')}</span>
          <p className="m-0 whitespace-pre-line"><TypedText text={site.copy.homeAbout} /></p>
        </div>

        <CornerDetails />

        <div className="order-4 w-full border-t border-[color-mix(in_srgb,var(--paper)_24%,transparent)] pt-6 text-center md:hidden">
          <p className="m-0 origin-center -rotate-2 font-display text-[clamp(2.2rem,9vw,2.75rem)] leading-none italic">
            <TypedText text={site.copy.profileSignature} />
          </p>
          <p className="mx-auto mt-3 mb-0 max-w-[36ch] text-sm leading-[1.55] font-[560] text-soft">
            <TypedText text={site.copy.profileIntroduction} />
          </p>
          <HomePillLink className="mt-4 w-full" href={`mailto:${site.contacts.email}`} label={t('contactCta')} />
        </div>

        <aside className="hero-fade absolute top-0 right-0 z-20 hidden w-[min(24vw,250px)] text-right text-soft md:block">
          <p className="m-0 origin-right -rotate-3 font-display text-[clamp(24px,2.2vw,32px)] leading-none italic">
            <TypedText text={site.copy.profileSignature} />
          </p>
          <p className="mt-2 mb-0 ml-auto max-w-[30ch] text-[11px] leading-[1.45] font-[560] text-[color-mix(in_srgb,var(--paper)_88%,transparent)]">
            <TypedText text={site.copy.profileIntroduction} />
          </p>
          <HomePillLink className="mt-2" href={site.contacts.linkedin} label={t('contactCta')} external />
        </aside>

        <a
          className="scroll-cue order-5 mx-auto inline-flex min-h-10 w-full items-center justify-center gap-2 text-xs font-[760] tracking-[.14em] text-paper uppercase no-underline opacity-80 transition-opacity duration-200 hover:opacity-100 md:absolute md:bottom-0 md:left-1/2 md:w-max md:-translate-x-1/2"
          href="#curriculo"
        >
          <span>{t('scroll')}</span>
          <span className="text-base font-normal opacity-80" aria-hidden="true">↓</span>
        </a>
      </div>
    </section>
  )
}
