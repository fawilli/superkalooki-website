import {ConsentScripts} from '@/components/ConsentScripts'
import {OpenInAppPrompt} from '@/components/OpenInAppPrompt'
import {SmartAppBannerMeta} from '@/components/SmartAppBannerMeta'
import {StickyDownloadBar} from '@/components/StickyDownloadBar'
import {appleItunesAppMeta, playAppLinkUrl} from '@/lib/app-links'
import {routing, OG_LOCALES, HTML_LANG, type Locale} from '@/i18n/routing'
import type {Metadata} from 'next'
import {hasLocale, NextIntlClientProvider} from 'next-intl'
import {setRequestLocale} from 'next-intl/server'
import {notFound} from 'next/navigation'
import {Inter} from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})


const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://superkalooki.com'

const baseMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Super Kalooki — Play Jamaican Kalooki & Contract Rummy Online',
    template: '%s | Super Kalooki',
  },
  description:
    'Download Super Kalooki, the free Jamaican Contract Rummy (Kalooki) app for iOS and Android. Play solo vs bots or live online with 4–6 friends. Nine deals, changing contracts, lowest score wins.',
  openGraph: {
    type: 'website',
    siteName: 'Super Kalooki',
    locale: 'en_US',
    title: 'Super Kalooki — Jamaican Kalooki & Contract Rummy',
    description:
      'Free Kalooki app: nine scored deals, changing contracts, solo vs bots or live tables for 4–6 players.',
    images: [
      {
        url: '/marketing/sk18-table.jpg',
        width: 1920,
        height: 883,
        alt: 'Super Kalooki table — your hand, the piles, and melds on the table',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Super Kalooki — Play Kalooki Online',
    description: 'Free Jamaican Kalooki / Contract Rummy for iOS and Android. Solo or live with friends.',
    images: ['/marketing/sk18-table.jpg'],
  },
  manifest: '/manifest.webmanifest',
  other: {
    // Default Smart App Banner; SmartAppBannerMeta updates app-argument on /play (incl. ?join=).
    'apple-itunes-app': appleItunesAppMeta(playAppLinkUrl()),
  },
}

export async function generateMetadata({params}: {params: Promise<{locale: string}>}): Promise<Metadata> {
  const {locale} = await params
  return {
    ...baseMetadata,
    openGraph: {...baseMetadata.openGraph, locale: OG_LOCALES[locale as Locale] ?? 'en_US'},
  }
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({locale}))
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{children: React.ReactNode; params: Promise<{locale: string}>}>) {
  const {locale} = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  setRequestLocale(locale)
  return (
    <html lang={HTML_LANG[locale as Locale]} className={`${inter.variable}`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('consent', 'default', {
  ad_personalization: 'denied',
  ad_storage: 'denied',
  ad_user_data: 'denied',
  analytics_storage: 'denied',
  functionality_storage: 'denied',
  personalization_storage: 'denied',
  security_storage: 'granted',
  wait_for_update: 500
});
gtag('set', 'ads_data_redaction', true);
gtag('set', 'url_passthrough', false);
`,
          }}
        />
      </head>
      <body
        className="font-sans antialiased pb-20 lg:pb-0"
        style={
          {
            fontFamily: 'var(--font-inter), system-ui, sans-serif',
          } as React.CSSProperties
        }
      >
        <NextIntlClientProvider>
        <SmartAppBannerMeta />
        <ConsentScripts />
        {children}
        <OpenInAppPrompt variant="installed" />
        <StickyDownloadBar />
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
