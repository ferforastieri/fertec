'use client'

import {type CSSProperties} from 'react'
import {SignalSurface} from '@/app/components/ui/signal-surface'
import {usePreferences} from '@/app/components/ui/preferences-provider'

/** Fundo do hero: foto, malha reativa e lavagem de papel, como no hero original. */
export function HeroBackdrop() {
  const {theme} = usePreferences()
  const dark = theme === 'dark'
  const desktopWash = dark
    ? 'radial-gradient(circle at 50% 42%,rgba(243,237,228,.08),transparent 32%),linear-gradient(90deg,rgba(10,11,9,.84),rgba(10,11,9,.38) 34%,rgba(10,11,9,.38) 66%,rgba(10,11,9,.84)),linear-gradient(180deg,rgba(10,11,9,.32),rgba(10,11,9,.52))'
    : 'radial-gradient(circle at 50% 42%,rgba(255,253,248,.34),transparent 42%),linear-gradient(90deg,rgba(242,237,228,.76),rgba(242,237,228,.44) 34%,rgba(242,237,228,.44) 66%,rgba(242,237,228,.76)),linear-gradient(180deg,rgba(242,237,228,.34),rgba(242,237,228,.62))'
  const mobileWash = dark
    ? 'linear-gradient(rgba(10,11,9,.7),rgba(10,11,9,.86))'
    : 'linear-gradient(rgba(246,242,234,.72),rgba(246,242,234,.9))'
  const washStyle = {'--hero-desktop-wash': desktopWash, '--hero-mobile-wash': mobileWash} as CSSProperties

  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div
        className={`absolute inset-0 bg-cover bg-[position:54%_center] md:bg-center ${dark ? '[filter:sepia(.28)_saturate(.5)_contrast(.9)]' : 'opacity-55 [filter:grayscale(.62)_sepia(.2)_contrast(.82)_brightness(1.18)]'}`}
        style={{backgroundImage: `linear-gradient(rgba(12,13,13,.62),rgba(12,13,13,.7)),url('/assets/hero-backdrop.webp')`}}
      />
      <SignalSurface />
      <div className="hero-wash absolute inset-0" style={washStyle} />
    </div>
  )
}
