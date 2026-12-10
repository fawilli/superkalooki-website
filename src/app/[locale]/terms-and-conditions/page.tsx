import {alternatesFor} from '@/i18n/seo'
import {LegalPage} from '@/components/LegalPage'
import type {Metadata} from 'next'
import {readFileSync} from 'node:fs'
import {join} from 'node:path'

const metadata: Metadata = {
  title: 'Terms and Conditions',
  description: 'Terms and Conditions for Super Kalooki.',
}

export async function generateMetadata({params}: {params: Promise<{locale: string}>}): Promise<Metadata> {
  const {locale} = await params
  return {...metadata, alternates: alternatesFor(locale, '/terms-and-conditions/')}
}

export default function TermsPage() {
  const html = readFileSync(
    join(process.cwd(), 'src/content/terms-and-conditions.html'),
    'utf8',
  )
  return <LegalPage eyebrow="Legal" title="Terms and Conditions" html={html} />
}
