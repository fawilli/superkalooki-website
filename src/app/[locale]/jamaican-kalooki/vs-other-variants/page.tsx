import {useTranslations} from 'next-intl'
import {alternatesFor} from '@/i18n/seo'
import enMessages from '@/../messages/en.json'
import {getTranslations} from 'next-intl/server'
import {GuideLayout} from '@/components/GuideLayout'
import {
  AI_SUMMARY,
  COMPARISON_ROWS,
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

const metadataFor = (t: (key: string) => string): Metadata => ({
  title: t('sa036912e'),
  description:
    t('s5eb467c3'),
  openGraph: {
    title: t('s7a2d18e3'),
    description: NOT_KALOOKI_40_51,
    url: '/jamaican-kalooki/vs-other-variants/',
  },
})

const metadata = metadataFor((key) => enMessages[key as keyof typeof enMessages] as string)

export async function generateMetadata({params}: {params: Promise<{locale: string}>}): Promise<Metadata> {
  const {locale} = await params
  const t = await getTranslations({locale})
  return {...metadataFor(t), alternates: alternatesFor(locale, '/jamaican-kalooki/vs-other-variants/')}
}

export default function VsOtherVariantsPage() {
  const t = useTranslations()
  const jsonLd = graphJsonLd([
    organizationJsonLd(),
    webPageJsonLd({
      name: t('s7a2d18e3'),
      description: metadata.description as string,
      path: '/jamaican-kalooki/vs-other-variants/',
    }),
    faqPageJsonLd(DIFFERENTIATION_FAQS),
  ])

  return (
    <GuideLayout
      currentPath="/jamaican-kalooki/vs-other-variants/"
      eyebrow="Compare"
      jsonLd={jsonLd}
      summary={AI_SUMMARY}
      title={t('sa036912e')}
    >
      <p>
        “Kalooki” means different things to different tables. Super Kalooki plays <strong>{t('s8471d5e0')}</strong> —
        Contract Rummy with nine deals and Jamaican scoring — not Kalooki 40 or Kalooki 51.
      </p>

      <div className="overflow-x-auto my-8">
        <table>
          <thead>
            <tr>
              <th></th>
              <th>{t('s8471d5e0')}</th>
              <th>Kalooki 40 / 51</th>
              <th>{t('s7fcafbd9')}</th>
            </tr>
          </thead>
          <tbody>
            {COMPARISON_ROWS.map((row) => (
              <tr key={row.aspect}>
                <td>
                  <strong>{row.aspect}</strong>
                </td>
                <td>{row.jamaican}</td>
                <td>{row.kalooki4051}</td>
                <td>{row.contractRummy}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>{t('sf6973d67')}</h2>
      <p>{DIFFERENTIATION_FAQS[2].answer}</p>

      <h2>What about Kalooki 40 and 51?</h2>
      <p>{DIFFERENTIATION_FAQS[3].answer}</p>

      <p>
        Want the full contract list and penalties? See the <Link href="/rules/">{t('s54a982b4')}</Link>. For
        how points work, read <Link href="/jamaican-kalooki/scoring/">scoring &amp; deadwood</Link>. Or{' '}
        <Link href="/play/">play Super Kalooki</Link>.
      </p>
    </GuideLayout>
  )
}
