import {useTranslations} from 'next-intl'
import {makeTr} from '@/i18n/tr'
import {alternatesFor} from '@/i18n/seo'
import enMessages from '@/../messages/en.json'
import {getTranslations} from 'next-intl/server'
import {AiSummary} from '@/components/AiSummary'
import {JsonLd} from '@/components/JsonLd'
import {SiteFooter} from '@/components/SiteFooter'
import {SiteHeader} from '@/components/SiteHeader'
import {StoreBadges} from '@/components/StoreBadges'
import {
  AI_SUMMARY,
  DIFFERENTIATION_FAQS,
  GUIDE_LINKS,
  NOT_KALOOKI_40_51,
} from '@/lib/jamaican-kalooki'
import {
  faqPageJsonLd,
  graphJsonLd,
  howToJsonLd,
  organizationJsonLd,
  webPageJsonLd,
} from '@/lib/json-ld'
import type {Metadata} from 'next'
import {Link} from '@/i18n/navigation'
import {readFileSync} from 'node:fs'
import {join} from 'node:path'

const metadataFor = (t: (key: string) => string): Metadata => ({
  title: t('s4983e7b4'),
  description:
    t('s51a9e4b8'),
  openGraph: {
    title: t('s7767cd96'),
    description:
      t('s7dc194e7'),
    url: '/rules/',
  },
})

const metadata = metadataFor((key) => enMessages[key as keyof typeof enMessages] as string)

export async function generateMetadata({params}: {params: Promise<{locale: string}>}): Promise<Metadata> {
  const {locale} = await params
  const t = await getTranslations({locale})
  const L = makeTr(t)
  return {...metadataFor(t), alternates: alternatesFor(locale, '/rules/')}
}

const howToPlaySteps = [
  'Deal the hand for the current contract (nine deals from 333 through 4444).',
  'On your turn, draw from the stock or take the discard.',
  'Optionally lay threes (sets) and fours (runs) that fully meet that deal’s contract.',
  'Discard one non-joker card face-up.',
  'When a player goes out, others add deadwood values to their score; after nine deals, lowest total wins.',
]

export default function RulesPage() {
  const t = useTranslations()
  const L = makeTr(t)
  const html = L.html(readFileSync(join(process.cwd(), 'src/content/rules.html'), 'utf8'))
  const jsonLd = graphJsonLd([
    organizationJsonLd(),
    webPageJsonLd({
      name: t('s7767cd96'),
      description: metadata.description as string,
      path: '/rules/',
    }),
    howToJsonLd({
      name: t('sf5747d0f'),
      description: L(AI_SUMMARY),
      steps: L(howToPlaySteps),
    }),
    faqPageJsonLd(L(DIFFERENTIATION_FAQS)),
  ])

  return (
    <div className="min-h-screen bg-ivory">
      <JsonLd data={L(jsonLd)} />
      <SiteHeader />
      <main
        className="sk-below-header mx-auto max-w-[860px] px-[1.125rem] pb-12 sm:px-6 sm:pb-14 lg:px-8 lg:pb-18"
        id="main-content"
      >
        <header className="border-b border-black/[0.08] pb-7 mb-8">
          <span className="text-[0.75rem] font-medium tracking-[0.18em] uppercase text-gold-deep mb-2 block">
            {t('s685278f9')}
          </span>
          <h1 className="font-display text-[clamp(1.75rem,4vw,2.625rem)] font-normal leading-[1.15] text-text-dark text-pretty m-0">
            {t('s7767cd96')}
          </h1>
        </header>

        <AiSummary>{L(AI_SUMMARY)}</AiSummary>

        <aside className="rounded-xl border border-gold/35 bg-gold/10 px-4 py-4 mb-8">
          <p className="text-[0.7rem] font-medium tracking-[0.16em] uppercase text-gold-deep m-0 mb-2">
            Not Kalooki 40 or 51
          </p>
          <p className="text-[0.95rem] leading-relaxed text-text-mid m-0">{L(NOT_KALOOKI_40_51)}</p>
        </aside>

        <div
          className="prose prose-stone max-w-none"
          dangerouslySetInnerHTML={{__html: html}}
        />

        <nav aria-label={t('s90d6ba7b')} className="mt-12 pt-8 border-t border-black/[0.08]">
          <p className="text-[0.75rem] font-medium tracking-[0.16em] uppercase text-gold-deep mb-4 m-0">
            {t('s32399f46')}
          </p>
          <ul className="grid gap-2 sm:grid-cols-2 list-none m-0 p-0">
            {L(GUIDE_LINKS).filter((l) => l.href !== '/rules/').map((link) => (
              <li key={link.href}>
                <Link
                  className="inline-flex items-center min-h-11 text-sm font-semibold text-green-link no-underline hover:text-gold-deep underline-offset-2 hover:underline"
                  href={link.href}
                >
                  {link.label} →
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-10 rounded-tile bg-felt-mid px-5 py-8 text-center">
          <p className="font-display text-[1.5rem] text-ivory m-0 mb-2">{t('sa00d5eb7')}</p>
          <p className="text-ivory/60 text-sm m-0 mb-5">
            {t('s198554a4')}
          </p>
          <StoreBadges campaign="website_cta" centered />
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
