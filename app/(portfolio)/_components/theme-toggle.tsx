'use client'

import {useTranslations} from 'next-intl'
import {usePreferences} from '@/app/components/ui/preferences-provider'

export function ThemeToggle({className = ''}: {className?: string}) {
  const t = useTranslations('Nav')
  const {theme, toggleTheme} = usePreferences()
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={t('theme')}
      title={t('theme')}
      className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line text-paper transition-colors hover:bg-paper hover:text-ink ${className}`}
    >
      {theme === 'dark'
        ? <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="3.6" /><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42" /></svg>
        : <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20.5 15.2A8.5 8.5 0 0 1 8.8 3.5 8.5 8.5 0 1 0 20.5 15.2Z" /></svg>}
    </button>
  )
}
