import type {Project, SiteContent} from '@/lib/content/types'

export type ResumePdfLabels = {
  summary: string
  experience: string
  education: string
  skills: string
  languages: string
  projects: string
  skillGroups: Record<string, string>
  promotionJoiner: string
  downloadFileName: string
}

function splitRole(role: string) {
  const [position, ...progressionParts] = role.split(' · ')
  return {position, progression: progressionParts.join(' · ')}
}

export async function downloadResumePdf(site: SiteContent, projects: Project[], labels: ResumePdfLabels) {
  const {jsPDF} = await import('jspdf')
  const pdf = new jsPDF({orientation: 'portrait', unit: 'mm', format: 'a4'})
  const pageWidth = pdf.internal.pageSize.getWidth()
  const pageHeight = pdf.internal.pageSize.getHeight()
  const margin = 18
  const contentWidth = pageWidth - margin * 2
  const bottom = pageHeight - 18
  let y = margin
  const nextPage = () => { pdf.addPage(); y = margin }
  const ensureSpace = (height: number) => { if (y + height > bottom) nextPage() }
  const line = (offset = 0) => {
    ensureSpace(6)
    pdf.setDrawColor(185, 185, 185)
    pdf.setLineWidth(.25)
    pdf.line(margin, y + offset, pageWidth - margin, y + offset)
  }
  const paragraph = (text: string, size = 10, leading = 4.5) => {
    pdf.setFont('helvetica', 'normal')
    pdf.setFontSize(size)
    pdf.setTextColor(45, 45, 45)
    const lines = pdf.splitTextToSize(text, contentWidth)
    ensureSpace(lines.length * leading + 2)
    pdf.text(lines, margin, y)
    y += lines.length * leading + 2
  }
  const section = (title: string) => {
    ensureSpace(13)
    if (y > margin) line()
    y += 6
    pdf.setFont('helvetica', 'bold')
    pdf.setFontSize(11)
    pdf.setTextColor(25, 25, 25)
    pdf.text(title.toUpperCase(), margin, y)
    y += 7
  }
  const item = (title: string, subtitle: string, detail: string) => {
    ensureSpace(18)
    pdf.setFont('helvetica', 'bold')
    pdf.setFontSize(10.5)
    pdf.setTextColor(30, 30, 30)
    pdf.text(title, margin, y)
    y += 4.8
    pdf.setFont('helvetica', 'normal')
    pdf.setFontSize(9.5)
    pdf.setTextColor(85, 85, 85)
    const subtitleLines = pdf.splitTextToSize(subtitle, contentWidth)
    ensureSpace(subtitleLines.length * 4.2)
    pdf.text(subtitleLines, margin, y)
    y += subtitleLines.length * 4.2
    if (detail) paragraph(detail, 9.5, 4.2)
    y += 3
  }

  pdf.setProperties({title: `${site.identity.name} - ${site.copy.resumeRole}`, author: site.identity.name, subject: site.copy.resumeEyebrow})
  pdf.setFont('helvetica', 'bold')
  pdf.setFontSize(22)
  pdf.setTextColor(25, 25, 25)
  pdf.text(site.identity.name, margin, y)
  y += 8
  pdf.setFont('helvetica', 'normal')
  pdf.setFontSize(11)
  pdf.setTextColor(75, 75, 75)
  pdf.text(site.copy.resumeRole, margin, y)
  y += 5
  pdf.setFontSize(9)
  pdf.text(`${site.copy.resumeLocation}  |  ${site.contacts.email}`, margin, y)
  y += 4.5
  pdf.text(`${site.contacts.linkedin}  |  ${site.contacts.github}`, margin, y)
  y += 8

  section(labels.summary)
  paragraph(site.copy.resumeSummary)

  section(labels.experience)
  site.experience.forEach(entry => {
    const {position, progression = ''} = splitRole(entry.role)
    const pdfRole = progression ? `${position} - ${progression.replace(/\s*→\s*/, ` ${labels.promotionJoiner} `)}` : position
    item(pdfRole, `${entry.company} | ${entry.location} | ${entry.period}`, entry.description)
  })

  section(labels.education)
  site.education.forEach(entry => item(
    entry.course,
    [entry.school, entry.period, entry.note ?? ''].filter(Boolean).join(' | '),
    '',
  ))

  section(labels.skills)
  Object.entries(site.resumeSkills).forEach(([group, items]) => {
    ensureSpace(11)
    const groupLabel = labels.skillGroups[group] ?? group
    pdf.setFont('helvetica', 'bold')
    pdf.setFontSize(9.5)
    pdf.setTextColor(45, 45, 45)
    pdf.text(`${groupLabel}:`, margin, y)
    const labelWidth = pdf.getTextWidth(`${groupLabel}: `)
    pdf.setFont('helvetica', 'normal')
    const skillLines = pdf.splitTextToSize(items.join(' · '), contentWidth - labelWidth)
    pdf.text(skillLines, margin + labelWidth, y)
    y += Math.max(1, skillLines.length) * 4.5 + 2
  })

  const featured = projects.filter(project => project.id === 'miraj' || project.id === 'mimelie')
  const featuredProjects = (featured.length ? featured : projects.filter(project => project.group === 'personal').slice(0, 2))
    .sort((a, b) => Number(b.id === 'miraj') - Number(a.id === 'miraj'))
  if (featuredProjects.length) {
    section(labels.projects)
    featuredProjects.forEach(project => item(project.title, project.tags.join(' · '), project.description))
  }

  section(labels.languages)
  site.resumeLanguages.forEach(language => item(language.name, `${language.level} | ${language.cefr}`, ''))

  const pages = pdf.getNumberOfPages()
  for (let page = 1; page <= pages; page++) {
    pdf.setPage(page)
    pdf.setFont('helvetica', 'normal')
    pdf.setFontSize(8)
    pdf.setTextColor(120, 120, 120)
    pdf.text(`${site.identity.name} · ${page}/${pages}`, pageWidth - margin, pageHeight - 10, {align: 'right'})
  }
  pdf.save(site.copy.downloadFileName || labels.downloadFileName)
}
