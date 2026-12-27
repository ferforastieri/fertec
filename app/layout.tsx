import type {Metadata, Viewport} from 'next'
import {PreferencesProvider} from '@/app/components/ui/preferences-provider'
import {PwaRegistration} from '@/app/components/ui/pwa-registration'
import {ContentProvider} from '@/app/components/providers/content-provider'
import {getProjects, getSite} from '@/lib/content/store'
import {localizeSite} from '@/lib/content/localize'
import {requestLocale} from '@/lib/locale-server'
import {getMessages} from '@/lib/messages'
import {siteUrl} from './seo'
import './globals.css'

const socialImage = '/opengraph-image.png'
const themeScript = `(()=>{try{const s=localStorage.getItem('theme');const t=s==='light'||s==='dark'?s:matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.dataset.theme=t;document.documentElement.style.colorScheme=t}catch(e){}})()`

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const [rawSite, locale] = await Promise.all([getSite(), requestLocale()])
  const site = localizeSite(rawSite, locale)
  const messages = getMessages(locale)
  const socialTitle = `${site.identity.name} — ${site.identity.jobTitle}`
  const defaultTitle = `${site.identity.name} | ${site.identity.jobTitle}`
  return {
    metadataBase: siteUrl,
    title: {default: defaultTitle, template: `%s | ${site.identity.name}`},
    description: site.metadata.description || messages.Meta.description,
    applicationName: site.identity.brand,
    authors: [{name: site.identity.name, url: site.contacts.linkedin}],
    creator: site.identity.name,
    publisher: site.identity.name,
    category: 'technology',
    keywords: ['Fernando Forastieri', site.identity.jobTitle, 'Next.js', 'React', 'Node.js', 'Inteligência Artificial'],
    alternates: {canonical: '/'},
    manifest: '/manifest.webmanifest',
    icons: {icon: [{url: '/favicon.svg', type: 'image/svg+xml', sizes: 'any'}, {url: '/icon.png', type: 'image/png', sizes: '128x128'}], shortcut: '/favicon.svg', apple: '/pwa-icon.svg'},
    appleWebApp: {capable: true, title: site.identity.brand, statusBarStyle: 'black-translucent'},
    openGraph: {type: 'website', locale: messages.Meta.ogLocale, url: '/', siteName: site.identity.brand, title: socialTitle, description: site.metadata.description || messages.Meta.description, images: [{url: socialImage, width: 1200, height: 630, alt: `${site.identity.name}, ${site.identity.jobTitle}`}]},
    twitter: {card: 'summary_large_image', title: socialTitle, description: site.metadata.description || messages.Meta.description, images: [socialImage]},
    robots: {index: true, follow: true, googleBot: {index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1}},
  }
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [{media: '(prefers-color-scheme: dark)', color: '#181714'}, {media: '(prefers-color-scheme: light)', color: '#e9e1d4'}],
}

export default async function Layout({children}: {children: React.ReactNode}) {
  const [rawSite, projects, locale] = await Promise.all([getSite(), getProjects(), requestLocale()])
  const site = localizeSite(rawSite, locale)
  const messages = getMessages(locale)
  const defaultTitle = `${site.identity.name} | ${site.identity.jobTitle}`
  const person = {
    '@type': 'Person',
    '@id': new URL('/#person', siteUrl).href,
    name: site.identity.name,
    url: siteUrl.href,
    image: new URL('/assets/fernando.png', siteUrl).href,
    jobTitle: site.identity.jobTitle,
    address: {'@type': 'PostalAddress', addressLocality: 'Sorocaba', addressRegion: 'SP', addressCountry: 'BR'},
    sameAs: [site.contacts.linkedin, site.contacts.github, site.contacts.x],
    email: `mailto:${site.contacts.email}`,
    knowsAbout: ['Next.js', 'React', 'TypeScript', 'Node.js', 'Inteligência Artificial', 'Design Systems', 'Infraestrutura de software'],
  }
  const website = {'@type': 'WebSite', '@id': new URL('/#website', siteUrl).href, name: site.identity.brand, alternateName: `Portfólio de ${site.identity.name}`, url: siteUrl.href, description: site.metadata.description || messages.Meta.description, inLanguage: locale, publisher: {'@id': person['@id']}}
  const profilePage = {'@type': 'ProfilePage', '@id': new URL('/#webpage', siteUrl).href, url: siteUrl.href, name: defaultTitle, description: site.metadata.description || messages.Meta.description, inLanguage: locale, isPartOf: {'@id': website['@id']}, mainEntity: {'@id': person['@id']}}
  const navigation = {
    '@type': 'ItemList',
    '@id': new URL('/#navigation', siteUrl).href,
    name: messages.Nav.main,
    itemListElement: [
      [messages.Nav.home, '/#inicio'],
      [messages.Nav.resume, '/#curriculo'],
      [messages.Nav.projects, '/#projetos'],
      [messages.Nav.contact, '/#contato'],
    ].map(([name, path], index) => ({'@type': 'ListItem', position: index + 1, name, url: new URL(path, siteUrl).href})),
  }
  const structuredData = {'@context': 'https://schema.org', '@graph': [person, website, profilePage, navigation]}

  return (
    <html lang={locale} data-theme="dark" className="min-h-full min-w-80 bg-ink scroll-smooth font-sans" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{__html: themeScript}} />
      </head>
      <body className="min-h-full bg-ink font-sans" suppressHydrationWarning>
        <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(structuredData).replace(/</g, '\\u003c')}} />
        <PreferencesProvider initialLocale={locale}>
          <ContentProvider site={site} projects={projects}>
            <PwaRegistration />
            {children}
          </ContentProvider>
        </PreferencesProvider>
      </body>
    </html>
  )
}
