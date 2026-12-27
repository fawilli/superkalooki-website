import {SiteFooter} from '@/components/SiteFooter'
import {SiteHeader} from '@/components/SiteHeader'
import type {Metadata} from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: {
    absolute: 'Page not found — Super Kalooki',
  },
  description: 'This page could not be found.',
  robots: {index: false, follow: true},
}

export default function NotFound() {
  return (
    <div className="min-h-screen bg-ivory">
      <SiteHeader />
      <main
        className="sk-below-header mx-auto flex min-h-[50vh] max-w-[860px] items-center px-[1.125rem] pb-12 sm:px-6 lg:px-8"
        id="main-content"
      >
        <div className="flex w-full flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
          <h1 className="font-display m-0 text-[clamp(2.5rem,8vw,3.5rem)] leading-none text-text-dark">404</h1>
          <p className="m-0 border-black/15 text-lg text-text-mid sm:border-l sm:pl-6">
            This page could not be found.{' '}
            <Link className="sk-inline-link font-semibold text-green-link" href="/">
              Back to Super Kalooki
            </Link>
          </p>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
