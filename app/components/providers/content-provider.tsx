'use client'

import {createContext, useContext, useMemo, type ReactNode} from 'react'
import type {Project, SiteContent} from '@/lib/content/types'
import {localizeProjects, localizeSite} from '@/lib/content/localize'
import {usePreferences} from '@/app/components/ui/preferences-provider'

type Content = {site: SiteContent; projects: Project[]}

const ContentContext = createContext<Content | null>(null)

export function ContentProvider({site, projects, children}: Content & {children: ReactNode}) {
  const {locale} = usePreferences()
  const value = useMemo<Content>(() => ({
    site: localizeSite(site, locale),
    projects: localizeProjects(projects, locale),
  }), [site, projects, locale])
  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>
}

export function useContent(): Content {
  const value = useContext(ContentContext)
  if (!value) throw new Error('useContent deve ser usado dentro de ContentProvider')
  return value
}

export function useSite(): SiteContent {
  return useContent().site
}

export function useProjects(): Project[] {
  return useContent().projects
}
