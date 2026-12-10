import {useTranslations} from 'next-intl'
type Props = {
  children: string
  /** Visual tone — ivory pages use light; felt pages use dark */
  tone?: 'light' | 'dark'
}

/** Short page summary — player-facing; also easy for AI to quote. */
export function AiSummary({children, tone = 'light'}: Props) {
  const t = useTranslations()
  const isDark = tone === 'dark'
  return (
    <aside
      aria-label={t('s12b71c3e')}
      className={`rounded-xl border px-4 py-4 sm:px-5 sm:py-5 mb-8 ${
        isDark
          ? 'border-white/12 bg-felt-deep/80 text-ivory/80'
          : 'border-black/[0.08] bg-black/[0.03] text-text-mid'
      }`}
    >
      <p
        className={`text-[0.7rem] font-medium tracking-[0.16em] uppercase m-0 mb-2 ${
          isDark ? 'text-gold/80' : 'text-gold'
        }`}
      >
        {t('s7b0a2234')}
      </p>
      <p className="text-[0.95rem] leading-relaxed m-0 text-pretty">{children}</p>
    </aside>
  )
}

