import type {NextConfig} from 'next'

const articleSlugs = [
  'mastering-kalooki-strategies-and-tips-for-beginners',
  'kalooki-playing-etiquette-a-players-guide',
  'kalooki-game',
]

const nextConfig: NextConfig = {
  trailingSlash: true,
  images: {
    remotePatterns: [
      {protocol: 'https', hostname: 'cdn.sanity.io'},
      {protocol: 'https', hostname: 'developer.apple.com'},
    ],
  },
  async headers() {
    return [
      {
        source: '/.well-known/assetlinks.json',
        headers: [
          {key: 'Content-Type', value: 'application/json'},
          {key: 'Cache-Control', value: 'public, max-age=3600'},
        ],
      },
      {
        source: '/.well-known/apple-app-site-association',
        headers: [
          {key: 'Content-Type', value: 'application/json'},
          {key: 'Cache-Control', value: 'public, max-age=3600'},
        ],
      },
      {
        source: '/downloads/:file(.*\\.apk)',
        headers: [
          {key: 'Content-Type', value: 'application/vnd.android.package-archive'},
          {key: 'Content-Disposition', value: 'attachment'},
          {key: 'X-Content-Type-Options', value: 'nosniff'},
          {key: 'X-Robots-Tag', value: 'noindex'},
          // Keep CDN + CF TTL short: a 404 raced before the APK lands must not stick for a year.
          {key: 'Cache-Control', value: 'public, max-age=300, stale-while-revalidate=86400'},
          {key: 'Vercel-CDN-Cache-Control', value: 'max-age=300'},
          {key: 'CDN-Cache-Control', value: 'max-age=300'},
        ],
      },
    ]
  },
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{type: 'host', value: 'www.superkalooki.com'}],
        destination: 'https://superkalooki.com/:path*',
        permanent: true,
      },
      // Vanity short links → UTM (302 so campaigns can rotate without sticky SEO)
      {
        source: '/li',
        destination:
          '/?utm_source=linkedin&utm_medium=social&utm_campaign=buildinpublic-2026-12',
        permanent: false,
      },
      {
        source: '/li/',
        destination:
          '/?utm_source=linkedin&utm_medium=social&utm_campaign=buildinpublic-2026-12',
        permanent: false,
      },
      ...articleSlugs.map((slug) => ({
        source: `/${slug}`,
        destination: `/blog/${slug}`,
        permanent: true,
      })),
    ]
  },
}

export default nextConfig
