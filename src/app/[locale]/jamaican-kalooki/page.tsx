import {useTranslations} from 'next-intl'
import {makeTr} from '@/i18n/tr'
import {alternatesFor} from '@/i18n/seo'
import enMessages from '@/../messages/en.json'
import {getTranslations} from 'next-intl/server'
import {GuideLayout} from '@/components/GuideLayout'
import {
  AI_SUMMARY,
  CANONICAL_DEFINITION,
  DEFINED_TERMS,
  DIFFERENTIATION_FAQS,
  NOT_KALOOKI_40_51,
} from '@/lib/jamaican-kalooki'
import {
  faqPageJsonLd,
  graphJsonLd,
  organizationJsonLd,
  webPageJsonLd,
} from '@/lib/json-ld'
import type {Metadata} from 'next'
import {Link} from '@/i18n/navigation'

const metadataFor = (t: Parameters<typeof makeTr>[0]): Metadata => {
  const L = makeTr(t)
  return {
  title: t('s8935de55'),
  description:
    t('sd96394ab'),
  openGraph: {
    title: t('s9d1bb23e'),
    description: L(CANONICAL_DEFINITION),
    url: '/jamaican-kalooki/',
  },
}}

const metadata = metadataFor(Object.assign((key: string) => enMessages[key as keyof typeof enMessages] as string, {has: () => false}))

export async function generateMetadata({params}: {params: Promise<{locale: string}>}): Promise<Metadata> {
  const {locale} = await params
  const t = await getTranslations({locale})
  const L = makeTr(t)
  return {...metadataFor(t), alternates: alternatesFor(locale, '/jamaican-kalooki/')}
}

export default function JamaicanKalookiHubPage() {
  const t = useTranslations()
  const L = makeTr(t)
  const jsonLd = graphJsonLd([
    organizationJsonLd(),
    webPageJsonLd({
      name: t('s9d1bb23e'),
      description: metadata.description as string,
      path: '/jamaican-kalooki/',
    }),
    faqPageJsonLd(L(DIFFERENTIATION_FAQS)),
  ])

  return (
    <GuideLayout
      currentPath="/jamaican-kalooki/"
      eyebrow="Jamaican Kalooki"
      jsonLd={jsonLd}
      summary={L(AI_SUMMARY)}
      title={t('sb174b56d')}
    >
      <p>{L(CANONICAL_DEFINITION)}</p>
      <p>{L(NOT_KALOOKI_40_51)}</p>

      <h2>{t('sa41054ea')}</h2>
      <p>
        At a Jamaican Kalooki table you are not racing to hit 40 or 51. You work through nine deals. Each deal asks for
        a different <strong>contract</strong> — a mix of sets (threes) and runs (fours). Lay that contract, shed your
        cards, and keep the deadwood low. When the ninth deal ends, the lowest score wins.
      </p>
      <p>
        {t('sce7b95f7')}
      </p>
      <p>
        Ready for detail? Read the <Link href="/rules/">full rules</Link>,{' '}
        <Link href="/jamaican-kalooki/tacking/">call and tack</Link>, see{' '}
        <Link href="/jamaican-kalooki/vs-other-variants/">how it differs from other Kalooki</Link>, or{' '}
        <Link href="/play/">download Super Kalooki</Link>.
      </p>

      <h2>{t('sbe47b281')}</h2>
      <dl>
        {L(DEFINED_TERMS).map((item) => (
          <div key={item.term} className="mb-4">
            <dt className="font-semibold text-text-dark m-0">{item.term}</dt>
            <dd className="m-0 mt-1 text-text-mid">{item.definition}</dd>
          </div>
        ))}
      </dl>

      <h2>{t('sf07ac22a')}</h2>
      {L(DIFFERENTIATION_FAQS).map((faq) => (
        <div key={faq.question} className="mb-5">
          <h3 className="!text-base !font-semibold !border-0 !pb-0">{faq.question}</h3>
          <p>{faq.answer}</p>
        </div>
      ))}
    </GuideLayout>
  )
}
