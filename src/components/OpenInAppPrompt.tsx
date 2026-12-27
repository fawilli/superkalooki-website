'use client'

import {OpenInAppButton} from '@/components/OpenInAppButton'
import {useClientPlatform} from '@/hooks/useClientPlatform'
import {useRelatedAppInstalled} from '@/hooks/useRelatedAppInstalled'
import {useEffect, useRef, useSyncExternalStore} from 'react'

const DISMISS_KEY = 'sk_open_in_app_dismissed'
const dismissListeners = new Set<() => void>()

function readDismissed() {
  try {
    return sessionStorage.getItem(DISMISS_KEY) === '1'
  } catch {
    return false
  }
}

function subscribeDismiss(onStoreChange: () => void) {
  dismissListeners.add(onStoreChange)
  return () => {
    dismissListeners.delete(onStoreChange)
  }
}

function getDismissedSnapshot() {
  return readDismissed()
}

function getServerDismissedSnapshot() {
  return true
}

function dismissOpenInAppPrompt() {
  try {
    sessionStorage.setItem(DISMISS_KEY, '1')
  } catch {
    /* ignore */
  }
  dismissListeners.forEach((listener) => listener())
}

/**
 * Top-of-viewport Open strip on mobile web (pairs with iOS Smart App Banner).
 * Android: only claims “installed” when getInstalledRelatedApps matches the package.
 * iOS: soft Open (no install API); Smart App Banner still owns the Safari chrome OPEN.
 */
export function OpenInAppPrompt({variant = 'installed'}: {variant?: 'installed'}) {
  const platform = useClientPlatform()
  const installState = useRelatedAppInstalled()
  const dismissed = useSyncExternalStore(
    subscribeDismiss,
    getDismissedSnapshot,
    getServerDismissedSnapshot,
  )
  const installed = installState === 'installed'
  const mobile = platform === 'ios' || platform === 'android'

  if (variant !== 'installed') return null
  if (!mobile || dismissed) return null
  // Android: wait for install signal so we do not flash a false “has app” strip.
  if (platform === 'android' && installState === 'checking') return null
  if (platform === 'android' && !installed && installState !== 'unknown') return null

  const title = installed ? 'Super Kalooki is installed' : 'Have Super Kalooki?'
  const body = installed
    ? 'Open the app for the full table — faster than the browser.'
    : 'Open the app if it is on this phone. Otherwise grab it below.'

  return <OpenInAppPromptBanner body={body} installed={installed} title={title} />
}

function OpenInAppPromptBanner({
  body,
  installed,
  title,
}: {
  body: string
  installed: boolean
  title: string
}) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = document.documentElement
    const node = ref.current
    const sync = () => {
      const height = node?.getBoundingClientRect().height ?? 0
      root.style.setProperty('--sk-open-in-app-height', `${Math.ceil(height)}px`)
    }

    root.dataset.skOpenBanner = installed ? 'installed' : 'soft'
    sync()
    const observer = node ? new ResizeObserver(sync) : null
    if (node && observer) observer.observe(node)
    window.addEventListener('resize', sync)

    return () => {
      observer?.disconnect()
      window.removeEventListener('resize', sync)
      delete root.dataset.skOpenBanner
      root.style.removeProperty('--sk-open-in-app-height')
    }
  }, [installed])

  return (
    <div
      ref={ref}
      className="fixed inset-x-0 top-[var(--sk-nav-height)] z-[45] px-3 pt-2 lg:hidden"
      role="region"
      aria-label="Open in Super Kalooki"
      data-sk-open-in-app={installed ? 'installed' : 'soft'}
    >
      <div className="sk-glass-strong mx-auto flex max-w-lg items-center gap-2 rounded-tile p-2 pl-3 shadow-[0_8px_24px_rgba(0,0,0,0.35)]">
        <div className="min-w-0 flex-1">
          <p className="m-0 text-[0.8125rem] font-semibold leading-tight text-ivory">{title}</p>
          <p className="m-0 mt-0.5 text-[0.7rem] leading-snug text-ivory/55">{body}</p>
        </div>
        <OpenInAppButton
          className="sk-btn sk-btn--gold min-h-11 min-w-[5.5rem] shrink-0 px-4"
          emphasize
        >
          Open
        </OpenInAppButton>
        <button
          aria-label="Dismiss open in app prompt"
          className="inline-grid size-11 shrink-0 place-items-center rounded-control border border-white/15 bg-transparent text-ivory/50"
          type="button"
          onClick={dismissOpenInAppPrompt}
        >
          <span aria-hidden="true" className="text-lg leading-none">
            ×
          </span>
        </button>
      </div>
    </div>
  )
}
