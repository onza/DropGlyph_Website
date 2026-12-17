import Ajv from 'ajv'
import { existsSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { load as loadYaml } from 'js-yaml'
import homeSchema from '../schemas/home.schema.json' with { type: 'json' }
import siteSchema from '../schemas/site.schema.json' with { type: 'json' }
import pagesData from '../src/_data/pages.js'
import site from '../src/_data/site.js'
import { LOCALES, loadLocale } from '../src/_data/locales.js'
import { renderPage } from '../src/lib/handlebars.js'

const rootDir = join(dirname(fileURLToPath(import.meta.url)), '..')
const localesDir = join(rootDir, 'locales')

const REQUIRED_STRING_KEYS = siteSchema.properties.strings.required

const ajv = new Ajv({ allErrors: true })
const validateSiteYaml = ajv.compile(siteSchema)
const validateHomeFrontMatter = ajv.compile(homeSchema)

const pages = pagesData()
const release = {
  appStoreUrl: site.app.appStoreUrl,
  requirements: site.app.requirements,
}

let failed = false

function fail(message) {
  console.error(message)
  failed = true
}

function parseFrontMatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/)
  if (!match) return null
  return { data: loadYaml(match[1]), content: match[2] }
}

for (const meta of LOCALES) {
  const sitePath = join(localesDir, meta.id, 'site.yaml')
  if (!existsSync(sitePath)) {
    fail(`[verify] ${meta.id}: missing locales/${meta.id}/site.yaml`)
    continue
  }

  const siteYaml = loadYaml(readFileSync(sitePath, 'utf8'))
  if (!validateSiteYaml(siteYaml)) {
    for (const error of validateSiteYaml.errors ?? []) {
      fail(`[verify] ${meta.id}/site.yaml: ${error.instancePath || '/'} ${error.message}`)
    }
  }

  const locale = loadLocale(meta.id)

  for (const key of REQUIRED_STRING_KEYS) {
    if (!locale.strings[key]?.trim()) {
      fail(`[verify] ${meta.id}: missing strings.${key}`)
    }
  }

  const homePath = join(localesDir, meta.id, 'home.md')
  if (!existsSync(homePath)) {
    fail(`[verify] ${meta.id}: missing locales/${meta.id}/home.md`)
  } else {
    const parsed = parseFrontMatter(readFileSync(homePath, 'utf8'))
    if (!parsed) {
      fail(`[verify] ${meta.id}/home.md: expected YAML front matter`)
    } else if (!validateHomeFrontMatter(parsed.data)) {
      for (const error of validateHomeFrontMatter.errors ?? []) {
        fail(`[verify] ${meta.id}/home.md: ${error.instancePath || '/'} ${error.message}`)
      }
    } else if (!String(parsed.content).trim()) {
      fail(`[verify] ${meta.id}/home.md: missing pitch markdown body`)
    }
  }

  if (!locale.home?.heroTag || !locale.home?.heroTitleHtml) {
    fail(`[verify] ${meta.id}: incomplete home hero`)
  }

  if (!locale.seo?.home?.title || !locale.seo?.legalNotice?.title || !locale.seo?.privacy?.title) {
    fail(`[verify] ${meta.id}: incomplete seo`)
  }

  for (const name of ['legal', 'privacy']) {
    const path = join(localesDir, meta.id, `${name}.md`)
    if (!existsSync(path)) {
      fail(`[verify] ${meta.id}: missing locales/${meta.id}/${name}.md`)
    }
  }

  if (!locale.legalArticle?.includes('<h1')) {
    fail(`[verify] ${meta.id}: missing legalArticle`)
  }

  if (!locale.privacyArticle?.includes('<h1')) {
    fail(`[verify] ${meta.id}: missing privacyArticle`)
  }

  if (!locale.home?.features?.length) {
    fail(`[verify] ${meta.id}: missing home features`)
  }

  if (locale.home?.audiences?.length !== 3) {
    fail(`[verify] ${meta.id}: expected three home audiences`)
  }

  if (!locale.home?.howEyebrow || !locale.home?.howTitle || !locale.home?.howRows?.length) {
    fail(`[verify] ${meta.id}: incomplete how section`)
  }

  if (locale.home.howRows.some((row) => !row.tag || !row.title || !row.body || !row.visual)) {
    fail(`[verify] ${meta.id}: how rows missing fields`)
  }

  if (!locale.demo?.rows?.length) {
    fail(`[verify] ${meta.id}: missing demo rows`)
  }

  if (
    !locale.demo?.settings?.title ||
    !locale.demo?.settings?.back ||
    !locale.demo?.settings?.webfonts ||
    !locale.demo?.settings?.desktop ||
    !locale.demo?.settings?.hints
  ) {
    fail(`[verify] ${meta.id}: missing demo settings labels`)
  }

  if (
    !locale.demo?.preview?.label ||
    !locale.demo?.preview?.specimen ||
    !locale.demo?.preview?.empty ||
    !locale.demo?.preview?.reset ||
    !locale.demo?.preview?.glyphsTotal ||
    !locale.demo?.preview?.glyphClose
  ) {
    fail(`[verify] ${meta.id}: missing demo preview labels`)
  }

  if (!locale.demo?.jobs?.label || !locale.demo?.folder?.choose) {
    fail(`[verify] ${meta.id}: missing demo jobs/folder labels`)
  }

  if (locale.demo.rows.some((row) => !row.previewName || !row.previewFace || !row.detail)) {
    fail(`[verify] ${meta.id}: demo rows missing preview metadata`)
  }

  for (const [label, template, list] of [
    ['home', 'home', pages.home],
    ['legal', 'article', pages.legal],
    ['privacy', 'article', pages.privacy],
  ]) {
    const entry = list.find((page) => page.localeId === meta.id)
    const html = renderPage(template, {
      ...entry,
      site,
      release: label === 'home' ? release : undefined,
    })

    if (label === 'home') {
      if (!html.includes('app-window')) {
        fail(`[verify] ${meta.id}/${label}: app demo missing`)
      }
      if (!html.includes("id='how'") && !html.includes('id="how"')) {
        fail(`[verify] ${meta.id}/${label}: how section missing`)
      }
      if (!html.includes('#download')) {
        fail(`[verify] ${meta.id}/${label}: download anchor missing`)
      }
      if (
        !html.includes('"@id":"https://dropglyph.app/#website"') &&
        !html.includes('"@id": "https://dropglyph.app/#website"')
      ) {
        // SITE_URL may differ in CI; accept configured site.url
        if (
          !html.includes(`"@id":"${site.url}/#website"`) &&
          !html.includes(`"@id": "${site.url}/#website"`)
        ) {
          fail(`[verify] ${meta.id}/${label}: JSON-LD WebSite @id missing`)
        }
      }
      if (!html.includes(`"url":"${site.url}"`) && !html.includes(`"url": "${site.url}"`)) {
        fail(`[verify] ${meta.id}/${label}: JSON-LD stable site url missing`)
      }
    }

    if (!html.includes('lang-dropdown')) {
      fail(`[verify] ${meta.id}/${label}: lang switch missing`)
    }
    if (!html.includes("rel='canonical'") && !html.includes('rel="canonical"')) {
      fail(`[verify] ${meta.id}/${label}: canonical missing`)
    }
    if (!html.includes(`lang="${meta.htmlLang}"`)) {
      fail(`[verify] ${meta.id}/${label}: html lang mismatch`)
    }
  }
}

if (failed) {
  process.exitCode = 1
  console.error('[verify] locale checks failed')
} else {
  console.info(`[verify] ${LOCALES.length} locales OK`)
}
