import {CookieSettingsLink} from '@/components/CookieConsent'
import {ANDROID_DOWNLOAD_PUBLIC, ANDROID_PAGE_PATH} from '@/lib/android'
import {appStoreUrl} from '@/lib/app-store'
import Image from 'next/image'
import Link from 'next/link'

const links = [
  {href: '/', label: 'Home'},
  {href: '/jamaican-kalooki/', label: 'Jamaican Kalooki'},
  {href: '/rules/', label: 'Rules'},
  {href: '/play/', label: 'Play'},
  {href: '/blog/', label: 'Blog'},
  {href: '/faq/', label: 'FAQ'},
  {href: '/about/', label: 'About'},
  {href: '/contact/', label: 'Contact'},
  {href: '/privacy-policy/', label: 'Privacy'},
  {href: '/terms-and-conditions/', label: 'Terms'},
  {href: '/cookie-policy/', label: 'Cookies'},
]

export function SiteFooter() {
  return (
    <footer
      className="bg-felt-deep border-t border-white/[0.05] px-5 pt-10 pb-6 md:px-8 md:pt-12 md:pb-8 lg:px-12"
      role="contentinfo"
    >
      <div className="flex flex-col gap-7 pb-7 border-b border-white/[0.06] md:flex-row md:items-start md:justify-between">
        <Link
          href="/"
          aria-label="Super Kalooki – Homepage"
          className="flex items-center gap-3 no-underline min-h-11"
        >
          <Image
            alt=""
            className="size-11 rounded-[11px] ring-1 ring-white/10"
            height={44}
            src="/app-icon.png"
            width={44}
          />
          <span className="text-sm font-semibold text-ivory/70">Super Kalooki</span>
        </Link>
        <ul className="flex flex-wrap gap-x-4 gap-y-1 list-none m-0 p-0" role="list">
          {links.map((item) => (
            <li key={item.href}>
              <Link
                className="inline-flex min-h-11 min-w-11 items-center justify-center px-1 text-sm font-normal text-white/60 no-underline transition-colors duration-150 hover:text-gold"
                href={item.href}
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li>
            <a
              className="inline-flex min-h-11 min-w-11 items-center px-1 text-sm font-semibold text-gold no-underline transition-colors duration-150 hover:text-gold-lt"
              data-cta="app-store"
              data-cta-campaign="website_footer"
              href={appStoreUrl('website_footer')}
              rel="noopener noreferrer"
              target="_blank"
            >
              Download on App Store
            </a>
          </li>
          {ANDROID_DOWNLOAD_PUBLIC ? (
            <li>
              <Link
                className="inline-flex min-h-11 min-w-11 items-center px-1 text-sm font-semibold text-gold no-underline transition-colors duration-150 hover:text-gold-lt"
                data-cta="android-apk"
                href={ANDROID_PAGE_PATH}
              >
                Download for Android
              </Link>
            </li>
          ) : null}
          <li>
            <CookieSettingsLink className="text-sm font-normal text-white/60 transition-colors duration-150 hover:text-gold" />
          </li>
        </ul>
      </div>
      <div className="pt-5 flex flex-col gap-[0.375rem] text-center md:flex-row md:justify-between md:text-left">
        <p className="text-[0.8rem] text-white/50 m-0">
          © {new Date().getFullYear()} Super Kalooki — Crofts Hill Holdings LLC, Florida, United States
        </p>
        <p className="text-[0.8rem] text-white/50 m-0">
          For entertainment only — no real money, no gambling, no prizes.
        </p>
      </div>
    </footer>
  )
}
