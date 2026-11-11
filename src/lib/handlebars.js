import Handlebars from 'handlebars'
import { readFileSync, readdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { absUrl, escapeAttr } from './urls.js'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const includesDir = join(root, '_includes')
const isServe = process.argv.includes('--serve')

function registerPartials(dir, prefix = '') {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name)
    if (entry.isDirectory()) {
      registerPartials(path, `${prefix}${entry.name}/`)
      continue
    }
    if (!entry.name.endsWith('.hbs')) continue
    const name = `${prefix}${entry.name.replace(/\.hbs$/, '')}`
    Handlebars.registerPartial(name, readFileSync(path, 'utf8'))
  }
}

function loadPartials() {
  registerPartials(includesDir)
}

loadPartials()

Handlebars.registerHelper('escapeAttr', (value) => {
  return new Handlebars.SafeString(escapeAttr(value))
})
Handlebars.registerHelper('absUrl', absUrl)

const templates = new Map()

export function renderPage(name, data) {
  if (isServe) {
    loadPartials()
    templates.clear()
  }
  if (!templates.has(name)) {
    const path = join(includesDir, 'pages', `${name}.hbs`)
    templates.set(name, Handlebars.compile(readFileSync(path, 'utf8')))
  }
  return templates.get(name)(data)
}
