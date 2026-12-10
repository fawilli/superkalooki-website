import {useTranslations} from 'next-intl'
import {makeTr} from '@/i18n/tr'
import {alternatesFor} from '@/i18n/seo'
import enMessages from '@/../messages/en.json'
import {getTranslations} from 'next-intl/server'
import {GuideLayout} from '@/components/GuideLayout'
import {AI_SUMMARY} from '@/lib/jamaican-kalooki'
import {
  graphJsonLd,
  howToJsonLd,
  organizationJsonLd,
  webPageJsonLd,
} from '@/lib/json-ld'
import type {Metadata} from 'next'
import {Link} from '@/i18n/navigation'

const metadataFor = (t: (key: string) => string): Metadata => ({
  title: t('saba3ece8'),
  description:
    t('s3143ba7a'),
  openGraph: {
    title: t('sf895e040'),
    description: t('s4b1e2ddf'),
    url: '/jamaican-kalooki/scoring/',
  },
})

const metadata = metadataFor((key) => enMessages[key as keyof typeof enMessages] as string)

export async function generateMetadata({params}: {params: Promise<{locale: string}>}): Promise<Metadata> {
  const {locale} = await params
  const t = await getTranslations({locale})
  const L = makeTr(t)
  return {...metadataFor(t), alternates: alternatesFor(locale, '/jamaican-kalooki/scoring/')}
}

export default function ScoringPage() {
  const t = useTranslations()
  const L = makeTr(t)
  const jsonLd = graphJsonLd([
    organizationJsonLd(),
    webPageJsonLd({
      name: t('sf895e040'),
      description: metadata.description as string,
      path: '/jamaican-kalooki/scoring/',
    }),
    howToJsonLd({
      name: t('sb25fa17e'),
      description: 'Score deadwood when a player goes out; lowest cumulative total after nine deals wins.',
      steps: [
        'When a player goes out, remaining cards in each hand are deadwood.',
        'Add each deadwood card’s penalty value to that player’s cumulative score.',
        'If the winner went down and out, opponents score double and the winner gets a −50 bonus.',
        'Apply a 50-point penalty for over-calling when it occurs.',
        'After nine deals, the lowest cumulative score wins the match.',
      ],
    }),
  ])

  return (
    <GuideLayout
      currentPath="/jamaican-kalooki/scoring/"
      eyebrow="Scoring"
      jsonLd={jsonLd}
      summary={`${L(AI_SUMMARY)} Scoring is based on deadwood left in hand when someone goes out; lowest total after nine deals wins.`}
      title={t('sab12eaab')}
    >
      <p>
        In Jamaican Kalooki, you do <strong>not</strong> win by racing to 40 or 51 points. You win by finishing nine
        contract deals with the <strong>lowest cumulative score</strong>. Points are penalties for cards left in hand
        (deadwood) and for rule violations.
      </p>

      <h2>{t('se398448c')}</h2>
      <table>
        <thead>
          <tr>
            <th>{t('s4d4ce73b')}</th>
            <th>{t('sde322155')}</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>{t('sa09fb412')}</td>
            <td>50 pts</td>
          </tr>
          <tr>
            <td>{t('s4fc3e4b6')}</td>
            <td>15 pts</td>
          </tr>
          <tr>
            <td>{t('se43100e4')}</td>
            <td>10 pts</td>
          </tr>
          <tr>
            <td>2–9</td>
            <td>{t('s40f9155a')}</td>
          </tr>
          <tr>
            <td>Red Ace</td>
            <td>1 pt</td>
          </tr>
        </tbody>
      </table>

      <h2>{t('s3bd49523')}</h2>
      <p>
        <strong>{t('s3bd49523')}</strong> is every card still in your hand when another player goes out. Those values are added
        to your running total. Dumping high cards (especially jokers) before the go-out is core strategy — see{' '}
        <Link href="/jamaican-kalooki/strategy/">{t('s21e47d63')}</Link>.
      </p>

      <h2>{t('s90d2d3a0')}</h2>
      <p>
        Going out on the same turn you first lay your contract is <strong>down and out</strong>. Opponents score{' '}
        <strong>double</strong> deadwood for that round, and you take a <strong>−50</strong> bonus off your score —
        double pain for the table, and a clean cushion for the winner.
      </p>

      <h2>{t('s633f6f84')}</h2>
      <ul>
        <li>
          <strong>{t('se7085cb3')}</strong> 50 points; you may no longer call, refuse calls, or go
          down and out for the rest of that game.
        </li>
      </ul>

      <p>
        Full contract tables and turn structure live in the{' '}
        <Link href="/rules/">{t('s54a982b4')}</Link>. Ready to practice?{' '}
        <Link href="/play/">{t('s151b5d74')}</Link>.
      </p>
    </GuideLayout>
  )
}
