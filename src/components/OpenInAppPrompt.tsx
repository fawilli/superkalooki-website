'use client'

import {useTranslations} from 'next-intl'
import {OpenInAppButton} from '@/components/OpenInAppButton'
import {useClientPlatform} from '@/hooks/useClientPlatform'
import {useRelatedAppInstalled} from '@/hooks/useRelatedAppInstalled'
import {useSyncExternalStore} from 'react'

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
  const t = useTranslations()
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

  return (
    <div
      className="fixed inset-x-0 top-0 z-[60] px-3 pt-[max(0.5rem,env(safe-area-inset-top))] lg:hidden"
      role="region"
      aria-label={t('s2929606b')}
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
          {t('scf9b7706')}
        </OpenInAppButton>
        <button
          aria-label={t('sa258f9f4')}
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
