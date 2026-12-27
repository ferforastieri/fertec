import {headers} from 'next/headers'
import {getRequestConfig} from 'next-intl/server'
import {detectLocaleFromAcceptLanguage} from '@/lib/i18n'
import {getMessages} from '@/lib/messages'

export default getRequestConfig(async () => {
  const requestHeaders = await headers()
  const locale = detectLocaleFromAcceptLanguage(requestHeaders.get('accept-language'))
  return {
    locale,
    timeZone: 'America/Sao_Paulo',
    messages: getMessages(locale),
  }
})
