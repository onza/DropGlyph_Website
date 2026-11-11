const siteUrl = (process.env.SITE_URL ?? 'https://dropglyph.app').replace(/\/$/, '')

export default {
  url: siteUrl,
  apex: new URL(siteUrl).hostname,
  name: 'DropGlyph',
  author: 'Martin Farkas',
  ogImage: '/og-image.jpg',
  twitterCard: 'summary_large_image',
  ogImageAlt: 'DropGlyph — local font conversion for macOS',
  themeColor: 'hsl(42 45% 6%)',
  // Bump when replacing public/favicon.* so browsers drop a cached tab icon.
  faviconVersion: '06e720e3',
  companyUrl: 'https://www.websites-graphix.com/',
  companyName: 'Websites & Graphix',
  app: {
    // Replace with the live Mac App Store URL once the listing is public.
    appStoreUrl: process.env.APP_STORE_URL?.trim() || '',
    requirements: 'macOS 15 Sequoia or later · Apple Silicon',
  },
}
