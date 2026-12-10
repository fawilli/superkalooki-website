import {useTranslations} from 'next-intl'
import {makeTr} from '@/i18n/tr'
import {alternatesFor} from '@/i18n/seo'
import enMessages from '@/../messages/en.json'
import {getTranslations} from 'next-intl/server'
import {GuideLayout} from '@/components/GuideLayout'
import {AI_SUMMARY} from '@/lib/jamaican-kalooki'
import {graphJsonLd, organizationJsonLd, webPageJsonLd} from '@/lib/json-ld'
import type {Metadata} from 'next'
import {Link} from '@/i18n/navigation'

const metadataFor = (t: (key: string) => string): Metadata => ({
  title: t('se85cae5f'),
  description:
    t('s7322dbe3'),
  openGraph: {
    title: t('sb8273a7f'),
    description: t('seed1bf7c'),
    url: '/jamaican-kalooki/strategy/',
  },
})

const metadata = metadataFor((key) => enMessages[key as keyof typeof enMessages] as string)

export async function generateMetadata({params}: {params: Promise<{locale: string}>}): Promise<Metadata> {
  const {locale} = await params
  const t = await getTranslations({locale})
  const L = makeTr(t)
  return {...metadataFor(t), alternates: alternatesFor(locale, '/jamaican-kalooki/strategy/')}
}

export default function StrategyPage() {
  const t = useTranslations()
  const L = makeTr(t)
  const jsonLd = graphJsonLd([
    organizationJsonLd(),
    webPageJsonLd({
      name: t('sfbff1949'),
      description: metadata.description as string,
      path: '/jamaican-kalooki/strategy/',
    }),
  ])

  return (
    <GuideLayout
      currentPath="/jamaican-kalooki/strategy/"
      eyebrow="Strategy"
      jsonLd={jsonLd}
      summary={`${L(AI_SUMMARY)} Strong play means meeting each deal’s contract, shedding high deadwood, and treating jokers as both power and risk.`}
      title={t('s0a06a4cf')}
    >
      <p>
        These tips are for <strong>{t('s8471d5e0')}</strong> in Super Kalooki — nine changing contracts, calling with a
        penalty card, and lowest score wins. If you usually play Kalooki 40 or 51, leave the “race to the number”
        mindset at the door.
      </p>

      <h2>1. Build toward the contract first</h2>
      <p>
        Every deal has a required mix of threes and fours. Prioritise completing that contract before chasing fancy
        extras. You cannot lay until the full contract is satisfied — see the{' '}
        <Link href="/rules/">contract table</Link>.
      </p>

      <h2>2. Shed high deadwood early</h2>
      <p>
        Jokers (50), black aces (15), and face cards (10) punish you if someone goes out. Unload them when they no
        longer serve your contract. Details in{' '}
        <Link href="/jamaican-kalooki/scoring/">{t('s3342ad1f')}</Link>.
      </p>

      <h2>3. Treat jokers as expensive wilds</h2>
      <p>
        A joker can finish a set or run, but a joker left in hand is a 50-point disaster. Prefer natural melds when you
        can; bank the joker only when it clearly accelerates going out.
      </p>

      <h2>4. Track discards and calls</h2>
      <p>
        {t('sf52f66f5')}
      </p>

      <h2>5. Know when down and out is worth it</h2>
      <p>
        {t('s1fec1316')}
      </p>

      <h2>6. Practice solo, then host a table</h2>
      <p>
        Play Super Kalooki solo against bots to rehearse contracts, then host a live table for 4–6 friends. Same Jamaican rules
        either way — <Link href="/play/">play Super Kalooki</Link>.
      </p>

      <p>
        Want more depth? Read{' '}
        <Link href="/blog/mastering-kalooki-strategies-and-tips-for-beginners/">
          {t('s5d1b915a')}
        </Link>
        .
      </p>
    </GuideLayout>
  )
}
