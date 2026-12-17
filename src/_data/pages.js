import site from './site.js'
import {
  LOCALES,
  homePath,
  hreflangMap,
  legalNoticePath,
  loadLocale,
  pathFor,
  privacyPath,
} from './locales.js'
import { absUrl } from '../lib/urls.js'
import { glyphCellsForFace } from '../js/demo-glyphs.js'

const PAGE_KIND = {
  home: { seoKey: 'home', hreflangKind: 'home', indexable: true },
  legal: { seoKey: 'legalNotice', hreflangKind: 'legalnotice', indexable: false },
  privacy: { seoKey: 'privacy', hreflangKind: 'privacypolicy', indexable: false },
}

function homeJsonLd(meta, locale) {
  const siteUrl = site.url
  const websiteId = `${siteUrl}/#website`
  const appId = `${siteUrl}/#app`
  const app = {
    '@type': 'SoftwareApplication',
    '@id': appId,
    name: site.name,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'macOS 15 or later',
    description: locale.seo.home.description,
    url: siteUrl,
    image: absUrl(site.ogImage),
    inLanguage: meta.htmlLang,
    author: {
      '@type': 'Person',
      name: site.author,
    },
  }
  if (site.app.appStoreUrl) {
    app.downloadUrl = site.app.appStoreUrl
    // No fixed price: App Store pricing is per territory.
    app.offers = {
      '@type': 'Offer',
      url: site.app.appStoreUrl,
    }
  }

  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': websiteId,
        name: site.name,
        url: siteUrl,
        description: locale.seo.home.description,
        inLanguage: meta.htmlLang,
        publisher: {
          '@type': 'Person',
          name: site.author,
        },
      },
      app,
    ],
  })
}

function seoBlock(meta, locale, kind) {
  const { seoKey, hreflangKind, indexable } = PAGE_KIND[kind]

  return {
    title: locale.seo[seoKey].title,
    description: locale.seo[seoKey].description,
    keywords: locale.seo[seoKey].keywords,
    robots: indexable ? 'index, follow' : 'noindex, follow',
    ogType: 'website',
    ogLocale: meta.ogLocale,
    ogImageAlt: locale.strings.ogImageAlt ?? site.ogImageAlt,
    ogLocaleAlternates: LOCALES.filter((locale) => locale.id !== meta.id).map(
      (locale) => locale.ogLocale,
    ),
    hreflang: hreflangMap(hreflangKind),
    sitemap: indexable,
    priority: indexable ? 1 : undefined,
  }
}

function langLinks(meta, kind) {
  const { hreflangKind } = PAGE_KIND[kind]
  return LOCALES.filter((locale) => locale.id !== meta.id).map((locale) => ({
    href: pathFor(locale, hreflangKind),
    hreflang: locale.hreflang,
    name: locale.name,
  }))
}

function buildEntry(meta, locale, kind) {
  const permalink =
    kind === 'home' ? homePath(meta) : kind === 'legal' ? legalNoticePath(meta) : privacyPath(meta)

  const entry = {
    permalink,
    locale: meta,
    localeId: meta.id,
    htmlLang: meta.htmlLang,
    paths: {
      home: homePath(meta),
      legalNotice: legalNoticePath(meta),
      privacy: privacyPath(meta),
    },
    showDownloadCta: kind === 'home',
    seo: seoBlock(meta, locale, kind),
    langLinks: langLinks(meta, kind),
    t: locale.strings,
  }

  if (kind === 'home') {
    entry.home = locale.home
    entry.demo = locale.demo
    entry.install = locale.install
    entry.jsonLd = homeJsonLd(meta, locale)
    const face = locale.demo.rows?.[0]?.previewFace ?? 'cutive'
    const cells = glyphCellsForFace(face)
    entry.demoGlyphFace = face
    entry.demoGlyphCells = cells
    entry.demo.how.glyphModalTotal = `${cells.length} ${locale.demo.how.glyphsUnicode}`
  } else {
    entry.articleHtml = kind === 'legal' ? locale.legalArticle : locale.privacyArticle
  }

  return entry
}

export default function () {
  const home = []
  const legal = []
  const privacy = []

  for (const meta of LOCALES) {
    const locale = loadLocale(meta.id)
    home.push(buildEntry(meta, locale, 'home'))
    legal.push(buildEntry(meta, locale, 'legal'))
    privacy.push(buildEntry(meta, locale, 'privacy'))
  }

  return { home, legal, privacy }
}
