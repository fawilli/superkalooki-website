import {defineRouting} from 'next-intl/routing'

export const ALL_LOCALES = ['en', 'es', 'pt', 'fr'] as const
export type Locale = (typeof ALL_LOCALES)[number]

// Locales that are live. Production defaults to English only; preview/staging
// deploys set NEXT_PUBLIC_ENABLED_LOCALES=en,es,pt,fr to review translations.
const enabled = (process.env.NEXT_PUBLIC_ENABLED_LOCALES ?? 'en')
  .split(',')
  .map((s) => s.trim())
  .filter((s): s is Locale => (ALL_LOCALES as readonly string[]).includes(s))

export const locales: readonly Locale[] = enabled.includes('en') ? enabled : ['en', ...enabled]

export const routing = defineRouting({
  locales,
  defaultLocale: 'en',
  localePrefix: 'as-needed',
})

export const LOCALE_NAMES: Record<Locale, string> = {
  en: 'English',
  es: 'Español (Latinoamérica)',
  pt: 'Português (Brasil)',
  fr: 'Français',
}

export const OG_LOCALES: Record<Locale, string> = {en: 'en_US', es: 'es_LA', pt: 'pt_BR', fr: 'fr_FR'}

export const HTML_LANG: Record<Locale, string> = {en: 'en', es: 'es-419', pt: 'pt-BR', fr: 'fr'}
