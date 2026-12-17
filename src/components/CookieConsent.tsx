'use client'

import {
  OPEN_COOKIE_SETTINGS_EVENT,
  applyGtagConsent,
  readConsent,
  writeConsent,
} from '@/lib/consent'
import Link from 'next/link'
import {useEffect, useState} from 'react'

const GA_MEASUREMENT = 'G-SL2JT4PC9T'
const GA_TAG = 'GT-KFHT9GHL'
const CLARITY_ID = 'wmxjtxj1w5'

let analyticsLoaded = false

function loadClarity() {
  if (document.getElementById('sk-clarity')) return

  const w = window as Window & {
    clarity?: ((...args: unknown[]) => void) & {q?: unknown[]}
  }
  w.clarity =
    w.clarity ||
    function (...args: unknown[]) {
      ;(w.clarity!.q = w.clarity!.q || []).push(args)
    }

  const script = document.createElement('script')
  script.id = 'sk-clarity'
  script.async = true
  script.src = `https://www.clarity.ms/tag/${CLARITY_ID}`
  const first = document.getElementsByTagName('script')[0]
  first?.parentNode?.insertBefore(script, first)
}

function loadAnalytics() {
  if (analyticsLoaded || document.getElementById('sk-ga-src')) {
    analyticsLoaded = true
    return
  }
  analyticsLoaded = true

  const ga = document.createElement('script')
  ga.id = 'sk-ga-src'
  ga.async = true
  ga.src = `https://www.googletagmanager.com/gtag/js?id=${GA_TAG}`
  document.head.appendChild(ga)

  window.dataLayer = window.dataLayer || []
  if (typeof window.gtag !== 'function') {
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer?.push(arguments)
    }
  }
  window.gtag('js', new Date())
  window.gtag('config', GA_TAG)
  window.gtag('config', GA_MEASUREMENT)
  loadClarity()
}

/**
 * Free first-party cookie strip + Consent Mode v2 bridge.
 * Compact bottom bar so store CTAs and the sticky download bar stay reachable.
 * Preference is stored in a cookie + localStorage — no third-party CMP.
 */
export function CookieConsent() {
  const [ready, setReady] = useState(false)
  const [open, setOpen] = useState(false)
  const [draftAnalytics, setDraftAnalytics] = useState(true)

  useEffect(() => {
    const existing = readConsent()
    // Defer state updates so hydration from storage isn't flagged as cascading render.
    queueMicrotask(() => {
      if (existing) {
        setDraftAnalytics(existing.analytics)
        setOpen(false)
      } else {
        setDraftAnalytics(true)
        setOpen(true)
      }
      setReady(true)
    })

    if (existing) {
      applyGtagConsent(existing.analytics)
      if (existing.analytics) loadAnalytics()
    }

    const onOpen = () => {
      const current = readConsent()
      setDraftAnalytics(current?.analytics ?? true)
      setOpen(true)
    }
    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, onOpen)
    return () => window.removeEventListener(OPEN_COOKIE_SETTINGS_EVENT, onOpen)
  }, [])

  function save(nextAnalytics: boolean) {
    try {
      writeConsent(nextAnalytics)
      applyGtagConsent(nextAnalytics)
      if (nextAnalytics) loadAnalytics()
      setDraftAnalytics(nextAnalytics)
      setOpen(false)
    } catch (err) {
      console.error('Failed to save cookie preference', err)
    }
  }

  if (!ready || !open) return null

  return (
    <div
      aria-describedby="sk-cookie-desc"
      aria-labelledby="sk-cookie-title"
      className="fixed inset-x-0 bottom-0 z-[100] border-t border-white/15 bg-[rgba(2,14,9,0.94)] px-3 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-8px_32px_rgba(0,0,0,0.35)] backdrop-blur-md sm:px-4"
      role="dialog"
    >
      <div className="mx-auto flex max-w-5xl flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
        <div className="min-w-0 flex-1">
          <h2 className="m-0 text-sm font-semibold text-ivory" id="sk-cookie-title">
            Cookies
          </h2>
          <p className="m-0 mt-0.5 text-xs leading-snug text-ivory/65 sm:text-[0.8125rem]" id="sk-cookie-desc">
            Necessary cookies keep the site running. Analytics (GA4 + Clarity) are optional.{' '}
            <Link className="text-gold underline-offset-2 hover:underline" href="/cookie-policy/">
              Cookie Policy
            </Link>
          </p>
        </div>

        <label className="inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-2 self-start sm:self-center">
          <span className="grid size-11 shrink-0 place-items-center">
            <input
              checked={draftAnalytics}
              className="size-5 accent-[var(--color-gold)]"
              type="checkbox"
              onChange={(e) => setDraftAnalytics(e.target.checked)}
            />
          </span>
          <span className="pr-1 text-sm text-ivory/85">Analytics</span>
        </label>

        <div className="flex flex-wrap gap-2 sm:shrink-0">
          <button className="sk-btn sk-btn--gold min-h-11 px-4 text-sm" type="button" onClick={() => save(true)}>
            Accept
          </button>
          <button
            className="sk-btn sk-btn--outline min-h-11 px-4 text-sm"
            type="button"
            onClick={() => save(draftAnalytics)}
          >
            Save
          </button>
          <button className="sk-btn sk-btn--glass min-h-11 px-4 text-sm" type="button" onClick={() => save(false)}>
            Reject
          </button>
        </div>
      </div>
    </div>
  )
}

export function CookieSettingsLink({className = ''}: {className?: string}) {
  return (
    <button
      className={`inline-flex min-h-11 items-center bg-transparent border-0 p-0 cursor-pointer text-inherit font-inherit ${className}`}
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS_EVENT))}
    >
      Cookie settings
    </button>
  )
}
