import {routing} from './routing'

const SITE = (process.env.NEXT_PUBLIC_SITE_URL || 'https://superkalooki.com').replace(/\/$/, '')

export function localeUrl(locale: string, path = '/') {
  const prefix = locale === routing.defaultLocale ? '' : `/${locale}`
  return `${SITE}${prefix}${path}`
}

/** canonical + hreflang alternates (incl. x-default) for a path like '/rules/'. */
export function alternatesFor(locale: string, path = '/') {
  return {
    canonical: localeUrl(locale, path),
    languages: {
      ...Object.fromEntries(routing.locales.map((l) => [l, localeUrl(l, path)])),
      'x-default': localeUrl(routing.defaultLocale, path),
    },
  }
}
