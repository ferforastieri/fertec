import type {Metadata} from 'next'
import {notFound} from 'next/navigation'
import {getPublishedArticle} from '@/lib/content/articles'
import {getSite} from '@/lib/content/store'
import {requestLocale} from '@/lib/locale-server'
import {getMessages} from '@/lib/messages'
import {siteUrl} from '@/app/seo'
import {ArticlePage} from './_components/article-page'

export const dynamic = 'force-dynamic'

type PageProps = {params: Promise<{slug: string}>}

export async function generateMetadata({params}: PageProps): Promise<Metadata> {
  const {slug} = await params
  const [article, locale, site] = await Promise.all([getPublishedArticle(slug), requestLocale(), getSite()])
  const messages = getMessages(locale)
  if (!article) notFound()
  const description = article.summary || messages.Meta.description
  const canonical = `/artigos/${article.slug}/`
  return {
    title: article.title,
    description,
    alternates: {canonical},
    robots: {index: false, follow: true},
    openGraph: {
      title: article.title,
      description,
      url: canonical,
      type: 'article',
      siteName: site.identity.brand,
      locale: messages.Meta.ogLocale,
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      images: article.coverImage
        ? [{url: article.coverImage, alt: article.title}]
        : [{url: '/opengraph-image.png', width: 1200, height: 630, alt: article.title}],
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description,
      images: [article.coverImage || '/opengraph-image.png'],
    },
  }
}

export default async function ArticleRoute({params}: PageProps) {
  const {slug} = await params
  const article = await getPublishedArticle(slug)
  if (!article) notFound()
  const canonical = new URL(`/artigos/${article.slug}/`, siteUrl).href
  const locale = await requestLocale()
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.summary,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    inLanguage: locale,
    mainEntityOfPage: canonical,
    url: canonical,
    image: article.coverImage ? new URL(article.coverImage, siteUrl).href : new URL('/opengraph-image.png', siteUrl).href,
    author: {'@type': 'Person', name: 'Fernando Forastieri', url: siteUrl.href},
  }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(jsonLd).replace(/</g, '\\u003c')}} />
      <ArticlePage article={article} />
    </>
  )
}
