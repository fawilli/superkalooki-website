'use client'

import {useEffect, useId, useRef, useState} from 'react'
import {useLocale, useTranslations} from 'next-intl'
import {Link, usePathname} from '@/i18n/navigation'
import {LOCALE_NAMES, HTML_LANG, locales, type Locale} from '@/i18n/routing'

function GlobeIcon() {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
    </svg>
  )
}

function CheckIcon() {
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round">
      <path d="m5 12 5 5L20 7" />
    </svg>
  )
}

/**
 * Language selector. No flags (a flag is a country, not a language): globe + 2-letter code in the header,
 * native language names in the menu. Real links per locale so every language page stays crawlable.
 * `list` renders the same links inline for the footer.
 */
export function LanguageSwitcher({className = '', variant = 'menu'}: {className?: string; variant?: 'menu' | 'list'}) {
  const locale = useLocale() as Locale
  const pathname = usePathname()
  const t = useTranslations('ui')
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const menuId = useId()

  useEffect(() => {
    if (!open) return
    const onDown = (e: MouseEvent) => {
      if (root.current && !root.current.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        button.current?.focus()
      }
    }
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  if (locales.length < 2) return null

  if (variant === 'list') {
    return (
      <nav aria-label={t('language')} className={className}>
        <ul className="flex flex-wrap gap-x-5 gap-y-1">
          {locales.map((l) => (
            <li key={l}>
              <Link
                href={pathname}
                locale={l}
                hrefLang={HTML_LANG[l]}
                lang={HTML_LANG[l]}
                aria-current={l === locale ? 'true' : undefined}
                className={`inline-flex min-h-11 items-center text-sm no-underline hover:text-gold ${l === locale ? 'text-gold' : 'text-ivory-dark'}`}
              >
                {LOCALE_NAMES[l]}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    )
  }

  return (
    <div ref={root} className={`relative ${className}`}>
      <button
        ref={button}
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={`${t('language')}: ${LOCALE_NAMES[locale]}`}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex min-h-11 items-center gap-1.5 rounded-control border border-white/20 bg-transparent px-3 text-sm font-medium tracking-wide text-ivory hover:border-gold/60 hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
      >
        <GlobeIcon />
        <span aria-hidden="true">{locale.toUpperCase()}</span>
      </button>
      {open ? (
        <ul
          id={menuId}
          className="sk-glass-strong absolute right-0 top-full z-[60] mt-2 min-w-[13rem] list-none rounded-control p-1 shadow-lg"
        >
          {locales.map((l) => (
            <li key={l}>
              <Link
                href={pathname}
                locale={l}
                hrefLang={HTML_LANG[l]}
                lang={HTML_LANG[l]}
                aria-current={l === locale ? 'true' : undefined}
                onClick={() => setOpen(false)}
                className={`flex min-h-11 items-center justify-between gap-4 rounded-control px-3 text-sm no-underline hover:bg-white/10 ${l === locale ? 'text-gold' : 'text-ivory-dark'}`}
              >
                <span>{LOCALE_NAMES[l]}</span>
                {l === locale ? <CheckIcon /> : null}
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}
