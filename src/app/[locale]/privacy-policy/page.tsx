import {alternatesFor} from '@/i18n/seo'
import {LegalPage} from '@/components/LegalPage'
import type {Metadata} from 'next'
import {readFileSync} from 'node:fs'
import {join} from 'node:path'

const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy Policy for Super Kalooki and superkalooki.com.',
}

export async function generateMetadata({params}: {params: Promise<{locale: string}>}): Promise<Metadata> {
  const {locale} = await params
  return {...metadata, alternates: alternatesFor(locale, '/privacy-policy/')}
}

export default function PrivacyPolicyPage() {
  const html = readFileSync(
    join(process.cwd(), 'src/content/privacy-policy.html'),
    'utf8',
  )
  return <LegalPage eyebrow="Legal" title="Privacy Policy" html={html} />
}
