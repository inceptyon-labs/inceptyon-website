// Turns the home page and the pages in src/pages into HTML. Used by scripts/prerender.js
// for the build and by vite.config.js for the dev server.
import { renderToStaticMarkup, renderToString } from 'react-dom/server'
import App from './App'
import AppPage from './components/AppPage'
import { PROJECTS } from './lib/projects'
import { STATUS, UNFINISHED, platforms } from './lib/labels'
import { SITE, homeSchema, pageSchema } from './lib/schema'

export const PAGES = Object.values(import.meta.glob('./pages/*.jsx', { eager: true, import: 'default' })).sort((a, b) =>
  a.path.localeCompare(b.path),
)

const jsonLd = (data) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`

const escape = (text) => text.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`)

export const renderHome = () => ({ body: renderToString(<App />), head: jsonLd(homeSchema(PAGES)) })

// `styles` is the tag that loads the site's CSS.
export const renderPage = (page, styles) => {
  const url = SITE + page.path
  const image = `${SITE}/og/${page.slug}.png`
  const guides = PAGES.filter((other) => other.kind === 'guide' && other.slug === page.slug)
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escape(page.title)}</title>
    <meta name="description" content="${escape(page.description)}" />
    <link rel="canonical" href="${url}" />
    <meta property="og:type" content="${page.kind === 'guide' ? 'article' : 'website'}" />
    <meta property="og:site_name" content="Inceptyon Labs" />
    <meta property="og:url" content="${url}" />
    <meta property="og:title" content="${escape(page.title)}" />
    <meta property="og:description" content="${escape(page.description)}" />
    <meta property="og:image" content="${image}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta name="twitter:card" content="summary_large_image" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
    ${['/home/fonts/public-sans.woff2', ...(page.fonts ?? [])].map((href) => `<link rel="preload" href="${href}" as="font" type="font/woff2" crossorigin />`).join('\n    ')}
    ${styles}
    ${jsonLd(pageSchema(page))}
  </head>
  <body>${renderToStaticMarkup(<AppPage page={page} guides={guides} />)}</body>
</html>
`
}

const GROUPS = [
  ['Phone, tablet and TV apps', 'phone'],
  ['Web', 'web'],
  ['Computer and developer tools', 'computer'],
]

const line = (project) => {
  const address = project.page ? SITE + project.page : project.primary_link
  const status = UNFINISHED.has(project.status) ? ` ${STATUS[project.status]}.` : ''
  return `- ${address ? `[${project.title}](${address})` : `**${project.title}**`}: ${project.plain} Works on: ${platforms(project)}.${status}`
}

export const renderLlms = () => {
  const help = PROJECTS.filter((p) => p.support?.startsWith('/')).map(
    (p) => `- ${p.title}: [support](${SITE}${p.support}), [privacy](${SITE}${p.privacy})${p.terms ? `, [terms](${SITE}${p.terms})` : ''}`,
  )
  const guides = PAGES.filter((page) => page.kind === 'guide').map((page) => `- [${page.heading}](${SITE}${page.path}): ${page.description}`)
  return `# Inceptyon Labs

> Inceptyon Labs LLC is an independent software studio in Tampa, Florida, started in 2024. It makes apps and games for phones, tablets and TV, websites, and tools for Macs and developers.

- Contact: hello@inceptyon.io
- GitHub: https://github.com/inceptyon-labs
- X: https://x.com/inceptyonlabs

${GROUPS.map(([title, group]) => `## ${title}\n\n${PROJECTS.filter((p) => p.group === group).map(line).join('\n')}`).join('\n\n')}

## Guides

${guides.join('\n')}

## Support, privacy and terms

${help.join('\n')}
`
}
