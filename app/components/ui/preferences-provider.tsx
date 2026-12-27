'use client'

import {createContext, useContext, useEffect, useMemo, useState, type ReactNode} from 'react'
import {NextIntlClientProvider} from 'next-intl'
import {detectBrowserLocale, type Locale} from '@/lib/i18n'
import {getMessages} from '@/lib/messages'

export type {Locale}
export type Theme = 'dark' | 'light'

type Preferences = {
  locale: Locale
  theme: Theme
  toggleTheme: () => void
}

const PreferencesContext = createContext<Preferences | null>(null)

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme
  document.documentElement.style.colorScheme = theme
}

export function PreferencesProvider({initialLocale, children}: {initialLocale: Locale; children: ReactNode}) {
  const [locale, setLocale] = useState<Locale>(initialLocale)
  const [theme, setTheme] = useState<Theme>('dark')

  useEffect(() => {
    const stored = localStorage.getItem('theme')
    const initial: Theme = stored === 'light' || stored === 'dark'
      ? stored
      : matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
    applyTheme(initial)
    setTheme(initial)
    localStorage.setItem('theme', initial)
  }, [])

  useEffect(() => {
    const detected = detectBrowserLocale(navigator.languages)
    if (detected !== initialLocale) setLocale(detected)
    const sync = () => setLocale(detectBrowserLocale(navigator.languages))
    window.addEventListener('languagechange', sync)
    return () => window.removeEventListener('languagechange', sync)
  }, [initialLocale])

  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  const value = useMemo<Preferences>(() => ({
    locale,
    theme,
    toggleTheme: () => setTheme(current => {
      const next: Theme = current === 'dark' ? 'light' : 'dark'
      applyTheme(next)
      localStorage.setItem('theme', next)
      return next
    }),
  }), [locale, theme])

  return (
    <PreferencesContext.Provider value={value}>
      <NextIntlClientProvider locale={locale} timeZone="America/Sao_Paulo" messages={getMessages(locale)}>
        {children}
      </NextIntlClientProvider>
    </PreferencesContext.Provider>
  )
}

export function usePreferences() {
  const context = useContext(PreferencesContext)
  if (!context) throw new Error('usePreferences must be used inside PreferencesProvider')
  return context
}
