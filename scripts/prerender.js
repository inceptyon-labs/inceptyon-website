#!/usr/bin/env node
// Runs after `vite build`. Puts the home page's HTML into dist/index.html, writes one
// HTML file for each page in src/pages, and writes llms.txt and sitemap.xml.

import { execFileSync } from 'node:child_process'
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

process.env.NODE_ENV = 'production'
const { createServer } = await import('vite')

const DIST = fileURLToPath(new URL('../dist', import.meta.url))

const swap = (text, from, to) => {
  if (text.split(from).length !== 2) throw new Error(`Expected one ${from} in dist/index.html`)
  return text.replace(from, () => to)
}

const save = (name, text) => {
  mkdirSync(dirname(`${DIST}/${name}`), { recursive: true })
  writeFileSync(`${DIST}/${name}`, text)
  console.log(`✓ ${name} (${Math.round(Buffer.byteLength(text) / 1024)} KB)`)
}

const git = (...args) => execFileSync('git', args, { cwd: `${DIST}/..`, encoding: 'utf8' }).trim()

// Cloudflare Pages checks out a single commit, which would give every page the same date, so get
// the rest first. If that fails the sitemap has no dates.
const hasHistory = () => {
  try {
    git('rev-parse', '--verify', 'HEAD')
    if (git('rev-parse', '--is-shallow-repository') === 'true') git('fetch', '--quiet', '--unshallow', 'origin')
    return true
  } catch (error) {
    console.warn(`No dates in sitemap.xml: ${error.message}`)
    return false
  }
}

const HOME = ['index.html', 'src/App.jsx', 'src/lib/projects.js', 'src/lib/labels.js', 'src/components', ':!src/components/*Page.jsx', ':!src/components/*.css', ':!src/components/*.js']

// The files that hold a page's own content.
const sources = (address) =>
  address ? [`public/${address}.html`, `src/pages/${address.replaceAll('/', '-')}.jsx`, `:(icase)src/components/${address}*`] : HOME

const vite = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom', logLevel: 'error' })
try {
  const { PAGES, renderHome, renderLlms, renderPage } = await vite.ssrLoadModule('/src/entry-server.jsx')

  const built = readFileSync(`${DIST}/index.html`, 'utf8')
  const styles = built.match(/<link rel="stylesheet"[^>]*>/)[0]
  const home = renderHome()
  save('index.html', swap(swap(built, '<div id="root"></div>', `<div id="root">${home.body}</div>`), '</head>', `  ${home.head}\n  </head>`))

  for (const page of PAGES) save(`${page.path.slice(1)}.html`, renderPage(page, styles))
  save('llms.txt', renderLlms())

  const addresses = readdirSync(DIST, { recursive: true })
    .filter((file) => file.endsWith('.html') && file !== '404.html')
    .map((file) => file.replace(/(^|\/)index\.html$|\.html$/, ''))
    .sort()
  const dated = hasHistory()
  const lastmod = (address) => {
    const date = dated && git('log', '-1', '--format=%cI', '--', ...sources(address))
    return date ? `<lastmod>${date}</lastmod>` : ''
  }
  save(
    'sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${addresses.map((address) => `  <url><loc>https://inceptyon.io/${address}</loc>${lastmod(address)}</url>`).join('\n')}
</urlset>
`,
  )
} finally {
  await vite.close()
}
