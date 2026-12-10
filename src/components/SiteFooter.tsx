import {LanguageSwitcher} from '@/components/LanguageSwitcher'
import {useTranslations} from 'next-intl'
import {CookieSettingsLink} from '@/components/CookieConsent'
import {ANDROID_DOWNLOAD_PUBLIC, ANDROID_PAGE_PATH} from '@/lib/android'
import {appStoreUrl} from '@/lib/app-store'
import Image from 'next/image'
import {Link} from '@/i18n/navigation'

const linkKeys = [
  {href: '/', key: 's70f8bb9a'},
  {href: '/jamaican-kalooki/', key: 's8471d5e0'},
  {href: '/rules/', key: 'sbb11a8e3'},
  {href: '/play/', key: 's5d12bd53'},
  {href: '/blog/', key: 's0b9d2b23'},
  {href: '/faq/', key: 's03688ba6'},
  {href: '/about/', key: 's6b21fb79'},
  {href: '/contact/', key: 'sb37456c4'},
  {href: '/privacy-policy/', key: 'scf01481f'},
  {href: '/terms-and-conditions/', key: 'sa55a275a'},
  {href: '/cookie-policy/', key: 's524cf50b'},
]

export function SiteFooter() {
  const t = useTranslations()
  const links = linkKeys.map((n) => ({href: n.href, label: t(n.key)}))
  return (
    <footer
      className="bg-felt-deep border-t border-white/[0.05] px-5 pt-10 pb-6 md:px-8 md:pt-12 md:pb-8 lg:px-12"
      role="contentinfo"
    >
      <div className="flex flex-col gap-7 pb-7 border-b border-white/[0.06] md:flex-row md:items-start md:justify-between">
        <Link
          href="/"
          aria-label={t('s61084a11')}
          className="flex items-center gap-3 no-underline min-h-11"
        >
          <Image
            alt=""
            className="size-11 rounded-[11px] ring-1 ring-white/10"
            height={44}
            src="/app-icon.png"
            width={44}
          />
          <span className="text-sm font-semibold text-ivory/70">{t('s2965153e')}</span>
        </Link>
        <ul className="flex flex-wrap gap-x-5 gap-y-[0.375rem] list-none m-0 p-0" role="list">
          {links.map((item) => (
            <li key={item.href}>
              <Link
                className="text-sm font-normal text-white/60 no-underline transition-colors duration-150 hover:text-gold"
                href={item.href}
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li>
            <a
              className="text-sm font-semibold text-gold no-underline transition-colors duration-150 hover:text-gold-lt"
              data-cta="app-store"
              data-cta-campaign="website_footer"
              href={appStoreUrl('website_footer')}
              rel="noopener noreferrer"
              target="_blank"
            >
              {t('scf50c2b9')}
            </a>
          </li>
          {ANDROID_DOWNLOAD_PUBLIC ? (
            <li>
              <Link
                className="text-sm font-semibold text-gold no-underline transition-colors duration-150 hover:text-gold-lt"
                data-cta="android-apk"
                href={ANDROID_PAGE_PATH}
              >
                {t('sa35a4ede')}
              </Link>
            </li>
          ) : null}
          <li>
            <CookieSettingsLink className="text-sm font-normal text-white/60 transition-colors duration-150 hover:text-gold" />
          </li>
        </ul>
      </div>
      <LanguageSwitcher variant="list" className="flex justify-center pt-3 md:justify-start" />
      <div className="pt-2 flex flex-col gap-[0.375rem] text-center md:flex-row md:justify-between md:text-left">
        <p className="text-[0.8rem] text-white/50 m-0">
          © {new Date().getFullYear()} Super Kalooki — Crofts Hill Holdings LLC, Florida, United States
        </p>
        <p className="text-[0.8rem] text-white/50 m-0">
          {t('s69a1e6ce')}
        </p>
      </div>
    </footer>
  )
}
