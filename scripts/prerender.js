#!/usr/bin/env node
// Runs after `vite build`. Puts the home page's HTML into dist/index.html, writes one
// HTML file for each page in src/pages, and writes llms.txt and sitemap.xml.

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
  save(
    'sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${addresses.map((address) => `  <url><loc>https://inceptyon.io/${address}</loc></url>`).join('\n')}
</urlset>
`,
  )
} finally {
  await vite.close()
}
