import {getArticleSlugs} from '@/lib/content'
import {routing} from '@/i18n/routing'
import {localeUrl} from '@/i18n/seo'
import type {MetadataRoute} from 'next'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const slugs = await getArticleSlugs()
  const staticRoutes = [
    '',
    '/about/',
    '/blog/',
    '/faq/',
    '/rules/',
    '/jamaican-kalooki/',
    '/jamaican-kalooki/vs-other-variants/',
    '/jamaican-kalooki/scoring/',
    '/jamaican-kalooki/tacking/',
    '/jamaican-kalooki/strategy/',
    '/play/',
    '/android/',
    '/contact/',
    '/privacy-policy/',
    '/terms-and-conditions/',
    '/cookie-policy/',
  ]

  const entry = (path: string) => ({
    url: localeUrl(routing.defaultLocale, path),
    lastModified: new Date(),
    alternates: {languages: Object.fromEntries(routing.locales.map((l) => [l, localeUrl(l, path)]))},
  })
  return [...staticRoutes.map(entry), ...slugs.map((slug) => entry(`/blog/${slug}/`))]
}
