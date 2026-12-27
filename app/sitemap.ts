import type {MetadataRoute} from 'next'
import {siteUrl} from './seo'

export const dynamic = 'force-dynamic'

export default function sitemap(): MetadataRoute.Sitemap {
  return [{
    url: new URL('/', siteUrl).href,
    changeFrequency: 'weekly',
    priority: 1,
  }]
}
