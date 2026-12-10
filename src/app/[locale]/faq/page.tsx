import {getTranslations} from 'next-intl/server'
import {makeTr} from '@/i18n/tr'
import {alternatesFor} from '@/i18n/seo'
import enMessages from '@/../messages/en.json'
import {JsonLd} from '@/components/JsonLd'
import {SiteFooter} from '@/components/SiteFooter'
import {SiteHeader} from '@/components/SiteHeader'
import {getFaqItems} from '@/lib/content'
import {graphJsonLd, faqPageJsonLd, organizationJsonLd, webPageJsonLd} from '@/lib/json-ld'
import type {Metadata} from 'next'
import {Link} from '@/i18n/navigation'

const metadataFor = (t: (key: string) => string): Metadata => ({
  title: t('s1d062910'),
  description:
    t('sa838ff2b'),
})

const metadata = metadataFor((key) => enMessages[key as keyof typeof enMessages] as string)

export async function generateMetadata({params}: {params: Promise<{locale: string}>}): Promise<Metadata> {
  const {locale} = await params
  const t = await getTranslations({locale})
  const L = makeTr(t)
  return {...metadataFor(t), alternates: alternatesFor(locale, '/faq/')}
}

export default async function FaqPage() {
  const t = await getTranslations()
  const L = makeTr(t)
  const items = L(await getFaqItems())
  const jsonLd = graphJsonLd([
    organizationJsonLd(),
    webPageJsonLd({
      name: t('s1e630606'),
      description: metadata.description as string,
      path: '/faq/',
    }),
    faqPageJsonLd(items.map((item) => ({question: item.question, answer: item.answer}))),
  ])

  return (
    <div className="min-h-screen bg-ivory">
      <JsonLd data={L(jsonLd)} />
      <SiteHeader />
      <main
        className="sk-below-header mx-auto max-w-[860px] px-[1.125rem] pb-12 sm:px-6 lg:px-8"
        id="main-content"
      >
        <header className="border-b border-black/[0.08] pb-7 mb-8">
          <span className="text-[0.75rem] font-medium tracking-[0.18em] uppercase text-gold-deep mb-2 block">
            {t('s869a36ef')}
          </span>
          <h1 className="font-display text-[clamp(1.75rem,4vw,2.625rem)] font-normal text-text-dark m-0">
            {t('sd790b402')}
          </h1>
          <p className="text-text-mid mt-4 mb-0 leading-relaxed">
            Short answers about Jamaican Kalooki (Contract Rummy) and Super Kalooki. For the full ruleset see{' '}
            <Link className="text-green-link font-semibold hover:text-gold-deep underline-offset-2 hover:underline" href="/rules/">
              {t('s7767cd96')}
            </Link>{' '}
            or{' '}
            <Link className="text-green-link font-semibold hover:text-gold-deep underline-offset-2 hover:underline" href="/jamaican-kalooki/">
              {t('sb174b56d')}
            </Link>
            .
          </p>
        </header>
        <div className="flex flex-col">
          {items.map((item) => (
            <div
              key={item.question}
              className="border-b border-black/[0.07] py-4"
              role="group"
            >
              <p className="text-base font-semibold text-text-dark mb-1.5 before:content-['Q\00a0\00a0'] before:text-gold-deep before:font-bold m-0">
                {item.question}
              </p>
              <p className="text-[0.9375rem] leading-7 text-text-mid before:content-['A\00a0\00a0'] before:text-green-link before:font-semibold m-0">
                {item.answer}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-7 p-[1.125rem_1.25rem] bg-black/[0.03] border border-black/[0.07] rounded-[3px] text-center">
          <p className="text-[0.9375rem] text-text-muted mb-1">{t('sc0780dac')}</p>
          <a
            className="font-semibold text-green-link hover:text-gold-deep underline-offset-2 hover:underline min-h-11 inline-flex items-center"
            href="mailto:superkalookigame@gmail.com"
          >
            superkalookigame@gmail.com
          </a>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
