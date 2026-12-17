const siteUrl = (process.env.SITE_URL ?? 'https://dropglyph.app').replace(/\/$/, '')

// Flip to false to restore the original dark theme (one switch).
const invertTheme = false

export default {
  url: siteUrl,
  apex: new URL(siteUrl).hostname,
  name: 'DropGlyph',
  author: 'Martin Farkas',
  ogImage: '/og-image.jpg',
  twitterCard: 'summary_large_image',
  ogImageAlt: 'DropGlyph — local font conversion for macOS',
  invertTheme,
  theme: invertTheme ? 'light' : 'dark',
  themeColor: invertTheme ? 'hsl(42 28% 97%)' : 'hsl(42 45% 6%)',
  colorScheme: invertTheme ? 'light' : 'dark',
  companyUrl: 'https://www.websites-graphix.com/',
  companyName: 'Websites & Graphix',
  app: {
    // Replace with the live Mac App Store URL once the listing is public.
    appStoreUrl: process.env.APP_STORE_URL?.trim() || '',
    requirements: 'macOS 15 Sequoia or later · Apple Silicon',
  },
}
