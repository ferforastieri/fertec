'use client'

import {useState} from 'react'
import {useTranslations} from 'next-intl'
import {useProjects, useSite} from '@/app/components/providers/content-provider'
import {downloadResumePdf} from '@/lib/resume-pdf'

export function useResumeDownload() {
  const site = useSite()
  const projects = useProjects()
  const t = useTranslations('Resume')
  const [exporting, setExporting] = useState(false)

  const download = async () => {
    if (exporting) return
    setExporting(true)
    try {
      await downloadResumePdf(site, projects, {
        summary: t('summary'),
        experience: t('experience'),
        education: t('education'),
        skills: t('skills'),
        languages: t('languages'),
        projects: t('projects'),
        skillGroups: {
          frontend: t('skillGroups.frontend'),
          backend: t('skillGroups.backend'),
          data: t('skillGroups.data'),
          delivery: t('skillGroups.delivery'),
          management: t('skillGroups.management'),
        },
        promotionJoiner: t('promotionJoiner'),
        downloadFileName: t('downloadFileName'),
      })
    } catch (error) {
      console.error('Não foi possível gerar o currículo em PDF.', error)
    } finally {
      setExporting(false)
    }
  }

  return {download, exporting}
}
