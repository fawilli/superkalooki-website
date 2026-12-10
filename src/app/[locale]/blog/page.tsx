import {getTranslations} from 'next-intl/server'
import {makeTr} from '@/i18n/tr'
import {alternatesFor} from '@/i18n/seo'
import enMessages from '@/../messages/en.json'
import {SiteFooter} from '@/components/SiteFooter'
import {SiteHeader} from '@/components/SiteHeader'
import {formatDate, getArticles} from '@/lib/content'
import type {Metadata} from 'next'
import {Link} from '@/i18n/navigation'

const metadataFor = (t: (key: string) => string): Metadata => ({
  title: t('s0b9d2b23'),
  description: t('s1711a6dc'),
})

const metadata = metadataFor((key) => enMessages[key as keyof typeof enMessages] as string)

export async function generateMetadata({params}: {params: Promise<{locale: string}>}): Promise<Metadata> {
  const {locale} = await params
  const t = await getTranslations({locale})
  const L = makeTr(t)
  return {...metadataFor(t), alternates: alternatesFor(locale, '/blog/')}
}

export default async function BlogPage() {
  const t = await getTranslations()
  const L = makeTr(t)
  const articles = L(await getArticles())

  return (
    <div className="min-h-screen bg-ivory">
      <SiteHeader />
      <main
        className="sk-below-header mx-auto max-w-[860px] px-[1.125rem] pb-12 sm:px-6 lg:px-8"
        id="main-content"
      >
        <header className="border-b border-black/[0.08] pb-7 mb-8">
          <span className="text-[0.75rem] font-medium tracking-[0.18em] uppercase text-gold-deep mb-2 block">
            {t('sa3fc8a06')}
          </span>
          <h1 className="font-display text-[clamp(1.75rem,4vw,2.625rem)] font-normal text-text-dark m-0">
            {t('s7c422841')}
          </h1>
        </header>
        <ul className="list-none m-0 p-0 flex flex-col gap-5">
          {articles.map((article) => (
            <li key={article.slug}>
              <Link
                href={`/blog/${article.slug}/`}
                className="sk-article min-h-11"
              >
                <p className="text-[0.75rem] font-medium tracking-[0.1em] uppercase text-gold-deep mb-2 m-0">
                  {formatDate(article.publishedAt)}
                </p>
                <h2 className="text-lg font-semibold text-text-dark m-0 mb-2">{article.title}</h2>
                <p className="text-text-mid m-0 text-[0.9375rem] leading-relaxed">{article.excerpt}</p>
              </Link>
            </li>
          ))}
        </ul>
      </main>
      <SiteFooter />
    </div>
  )
}
