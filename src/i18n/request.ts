import {getRequestConfig} from 'next-intl/server'
import {hasLocale} from 'next-intl'
import {routing} from './routing'
import en from '../../messages/en.json'

export default getRequestConfig(async ({requestLocale}) => {
  const requested = await requestLocale
  const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale
  // Untranslated or not-yet-approved keys fall back to English per key.
  const localized = locale === 'en' ? {} : (await import(`../../messages/${locale}.json`)).default
  return {locale, messages: {...en, ...localized}}
})
