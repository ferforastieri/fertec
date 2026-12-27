import {headers} from 'next/headers'
import {detectLocaleFromAcceptLanguage, type Locale} from './i18n'

export async function requestLocale(): Promise<Locale> {
  const requestHeaders = await headers()
  return detectLocaleFromAcceptLanguage(requestHeaders.get('accept-language'))
}
