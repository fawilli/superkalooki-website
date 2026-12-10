import createMiddleware from 'next-intl/middleware'
import {routing} from './i18n/routing'

// Locale detection: URL prefix > NEXT_LOCALE cookie > Accept-Language > default.
export default createMiddleware(routing)

export const config = {
  matcher: ['/((?!api|studio|_next|_vercel|\\.well-known|.*\\..*).*)'],
}
