import {getTranslations} from 'next-intl/server'
import {makeTr} from '@/i18n/tr'
import {alternatesFor} from '@/i18n/seo'
import enMessages from '../../../messages/en.json'
import {ContractMeldCards, HeroCardFan} from '@/components/HeroCards'
import {JsonLd} from '@/components/JsonLd'
import {PhoneFrame} from '@/components/PhoneFrame'
import {SiteFooter} from '@/components/SiteFooter'
import {SiteHeader} from '@/components/SiteHeader'
import {StoreBadges} from '@/components/StoreBadges'
import {appStoreUrl} from '@/lib/app-store'
import {DIFFERENTIATION_FAQS} from '@/lib/jamaican-kalooki'
import {formatDate, getArticles} from '@/lib/content'
import {faqPageJsonLd, graphJsonLd, mobileApplicationJsonLd, organizationJsonLd} from '@/lib/json-ld'
import Image from 'next/image'
import {Link} from '@/i18n/navigation'
import type {Metadata} from 'next'

const metadataFor = (t: (key: string) => string): Metadata => ({
  title: t('s59918c42'),
  description:
    t('s35a737a8'),
  keywords: [
    'Kalooki',
    'Kalooki app',
    t('s8471d5e0'),
    t('s7fcafbd9'),
    'play Kalooki online',
    t('sc9905f8f'),
    'multiplayer card game',
    'rummy app',
  ],
  openGraph: {
    title: t('s0e621acb'),
    description:
      t('s9d271c38'),
    url: '/',
    type: 'website',
    images: [
      {
        url: '/marketing/sk18-table.jpg',
        width: 1920,
        height: 883,
        alt: t('s6e796c3c'),
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: t('s7f772b7e'),
    description:
      t('s5d2a06f8'),
    images: ['/marketing/sk18-table.jpg'],
  },
})

const metadata = metadataFor((key) => enMessages[key as keyof typeof enMessages] as string)

export async function generateMetadata({params}: {params: Promise<{locale: string}>}): Promise<Metadata> {
  const {locale} = await params
  const t = await getTranslations({locale})
  const L = makeTr(t)
  return {...metadataFor(t), alternates: alternatesFor(locale, '/')}
}

const jsonLd = graphJsonLd([
  organizationJsonLd(),
  {
    '@type': 'WebSite',
    '@id': 'https://superkalooki.com/#website',
    name: 'Super Kalooki',
    url: 'https://superkalooki.com/',
    description:
      'Official site for Super Kalooki — Jamaican Kalooki and Contract Rummy for iOS and Android.',
    publisher: {'@id': 'https://superkalooki.com/#organization'},
  },
  mobileApplicationJsonLd(),
  faqPageJsonLd([
    ...DIFFERENTIATION_FAQS,
    {
      question: 'Is Super Kalooki free?',
      answer:
        'Yes. Super Kalooki is free on the App Store and for Android from this site. It is for entertainment only — no real money, no gambling, and no prizes.',
    },
  ]),
])

export default async function HomePage() {
  const t = await getTranslations()
  const L = makeTr(t)
  const articles = L(await getArticles())
  const latest = articles.slice(0, 3)

  return (
    <div className="min-h-screen bg-felt text-ivory">
      <JsonLd data={L(jsonLd)} />
      <SiteHeader />
      <main id="main-content">
        {/* Hero: brand + copy + real card fan (product vernacular) */}
        <section
          aria-labelledby="hero-heading"
          className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-felt-deep pt-[calc(var(--sk-header-offset)+2rem)] pb-14 sm:pb-16 lg:pb-20"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,_rgba(228,188,59,0.14),_transparent_50%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                'radial-gradient(circle at 1px 1px, rgba(250,247,240,0.55) 1px, transparent 0)',
              backgroundSize: '28px 28px',
            }}
          />
          <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 w-full grid lg:grid-cols-2 gap-10 lg:gap-8 items-center">
            <div className="sk-hero-copy max-w-xl">
              <div className="flex items-center gap-3.5 mb-4">
                <Image
                  alt=""
                  className="size-12 sm:size-14 rounded-[12px] shadow-xl ring-1 ring-white/25"
                  height={56}
                  priority
                  src="/app-icon.png"
                  width={56}
                />
                <p className="font-display text-[clamp(1.85rem,4vw,2.75rem)] text-ivory m-0 tracking-tight text-pretty">
                  {t('s2965153e')}
                </p>
              </div>
              <h1
                className="font-display text-[clamp(1.55rem,3.5vw,2.5rem)] font-normal leading-[1.15] text-ivory/95 mb-4 max-w-[24ch] text-pretty"
                id="hero-heading"
              >
                {t('sef5d2519')}
              </h1>
              <p className="text-base sm:text-lg text-ivory/70 mb-8 leading-relaxed max-w-[42ch]">
                {t('sa1873bdc')}
              </p>
              <StoreBadges campaign="website_hero" />
              <p className="text-[0.8rem] text-white/40 tracking-[0.02em] mt-4">
                {t('sfdd3e754')}
              </p>
            </div>
            <HeroCardFan className="sk-hero-media lg:justify-self-end" />
          </div>
        </section>

        <section
          aria-labelledby="what-heading"
          className="border-t border-white/6 bg-felt-mid px-5 py-16 md:px-8 md:py-20 lg:px-12 lg:py-24"
        >
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div>
              <p className="text-[0.75rem] font-medium tracking-[0.18em] uppercase text-gold/80 mb-3">
                {t('sb174b56d')}
              </p>
              <h2
                className="font-display text-[clamp(1.75rem,4vw,2.5rem)] font-normal leading-[1.15] text-ivory mb-5 text-pretty"
                id="what-heading"
              >
                {t('sb88f08e0')}
              </h2>
              <p className="text-ivory/65 leading-relaxed mb-4">
                Jamaican Kalooki (also spelled Kaluki) is <strong className="text-ivory/90 font-medium">{t('s7fcafbd9')}</strong>{' '}
                with Jamaican rules: nine deals, each with a contract of{' '}
                <strong className="text-ivory/90 font-medium">sets</strong> and{' '}
                <strong className="text-ivory/90 font-medium">runs</strong>. Meet the contract, go out, keep your score
                low. After nine deals, lowest total wins — not a race to 40 or 51.
              </p>
              <p className="text-ivory/65 leading-relaxed mb-6">
                Super Kalooki is that table on iOS and Android — calls, private live games, and solo practice against bots. Start with{' '}
                <Link
                  className="text-gold hover:text-gold-lt underline-offset-2 hover:underline"
                  href="/jamaican-kalooki/"
                >
                  {t('sb174b56d')}
                </Link>{' '}
                or the{' '}
                <Link className="text-gold hover:text-gold-lt underline-offset-2 hover:underline" href="/rules/">
                  full rules
                </Link>
                .
              </p>
              <div className="flex flex-wrap gap-x-5 gap-y-2">
                <Link
                  className="inline-flex items-center min-h-11 text-sm font-semibold text-gold hover:text-gold-lt transition-colors"
                  href="/play/"
                >
                  {t('s89b768e7')}
                </Link>
                <a
                  className="inline-flex items-center min-h-11 text-sm font-semibold text-gold hover:text-gold-lt transition-colors"
                  data-cta="app-store"
                  data-cta-campaign="website_cta"
                  href={appStoreUrl('website_cta')}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  {t('s4ccf753d')}
                </a>
              </div>
            </div>
            <div className="rounded-[1.15rem] border border-white/12 bg-felt-deep/80 p-6 sm:p-8 ring-1 ring-black/30">
              <p className="text-[0.75rem] font-medium tracking-[0.18em] uppercase text-gold/80 mb-5">
                {t('sfe26e1d1')}
              </p>
              <ContractMeldCards />
            </div>
          </div>
        </section>

        <section
          aria-labelledby="play-heading"
          className="border-t border-white/6 bg-felt py-16 md:py-20 lg:py-24"
        >
          <div className="max-w-7xl mx-auto px-5 md:px-8 lg:px-12">
            <p className="text-[0.75rem] font-medium tracking-[0.18em] uppercase text-gold/80 mb-3">
              {t('sf646ec00')}
            </p>
            <h2
              className="font-display text-[clamp(1.75rem,4vw,2.5rem)] font-normal leading-[1.15] text-ivory mb-12 max-w-[28ch] text-pretty"
              id="play-heading"
            >
              {t('s77715cf5')}
            </h2>

            <div className="space-y-14 lg:space-y-20">
              <FeatureRow
                alt={t('s5969f042')}
                body="Draw from the stock or take the discard, then lay sets and runs to meet that deal’s contract. Call when you can — then discard to stay lean."
                href="/rules/"
                image="/marketing/sk18-contract.jpg"
                linkLabel="See contracts & scoring"
                title={t('s5dfc0e6a')}
              />
              <FeatureRow
                alt={t('s72f1ab32')}
                body="Track every round on a live scoreboard. Nine deals, changing contracts (333 through the full run), lowest cumulative score wins the match."
                href="/rules/"
                image="/marketing/sk18-scorecard.jpg"
                linkLabel="How scoring works"
                reverse
                title={t('sf3ddd2d9')}
              />
              <FeatureRow
                alt={t('sd2b2a11a')}
                body="Practice solo against Beginner, Intermediate, or Expert bots, or host a private live online table for 4–6 players. Same Kalooki rules either way."
                href="/faq/"
                image="/marketing/sk18-lobby.jpg"
                linkLabel="Modes & player counts"
                title={t('sc5d2ca91')}
              />
            </div>
          </div>
        </section>

        <section
          aria-labelledby="safe-heading"
          className="border-t border-white/6 bg-felt-deep px-5 py-14 md:px-8 lg:px-12"
        >
          <div className="max-w-3xl mx-auto text-center">
            <h2
              className="font-display text-[clamp(1.5rem,3vw,2rem)] text-ivory mb-3"
              id="safe-heading"
            >
              {t('s9d923292')}
            </h2>
            <p className="text-ivory/55 leading-relaxed">
              Super Kalooki involves no real-money wagering, no cash prizes, and no gambling. Optional public
              leaderboard wins are opt-in display names only. See our{' '}
              <Link className="text-gold hover:text-gold-lt" href="/privacy-policy/">
                {t('s9db108ba')}
              </Link>{' '}
              and{' '}
              <Link className="text-gold hover:text-gold-lt" href="/terms-and-conditions/">
                {t('sa55a275a')}
              </Link>
              .
            </p>
          </div>
        </section>

        <section
          aria-labelledby="blog-heading"
          className="border-t border-white/6 bg-felt-mid py-16 md:py-20 lg:py-24"
        >
          <div className="max-w-7xl mx-auto px-5 md:px-8 lg:px-12">
            <div className="flex items-end justify-between flex-wrap gap-3 mb-10">
              <div>
                <p className="text-[0.75rem] font-medium tracking-[0.18em] uppercase text-gold/80 mb-3">
                  {t('sabc46c22')}
                </p>
                <h2
                  className="font-display text-[clamp(1.75rem,4vw,2.5rem)] font-normal leading-[1.15] text-ivory max-w-[35ch] text-pretty m-0"
                  id="blog-heading"
                >
                  Strategies, etiquette &amp; how to play
                </h2>
              </div>
              <Link
                className="text-[0.875rem] font-semibold text-gold no-underline whitespace-nowrap shrink-0 hover:text-gold-lt transition-colors duration-150 min-h-11 inline-flex items-center"
                href="/blog/"
              >
                {t('s96fecf06')}
              </Link>
            </div>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {latest.map((article) => (
                <Link
                  key={article.slug}
                  className="sk-article group"
                  href={`/blog/${article.slug}/`}
                >
                  <p className="text-[0.75rem] font-medium tracking-widest uppercase text-gold/70 m-0 mb-2">
                    {formatDate(article.publishedAt)}
                  </p>
                  <h3 className="text-[1.05rem] font-semibold text-ivory leading-snug text-pretty m-0 mb-2 group-hover:text-gold-lt transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-[0.875rem] text-ivory/50 leading-relaxed m-0">{article.excerpt}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section
          aria-labelledby="cta-heading"
          className="border-t border-white/6 bg-felt px-5 py-20 text-center md:py-24"
        >
          <div className="max-w-3xl mx-auto mb-10">
            <PhoneFrame
              alt={t('sc6fb7fc2')}
              src="/marketing/sk18-table.jpg"
            />
          </div>
          <h2
            className="font-display text-[clamp(1.75rem,4vw,2.625rem)] font-normal text-ivory m-0 mb-4"
            id="cta-heading"
          >
            {t('s8e9b692e')}
          </h2>
          <p className="text-ivory/65 mb-8 max-w-xl mx-auto leading-relaxed">
            {t('s624875ea')}
          </p>
          <StoreBadges centered campaign="website_cta" />
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}

function FeatureRow({
  title,
  body,
  image,
  alt,
  href,
  linkLabel,
  reverse = false,
}: {
  title: string
  body: string
  image: string
  alt: string
  href: string
  linkLabel: string
  reverse?: boolean
}) {
  return (
    <div className="grid lg:grid-cols-2 gap-8 lg:gap-14 items-center">
      <div className={reverse ? 'lg:order-2' : undefined}>
        <PhoneFrame alt={alt} src={image} />
      </div>
      <div className={reverse ? 'lg:order-1' : undefined}>
        <h3 className="font-display text-[clamp(1.35rem,2.5vw,1.85rem)] font-normal text-ivory mb-3 text-pretty">
          {title}
        </h3>
        <p className="text-ivory/60 leading-relaxed mb-5">{body}</p>
        <Link
          className="inline-flex items-center min-h-11 text-sm font-semibold text-gold hover:text-gold-lt transition-colors"
          href={href}
        >
          {linkLabel} →
        </Link>
      </div>
    </div>
  )
}
