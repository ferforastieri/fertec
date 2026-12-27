import type {Locale} from '@/lib/i18n'
import enContent from '@/messages/content/en.json'
import esContent from '@/messages/content/es.json'
import {seedProjects, seedSite} from './seed'
import type {Project, SiteContent} from './types'

type TranslatedCopy = Record<keyof SiteContent['copy'], string>
type TranslatedExperience = Record<string, {company: string; role: string; location: string; period: string; description: string}>
type TranslatedEducation = Record<string, {school: string; course: string; period: string; note: string}>
type TranslatedLanguage = Record<string, {name: string; level: string; cefr: string}>
type TranslatedContent = {
  identity: {jobTitle: string; location: string}
  metadataDescription: string
  copy: TranslatedCopy
  experience: TranslatedExperience
  education: TranslatedEducation
  resumeLanguages: TranslatedLanguage
  resumeSkills: Record<string, string[]>
  projectDescriptions: Record<string, string>
}

const translations: Partial<Record<Locale, TranslatedContent>> = {
  en: enContent as TranslatedContent,
  es: esContent as TranslatedContent,
}

function pick(base: string, seedValue: string, translated: string | undefined): string {
  return translated !== undefined && base === seedValue ? translated : base
}

function sameList(a: string[] | undefined, b: string[] | undefined): boolean {
  return JSON.stringify(a ?? []) === JSON.stringify(b ?? [])
}

export function localizeSite(base: SiteContent, locale: Locale): SiteContent {
  if (locale === 'pt-BR') return base
  const translated = translations[locale]
  if (!translated) return base

  const seed = seedSite
  const copy = Object.fromEntries(
    Object.entries(base.copy).map(([key, value]) => {
      const copyKey = key as keyof SiteContent['copy']
      return [key, pick(value, seed.copy[copyKey], translated.copy[copyKey])]
    }),
  ) as SiteContent['copy']

  const experience = base.experience.map(item => {
    const seedItem = seed.experience.find(entry => entry.id === item.id)
    const translatedItem = translated.experience[item.id]
    if (!seedItem || !translatedItem) return item
    return {
      ...item,
      company: pick(item.company, seedItem.company, translatedItem.company),
      role: pick(item.role, seedItem.role, translatedItem.role),
      location: pick(item.location, seedItem.location, translatedItem.location),
      period: pick(item.period, seedItem.period, translatedItem.period),
      description: pick(item.description, seedItem.description, translatedItem.description),
    }
  })

  const education = base.education.map(item => {
    const seedItem = seed.education.find(entry => entry.id === item.id)
    const translatedItem = translated.education[item.id]
    if (!seedItem || !translatedItem) return item
    const note = item.note === seedItem.note ? translatedItem.note || undefined : item.note
    return {
      ...item,
      school: pick(item.school, seedItem.school, translatedItem.school),
      course: pick(item.course, seedItem.course, translatedItem.course),
      period: pick(item.period, seedItem.period, translatedItem.period),
      ...(note ? {note} : {}),
    }
  })

  const resumeLanguages = base.resumeLanguages.map(item => {
    const seedItem = seed.resumeLanguages.find(entry => entry.id === item.id)
    const translatedItem = translated.resumeLanguages[item.id]
    if (!seedItem || !translatedItem) return item
    return {
      ...item,
      name: pick(item.name, seedItem.name, translatedItem.name),
      level: pick(item.level, seedItem.level, translatedItem.level),
      cefr: pick(item.cefr, seedItem.cefr, translatedItem.cefr),
    }
  })

  const resumeSkills = Object.fromEntries(
    Object.entries(base.resumeSkills).map(([group, items]) => {
      const seedItems = seed.resumeSkills[group]
      const translatedItems = translated.resumeSkills[group]
      return [group, sameList(items, seedItems) && translatedItems ? translatedItems : items]
    }),
  ) as SiteContent['resumeSkills']

  return {
    ...base,
    identity: {
      ...base.identity,
      jobTitle: pick(base.identity.jobTitle, seed.identity.jobTitle, translated.identity?.jobTitle),
      location: pick(base.identity.location, seed.identity.location, translated.identity?.location),
    },
    metadata: {
      ...base.metadata,
      description: pick(base.metadata.description, seed.metadata.description, translated.metadataDescription),
    },
    copy,
    experience,
    education,
    resumeLanguages,
    resumeSkills,
  }
}

export function localizeProjects(base: Project[], locale: Locale): Project[] {
  if (locale === 'pt-BR') return base
  const translated = translations[locale]
  if (!translated) return base
  return base.map(project => {
    const seedProject = seedProjects.find(entry => entry.id === project.id)
    const description = translated.projectDescriptions[project.id]
    if (!seedProject || description === undefined) return project
    return {
      ...project,
      description: pick(project.description, seedProject.description, description),
    }
  })
}
