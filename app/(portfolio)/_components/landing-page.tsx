'use client'

import {SiteHeader} from './site-header'
import {Hero} from './hero'
import {ResumeSection} from './resume-section'
import {ProjectsSection} from './projects-section'
import {SiteFooter} from './site-footer'

export function LandingPage() {
  return (
    <div className="landing-shell">
      <SiteHeader />
      <main>
        <Hero />
        <ResumeSection />
        <ProjectsSection />
      </main>
      <SiteFooter />
    </div>
  )
}
