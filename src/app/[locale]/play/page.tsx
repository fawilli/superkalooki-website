import {getTranslations} from 'next-intl/server'
import {makeTr} from '@/i18n/tr'
import {alternatesFor} from '@/i18n/seo'
import enMessages from '@/../messages/en.json'
import {PhoneFrame} from '@/components/PhoneFrame'
import {InviteOpenBanner} from '@/components/InviteOpenBanner'
import {SiteFooter} from '@/components/SiteFooter'
import {SiteHeader} from '@/components/SiteHeader'
import {StoreBadges} from '@/components/StoreBadges'
import {JsonLd} from '@/components/JsonLd'
import {AiSummary} from '@/components/AiSummary'
import {AI_SUMMARY, GUIDE_LINKS, PLAY_FAQS} from '@/lib/jamaican-kalooki'
import {
  faqPageJsonLd,
  graphJsonLd,
  mobileApplicationJsonLd,
  organizationJsonLd,
  webPageJsonLd,
} from '@/lib/json-ld'
import type {Metadata} from 'next'
import {Link} from '@/i18n/navigation'

const metadataFor = (t: (key: string) => string): Metadata => ({
  title: t('s97b44d23'),
  description:
    t('s605c7264'),
  openGraph: {
    title: t('s0cbf7823'),
    description:
      t('s79719823'),
    url: '/play/',
    images: [
      {
        url: '/marketing/sk18-lobby.jpg',
        width: 1920,
        height: 883,
        alt: t('s8491e3fb'),
      },
    ],
  },
})

const metadata = metadataFor((key) => enMessages[key as keyof typeof enMessages] as string)

export async function generateMetadata({params}: {params: Promise<{locale: string}>}): Promise<Metadata> {
  const {locale} = await params
  const t = await getTranslations({locale})
  const L = makeTr(t)
  return {...metadataFor(t), alternates: alternatesFor(locale, '/play/')}
}

type PlaySearchParams = Promise<{join?: string; seats?: string; resumeSolo?: string}>

export default async function PlayPage({searchParams}: {searchParams: PlaySearchParams}) {
  const t = await getTranslations()
  const L = makeTr(t)
  const params = await searchParams
  const join = typeof params.join === 'string' ? params.join : undefined
  const seats = typeof params.seats === 'string' ? params.seats : undefined

  const jsonLd = graphJsonLd([
    organizationJsonLd(),
    mobileApplicationJsonLd(),
    webPageJsonLd({
      name: t('s0cbf7823'),
      description: metadata.description as string,
      path: '/play/',
    }),
    faqPageJsonLd(L(PLAY_FAQS)),
  ])

  return (
    <div className="min-h-screen bg-felt text-ivory">
      <JsonLd data={L(jsonLd)} />
      <SiteHeader />
      <main id="main-content">
        <div className="pt-[var(--sk-header-offset)]">
          <InviteOpenBanner join={join} seats={seats} />
        </div>
        <section
          className={`border-b border-white/6 px-5 pb-16 sm:px-8 lg:px-12 ${
            join ? 'pt-10' : 'pt-8'
          }`}
        >
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-[0.75rem] font-medium tracking-[0.18em] uppercase text-gold/80 mb-3">
              {t('s53a5cdf0')}
            </p>
            <h1 className="font-display text-[clamp(1.85rem,4vw,2.75rem)] font-normal text-ivory m-0 mb-5 text-pretty">
              {t('s78914b1b')}
            </h1>
            <p className="text-ivory/65 leading-relaxed text-lg max-w-2xl mx-auto mb-8">
              {t('s71532d0c')}
            </p>
            <StoreBadges campaign="website_play" centered showAndroid={false} />
          </div>
        </section>

        <section className="px-5 py-14 sm:px-8 lg:px-12 max-w-3xl mx-auto">
          <AiSummary tone="dark">{L(AI_SUMMARY)}</AiSummary>

          <h2 className="font-display text-[clamp(1.4rem,3vw,1.85rem)] text-ivory mb-3">
            {t('sed5d4a1d')}
          </h2>
          <p className="text-ivory/60 leading-relaxed mb-10">
            Download Super Kalooki on the App Store, then play Solo vs AI or host a live private table for 4–6 friends.
            Same Jamaican Contract Rummy rules: nine deals, changing contracts, lowest score wins. Google’s AI features
            use the same{' '}
            <a
              className="text-gold font-semibold no-underline hover:text-gold-lt"
              href="https://developers.google.com/search/docs/appearance/ai-features"
              rel="noopener noreferrer"
            >
              people-first, crawlable, snippet-eligible
            </a>{' '}
            pages as Search — not a special llms.txt file.
          </p>

          <div className="grid sm:grid-cols-2 gap-10 items-center mb-14">
            <PhoneFrame
              alt={t('sbf0bab1e')}
              src="/marketing/sk18-lobby.jpg"
            />
            <div>
              <h2 className="font-display text-[clamp(1.4rem,3vw,1.85rem)] text-ivory mb-3">
                {t('sb2b37702')}
              </h2>
              <p className="text-ivory/60 leading-relaxed mb-4">
                Open the Super Kalooki App Store listing and tap Get. The app is free on iPhone and iPad. Entertainment
                only — no real money, gambling, or prizes. Practice{' '}
                <Link className="text-gold font-semibold no-underline hover:text-gold-lt" href="/jamaican-kalooki/tacking/">
                  call and tack
                </Link>{' '}
                in Solo, then host a live table.
              </p>
              <ul className="text-ivory/60 leading-relaxed space-y-2 list-disc pl-5 m-0">
                <li>Nine contract deals (333 → 4444)</li>
                <li>
                  Sets, runs, calling, and{' '}
                  <Link className="text-gold font-semibold no-underline hover:text-gold-lt" href="/jamaican-kalooki/tacking/">
                    tacking
                  </Link>
                </li>
                <li>{t('s9b8f9e68')}</li>
              </ul>
            </div>
          </div>

          <h2 className="font-display text-[clamp(1.4rem,3vw,1.85rem)] text-ivory mb-4">{t('sf07ac22a')}</h2>
          {L(PLAY_FAQS).map((faq) => (
            <div key={faq.question} className="mb-5">
              <h3 className="font-display text-base font-semibold text-ivory m-0 mb-2">{faq.question}</h3>
              <p className="text-ivory/60 leading-relaxed m-0">{faq.answer}</p>
            </div>
          ))}

          <nav aria-label={t('scf62a6ec')} className="border-t border-white/10 pt-10">
            <p className="text-[0.75rem] font-medium tracking-[0.16em] uppercase text-gold/80 mb-4 m-0">
              {t('s341e058b')}
            </p>
            <ul className="grid gap-2 sm:grid-cols-2 list-none m-0 p-0">
              {L(GUIDE_LINKS).filter((l) => l.href !== '/play/').map((link) => (
                <li key={link.href}>
                  <Link
                    className="inline-flex items-center min-h-11 text-sm font-semibold text-gold no-underline hover:text-gold-lt"
                    href={link.href}
                  >
                    {link.label} →
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </section>

        <section className="border-t border-white/6 bg-felt-deep py-16 px-5 text-center">
          <h2 className="font-display text-[clamp(1.5rem,3vw,2rem)] text-ivory m-0 mb-3">
            {t('s8e9b692e')}
          </h2>
          <p className="text-ivory/60 mb-8 max-w-lg mx-auto">
            {t('s109b6835')}
          </p>
          <StoreBadges campaign="website_play" centered showAndroid={false} />
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
