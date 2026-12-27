import ptBR from '@/messages/pt-BR.json'
import en from '@/messages/en.json'
import es from '@/messages/es.json'
import type {Locale} from './i18n'

export type Messages = typeof ptBR

export const messagesByLocale: Record<Locale, Messages> = {
  'pt-BR': ptBR,
  en,
  es,
}

export function getMessages(locale: Locale): Messages {
  return messagesByLocale[locale] ?? messagesByLocale['pt-BR']
}
