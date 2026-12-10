import {useTranslations} from 'next-intl'
import {makeTr} from '@/i18n/tr'
import {alternatesFor} from '@/i18n/seo'
import enMessages from '@/../messages/en.json'
import {getTranslations} from 'next-intl/server'
import {AndroidApkDownload} from '@/components/AndroidApkDownload'
import {JsonLd} from '@/components/JsonLd'
import {SiteFooter} from '@/components/SiteFooter'
import {SiteHeader} from '@/components/SiteHeader'
import {StoreBadges} from '@/components/StoreBadges'
import {ANDROID_DOWNLOAD_PUBLIC} from '@/lib/android'
import {graphJsonLd, organizationJsonLd, webPageJsonLd} from '@/lib/json-ld'
import type {Metadata} from 'next'
import {Link} from '@/i18n/navigation'

const metadataFor = (t: (key: string) => string): Metadata => ({
  title: t('s85c2bda4'),
  description:
    t('s5242568a'),
  openGraph: {
    title: t('s85c2bda4'),
    description: t('s4a015060'),
    url: '/android/',
  },
})

const metadata = metadataFor((key) => enMessages[key as keyof typeof enMessages] as string)

export async function generateMetadata({params}: {params: Promise<{locale: string}>}): Promise<Metadata> {
  const {locale} = await params
  const t = await getTranslations({locale})
  const L = makeTr(t)
  return {...metadataFor(t), alternates: alternatesFor(locale, '/android/')}
}

export default function AndroidDownloadPage() {
  const t = useTranslations()
  const L = makeTr(t)
  const jsonLd = graphJsonLd([
    organizationJsonLd(),
    webPageJsonLd({
      name: t('s85c2bda4'),
      description: metadata.description as string,
      path: '/android/',
    }),
  ])

  return (
    <div className="min-h-screen bg-felt text-ivory">
      <JsonLd data={L(jsonLd)} />
      <SiteHeader />
      <main id="main-content">
        <section className="px-5 pt-[calc(var(--sk-header-offset)+2rem)] pb-16 sm:px-8 lg:px-12">
          <div className="max-w-xl mx-auto">
            <p className="text-[0.75rem] font-medium tracking-[0.18em] uppercase text-gold/80 mb-3">
              {t('s1928f95c')}
            </p>
            <h1 className="font-display text-[clamp(1.85rem,4vw,2.75rem)] font-normal text-ivory m-0 mb-5 text-pretty">
              {t('s73f8e818')}
            </h1>
            <p className="text-ivory/65 leading-relaxed text-lg mb-8">
              {t('s988a117f')}
            </p>

            {ANDROID_DOWNLOAD_PUBLIC ? (
              <div className="rounded-[1.15rem] border border-white/12 bg-felt-deep/80 p-5 sm:p-8 ring-1 ring-black/30 mb-12">
                <AndroidApkDownload tone="gold" />
              </div>
            ) : (
              <p className="text-ivory/65 leading-relaxed text-lg mb-8">
                {t('s02f5edf4')}
              </p>
            )}

            <p className="text-ivory/55 text-sm m-0">
              On iPhone or iPad, use the{' '}
              <Link className="text-gold hover:text-gold-lt" href="/play/">
                {t('s43ec567c')}
              </Link>
              .
            </p>
          </div>
        </section>

        <section className="border-t border-white/6 bg-felt-deep py-16 px-5 text-center">
          <h2 className="font-display text-[clamp(1.5rem,3vw,2rem)] text-ivory m-0 mb-3">
            {t('sb454c7eb')}
          </h2>
          <p className="text-ivory/60 mb-8 max-w-lg mx-auto">
            {t('sb53c2f33')}
          </p>
          <StoreBadges campaign="website_cta" centered showAndroid={false} />
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
