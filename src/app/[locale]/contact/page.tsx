import {useTranslations} from 'next-intl'
import {makeTr} from '@/i18n/tr'
import {alternatesFor} from '@/i18n/seo'
import enMessages from '@/../messages/en.json'
import {getTranslations} from 'next-intl/server'
import {SiteFooter} from '@/components/SiteFooter'
import {SiteHeader} from '@/components/SiteHeader'
import type {Metadata} from 'next'
import {Link} from '@/i18n/navigation'

const metadataFor = (t: (key: string) => string): Metadata => ({
  title: t('sb37456c4'),
  description: t('sfc602b9b'),
})

const metadata = metadataFor((key) => enMessages[key as keyof typeof enMessages] as string)

export async function generateMetadata({params}: {params: Promise<{locale: string}>}): Promise<Metadata> {
  const {locale} = await params
  const t = await getTranslations({locale})
  const L = makeTr(t)
  return {...metadataFor(t), alternates: alternatesFor(locale, '/contact/')}
}

const contacts = [
  {label: 'General', email: 'superkalookigame@gmail.com'},
  {label: 'Support', email: 'support@superkalooki.com'},
  {label: 'Privacy', email: 'privacy@superkalooki.com'},
]

export default function ContactPage() {
  const t = useTranslations()
  const L = makeTr(t)
  return (
    <div className="min-h-screen bg-ivory">
      <SiteHeader />
      <main
        className="sk-below-header mx-auto max-w-[860px] px-[1.125rem] pb-12 sm:px-6 lg:px-8"
        id="main-content"
      >
        <header className="border-b border-black/[0.08] pb-7 mb-8">
          <span className="text-[0.75rem] font-medium tracking-[0.18em] uppercase text-gold-deep mb-2 block">
            {t('s56cddd34')}
          </span>
          <h1 className="font-display text-[clamp(1.75rem,4vw,2.625rem)] font-normal text-text-dark m-0">
            {t('s9ad0ccff')}
          </h1>
        </header>
        <p className="text-text-mid leading-relaxed">
          {t('sa8313afa')}
        </p>
        <ul className="list-none m-0 p-0 flex flex-col gap-3 mt-8">
          {L(contacts).map((c) => (
            <li key={c.email}>
              <a
                className="inline-flex min-h-11 items-center text-green-link font-semibold hover:text-gold-deep underline-offset-2 hover:underline"
                href={`mailto:${c.email}`}
              >
                {c.label}: {c.email}
              </a>
            </li>
          ))}
          <li>
            <a
              className="inline-flex min-h-11 items-center text-green-link font-semibold hover:text-gold-deep underline-offset-2 hover:underline"
              href="https://www.instagram.com/superkalooki"
              rel="noopener noreferrer"
              target="_blank"
            >
              {t('s848ab5bf')}
            </a>
          </li>
        </ul>
        <p className="text-text-muted text-sm mt-8">
          {t('s6842aa0f')}
        </p>
        <p className="mt-6">
          <Link className="text-green-link hover:text-gold-deep underline-offset-2 hover:underline" href="/faq/">
            {t('s9aa9a723')}
          </Link>
        </p>
      </main>
      <SiteFooter />
    </div>
  )
}
