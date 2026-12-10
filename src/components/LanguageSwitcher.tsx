'use client'

import {LOCALE_NAMES, locales, type Locale} from '@/i18n/routing'
import {usePathname, useRouter} from '@/i18n/navigation'
import {useLocale, useTranslations} from 'next-intl'

export function LanguageSwitcher({className = ''}: {className?: string}) {
  const locale = useLocale() as Locale
  const pathname = usePathname()
  const router = useRouter()
  const t = useTranslations('ui')

  if (locales.length < 2) return null

  return (
    <label className={className}>
      <span className="sr-only">{t('language')}</span>
      <select
        value={locale}
        onChange={(e) => router.replace(pathname, {locale: e.target.value as Locale})}
        className="min-h-11 rounded-control border border-white/15 bg-transparent px-2 text-sm text-ivory"
      >
        {locales.map((l) => (
          <option key={l} value={l} className="text-black">
            {LOCALE_NAMES[l]}
          </option>
        ))}
      </select>
    </label>
  )
}
