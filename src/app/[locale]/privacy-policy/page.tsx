import {useTranslations} from 'next-intl'
import {alternatesFor} from '@/i18n/seo'
import enMessages from '@/../messages/en.json'
import {getTranslations} from 'next-intl/server'
import {LegalPage} from '@/components/LegalPage'
import type {Metadata} from 'next'
import {readFileSync} from 'node:fs'
import {join} from 'node:path'

const metadataFor = (t: (key: string) => string): Metadata => ({
  title: t('s9db108ba'),
  description: 'Privacy Policy for Super Kalooki and superkalooki.com.',
})

const metadata = metadataFor((key) => enMessages[key as keyof typeof enMessages] as string)

export async function generateMetadata({params}: {params: Promise<{locale: string}>}): Promise<Metadata> {
  const {locale} = await params
  const t = await getTranslations({locale})
  return {...metadataFor(t), alternates: alternatesFor(locale, '/privacy-policy/')}
}

export default function PrivacyPolicyPage() {
  const t = useTranslations()
  const html = readFileSync(
    join(process.cwd(), 'src/content/privacy-policy.html'),
    'utf8',
  )
  return <LegalPage eyebrow="Legal" title={t('s9db108ba')} html={html} />
}
