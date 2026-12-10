'use client'

import {useTranslations} from 'next-intl'
import {AndroidMark} from '@/components/AndroidMark'
import {OpenInAppButton} from '@/components/OpenInAppButton'
import {ANDROID_DOWNLOAD_PUBLIC} from '@/lib/android'
import {appStoreUrl} from '@/lib/app-store'
import {useClientPlatform} from '@/hooks/useClientPlatform'
import {useRelatedAppInstalled} from '@/hooks/useRelatedAppInstalled'
import {Link} from '@/i18n/navigation'
import {useEffect, useState} from 'react'

/**
 * Mobile download bar. Hidden while the hero App Store control is on screen.
 * Platform pairing keeps two actions max: Open + primary acquire.
 * Android install-confirmed: Open is gold; acquire stays available as outline.
 */
export function StickyDownloadBar() {
  const t = useTranslations()
  const [visible, setVisible] = useState(false)
  const platform = useClientPlatform()
  const installState = useRelatedAppInstalled()
  const installed = installState === 'installed'

  useEffect(() => {
    const hero = document.querySelector('[data-cta-campaign="website_hero"]')
    if (!hero) {
      const id = requestAnimationFrame(() => setVisible(true))
      return () => cancelAnimationFrame(id)
    }
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting),
      {threshold: 0.2},
    )
    observer.observe(hero)
    return () => observer.disconnect()
  }, [])

  const showOpen = platform === 'ios' || platform === 'android'

  return (
    <div
      aria-hidden={!visible}
      className={`fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(12px,env(safe-area-inset-bottom))] transition-transform duration-200 ease-out lg:hidden ${
        visible ? 'translate-y-0' : 'pointer-events-none translate-y-full'
      }`}
    >
      <div className="sk-glass-strong flex gap-2 rounded-tile p-3">
        {showOpen ? (
          <OpenInAppButton
            className={
              installed
                ? 'sk-btn sk-btn--gold sk-btn--lg min-w-0 flex-1'
                : 'sk-btn sk-btn--outline sk-btn--lg min-w-0 flex-1'
            }
            emphasize={installed}
          >
            {t('scf9b7706')}
          </OpenInAppButton>
        ) : null}

        {platform === 'android' && ANDROID_DOWNLOAD_PUBLIC ? (
          <Link
            aria-label={t('s85c2bda4')}
            className={`sk-btn sk-btn--lg min-w-0 flex-1 ${
              installed ? 'sk-btn--outline' : 'sk-btn--gold'
            }`}
            href="/android/"
          >
            <AndroidMark className="size-5 shrink-0" />
            {t('s1928f95c')}
          </Link>
        ) : (
          <a
            aria-label={t('sb4769f22')}
            className={`sk-btn sk-btn--lg min-w-0 flex-1 ${
              installed ? 'sk-btn--outline' : 'sk-btn--gold'
            }`}
            data-cta="app-store"
            data-cta-campaign="website_sticky"
            href={appStoreUrl('website_sticky')}
            rel="noopener noreferrer"
            target="_blank"
          >
            <AppleMark />
            {t('sc3e07342')}
          </a>
        )}
      </div>
    </div>
  )
}

function AppleMark() {
  return (
    <svg aria-hidden="true" className="size-4 shrink-0" fill="currentColor" viewBox="0 0 24 24">
      <path d="M16.4 12.6c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.2-2.8.8-3.5.8s-1.8-.8-3-.8c-1.5 0-3 .9-3.8 2.3-1.6 2.8-.4 7 1.2 9.3.8 1.1 1.7 2.3 2.9 2.3 1.2 0 1.6-.7 3-.7s1.8.7 3 .7 2-.1 2.9-2.3c.7-1 1.2-2.1 1.5-3.2-3.9-1.5-3.8-5.5-3.8-5.1ZM14.7 6.2c.6-.8 1.1-1.9.9-3-1 .1-2.1.6-2.8 1.4-.6.7-1.2 1.8-1 2.9 1.1.1 2.2-.5 2.9-1.3Z" />
    </svg>
  )
}
