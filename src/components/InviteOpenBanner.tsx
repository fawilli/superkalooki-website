'use client'

import {useTranslations} from 'next-intl'
import {OpenInAppButton} from '@/components/OpenInAppButton'
import {useClientPlatform} from '@/hooks/useClientPlatform'

type Props = {
  join?: string
  seats?: string
}

/**
 * In-flow nudge when someone lands on /play?join=… but stays in the browser
 * (OS Universal / App Links already try to hand off; this is the soft fallback).
 * Preserves join/seats on the open URL — does not rewrite or strip invite params.
 */
export function InviteOpenBanner({join, seats}: Props) {
  const t = useTranslations()
  const platform = useClientPlatform()

  if (!join) return null
  if (platform === null || platform === 'other') return null

  return (
    <section
      aria-label={t('s89947f85')}
      className="border-b border-gold/25 bg-felt-deep px-5 py-5 sm:px-8 lg:px-12"
    >
      <div className="mx-auto flex max-w-3xl flex-col items-stretch gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <p className="m-0 text-[0.75rem] font-medium uppercase tracking-[0.16em] text-gold/80">
            {t('sccaadd20')}
          </p>
          <p className="m-0 mt-1 font-display text-lg text-ivory">{t('sbab79e12')}</p>
          <p className="m-0 mt-1 text-sm leading-relaxed text-ivory/55">
            {t('saed45468')}
          </p>
        </div>
        <OpenInAppButton
          className="sk-btn sk-btn--gold sk-btn--lg shrink-0"
          emphasize
          query={{join, seats}}
        >
          {t('s2929606b')}
        </OpenInAppButton>
      </div>
    </section>
  )
}
