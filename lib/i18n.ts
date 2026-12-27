export const locales = ['pt-BR', 'en', 'es'] as const
export type Locale = (typeof locales)[number]

export const defaultLocale: Locale = 'pt-BR'

export function localeFromTag(tag: string | null | undefined): Locale | null {
  const normalized = tag?.trim().toLowerCase()
  if (!normalized) return null
  const base = normalized.split(/[-_]/)[0]
  if (base === 'pt') return 'pt-BR'
  if (base === 'en') return 'en'
  if (base === 'es') return 'es'
  return null
}

/** Picks the best supported language from an Accept-Language header. */
export function detectLocaleFromAcceptLanguage(header: string | null | undefined): Locale {
  if (!header) return defaultLocale
  const ranked = header
    .split(',')
    .map((part, index) => {
      const [tag, ...params] = part.trim().split(';')
      let quality = 1
      for (const param of params) {
        const [key, value] = param.trim().split('=')
        if (key === 'q') {
          const parsed = Number(value)
          if (Number.isFinite(parsed)) quality = parsed
        }
      }
      return { tag: tag?.trim() ?? '', quality, index }
    })
    .filter(item => item.tag && item.quality > 0)
    .sort((a, b) => b.quality - a.quality || a.index - b.index)

  for (const item of ranked) {
    const locale = localeFromTag(item.tag)
    if (locale) return locale
  }
  return defaultLocale
}

/** Picks the best supported language from navigator.languages. */
export function detectBrowserLocale(languages: readonly string[] | null | undefined): Locale {
  for (const language of languages ?? []) {
    const locale = localeFromTag(language)
    if (locale) return locale
  }
  return defaultLocale
}

export function formatDate(value: string, locale: Locale): string {
  const date = /^\d{4}-\d{2}-\d{2}$/.test(value) ? new Date(`${value}T12:00:00Z`) : new Date(value)
  if (Number.isNaN(date.getTime())) return value
  return new Intl.DateTimeFormat(locale, {day: '2-digit', month: 'long', year: 'numeric', timeZone: 'UTC'}).format(date)
}
