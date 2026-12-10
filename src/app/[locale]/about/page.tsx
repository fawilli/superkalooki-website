import {useTranslations} from 'next-intl'
import {alternatesFor} from '@/i18n/seo'
import enMessages from '@/../messages/en.json'
import {getTranslations} from 'next-intl/server'
import {SiteFooter} from '@/components/SiteFooter'
import {SiteHeader} from '@/components/SiteHeader'
import {StoreBadges} from '@/components/StoreBadges'
import type {Metadata} from 'next'
import Image from 'next/image'
import {Link} from '@/i18n/navigation'

const metadataFor = (t: (key: string) => string): Metadata => ({
  title: t('sf71a2dd4'),
  description:
    t('sc6c275cc'),
  openGraph: {
    title: t('sf71a2dd4'),
    description: t('sfcab48e9'),
    images: [{url: '/logo.png', alt: t('s0dea0a43')}],
  },
})

const metadata = metadataFor((key) => enMessages[key as keyof typeof enMessages] as string)

export async function generateMetadata({params}: {params: Promise<{locale: string}>}): Promise<Metadata> {
  const {locale} = await params
  const t = await getTranslations({locale})
  return {...metadataFor(t), alternates: alternatesFor(locale, '/about/')}
}

export default function AboutPage() {
  const t = useTranslations()
  return (
    <div className="min-h-screen bg-felt text-ivory">
      <SiteHeader />
      <main id="main-content">
        <section className="border-b border-white/6 px-5 pt-[calc(var(--sk-header-offset)+2rem)] pb-16 sm:px-8 lg:px-12">
          <div className="max-w-3xl mx-auto text-center">
            <Image
              alt={t('s2965153e')}
              className="mx-auto h-28 sm:h-36 w-auto mb-8 drop-shadow-lg"
              height={216}
              priority
              src="/logo.png"
              width={289}
            />
            <p className="text-[0.75rem] font-medium tracking-[0.18em] uppercase text-gold/80 mb-3">{t('s3ffb811f')}</p>
            <h1 className="font-display text-[clamp(1.85rem,4vw,2.75rem)] font-normal text-ivory m-0 mb-5 text-pretty">
              {t('s17bc77a0')}
            </h1>
            <p className="text-ivory/65 leading-relaxed text-lg max-w-2xl mx-auto">
              {t('s627fc224')}
            </p>
          </div>
        </section>

        <section className="px-5 py-16 sm:px-8 lg:px-12 max-w-3xl mx-auto">
          <h2 className="font-display text-[clamp(1.4rem,3vw,1.85rem)] text-ivory mb-4">{t('scdab4463')}</h2>
          <p className="text-ivory/65 leading-relaxed mb-4">
            Super Kalooki is published by <strong className="text-ivory/90 font-medium">{t('s1ca78b91')}</strong>
            , Florida, United States. We build mobile card games that respect the real table — clear rules, fair
            scoring, and entertainment-first play with no real-money gambling.
          </p>
          <p className="text-ivory/65 leading-relaxed mb-4">
            {t('s6b37bdff')}
          </p>
          <p className="text-ivory/65 leading-relaxed">
            Want the full contracts and scoring? See the{' '}
            <Link className="text-gold hover:text-gold-lt" href="/rules/">
              rules
            </Link>
            . Common questions live in the{' '}
            <Link className="text-gold hover:text-gold-lt" href="/faq/">
              {t('s03688ba6')}
            </Link>
            .
          </p>
        </section>

        <section className="px-5 pb-20 sm:px-8 lg:px-12 max-w-3xl mx-auto border-t border-white/6 pt-14">
          <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-8 mb-10">
            <Image
              alt=""
              className="size-20 rounded-[18px] ring-1 ring-white/15 shadow-xl"
              height={80}
              src="/app-icon.png"
              width={80}
            />
            <div>
              <h2 className="font-display text-[clamp(1.35rem,3vw,1.75rem)] text-ivory m-0 mb-2">
                {t('sed24afbb')}
              </h2>
              <p className="text-ivory/55 m-0 leading-relaxed">
                {t('sa23858b5')}
              </p>
            </div>
          </div>
          <StoreBadges campaign="website_about" />
          <p className="mt-10 text-sm text-ivory/45">
            Press or partnership inquiries:{' '}
            <a className="text-gold hover:text-gold-lt" href="mailto:superkalookigame@gmail.com">
              superkalookigame@gmail.com
            </a>
            . Or visit{' '}
            <Link className="text-gold hover:text-gold-lt" href="/contact/">
              {t('sb37456c4')}
            </Link>
            .
          </p>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
