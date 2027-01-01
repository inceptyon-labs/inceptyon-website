// Structured data for search engines, built from projects.js and the page files.
import { PROJECTS, getProject } from './projects'
import { UNFINISHED } from './labels'

export const SITE = 'https://inceptyon.io'

const ABOUT =
  'Inceptyon Labs is a small software studio in Tampa, Florida. See our apps for audiobooks, home cameras, Plex and meal planning, plus games and Mac tools.'

const STUDIO = { '@id': `${SITE}/#organization` }

const SYSTEM = { iOS: 'iOS', iPadOS: 'iPadOS', tvOS: 'tvOS', watchOS: 'watchOS', macOS: 'macOS', ANDROID: 'Android', WIN: 'Windows', LINUX: 'Linux' }
const STORES = new Set(['APP STORE', 'GOOGLE PLAY'])

const hrefs = (project, test) => project.links.filter((link) => test(link.label)).map((link) => link.href)

const app = (project, name) => {
  const mobile = project.group === 'phone' ? 'MobileApplication' : 'SoftwareApplication'
  const systems = project.instances.map((code) => SYSTEM[code]).filter(Boolean)
  const stores = hrefs(project, (label) => STORES.has(label))
  const code = hrefs(project, (label) => label === 'GITHUB')
  return {
    '@type': project.game ? ['VideoGame', mobile] : mobile,
    '@id': project.schema_id ?? `${SITE}/#app-${project.slug}`,
    name: project.title,
    ...(name && name !== project.title && { alternateName: name }),
    description: project.plain,
    url: project.page ? SITE + project.page : project.primary_link,
    image: SITE + project.icon,
    ...(project.screen && { screenshot: [project.screen, ...(project.more ?? [])].map((s) => SITE + s.src) }),
    ...(systems.length > 0 && { operatingSystem: systems.join(', ') }),
    ...(project.game && { applicationCategory: 'GameApplication' }),
    applicationSubCategory: project.kind,
    ...(stores.length > 0 && { installUrl: stores }),
    ...(code.length > 0 && { sameAs: code }),
    publisher: STUDIO,
  }
}

const breadcrumbs = (trail) => ({
  '@type': 'BreadcrumbList',
  itemListElement: trail.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + path })),
})

const graph = (...nodes) => ({ '@context': 'https://schema.org', '@graph': nodes })

const organization = {
  '@type': 'Organization',
  ...STUDIO,
  name: 'Inceptyon Labs',
  legalName: 'Inceptyon Labs LLC',
  url: `${SITE}/`,
  logo: { '@type': 'ImageObject', url: `${SITE}/inceptyon-labs.png`, width: 512, height: 512 },
  description: ABOUT,
  foundingDate: '2024',
  address: { '@type': 'PostalAddress', addressLocality: 'Tampa', addressRegion: 'FL', addressCountry: 'US' },
  sameAs: [
    'https://github.com/inceptyon-labs',
    'https://x.com/inceptyonlabs',
    'https://apps.apple.com/us/developer/inceptyon-labs-llc/id1844744303',
  ],
  contactPoint: { '@type': 'ContactPoint', email: 'hello@inceptyon.io', contactType: 'customer service' },
}

export const homeSchema = (pages) => {
  const heading = (project) => pages.find((page) => page.path === project.page)?.heading
  const released = PROJECTS.filter((p) => !UNFINISHED.has(p.status) && p.status === 'DEPLOYED')
  return graph(
    organization,
    { '@type': 'WebSite', '@id': `${SITE}/#website`, name: 'Inceptyon Labs', url: `${SITE}/`, description: ABOUT, inLanguage: 'en', publisher: STUDIO },
    {
      '@type': 'ItemList',
      '@id': `${SITE}/#released-apps`,
      name: 'Released apps from Inceptyon Labs',
      numberOfItems: released.length,
      itemListElement: released.map((project, i) => ({ '@type': 'ListItem', position: i + 1, item: app(project, heading(project)) })),
    },
  )
}

export const pageSchema = (page) => {
  const project = getProject(page.slug)
  const studio = { '@type': 'Organization', ...STUDIO, name: 'Inceptyon Labs', url: `${SITE}/` }
  if (page.kind === 'app') {
    return graph(
      { ...app(project, page.heading), description: page.description, inLanguage: 'en', publisher: studio },
      breadcrumbs([['Home', '/'], [project.title, page.path]]),
    )
  }
  return graph(
    {
      '@type': 'TechArticle',
      '@id': `${SITE}${page.path}#article`,
      headline: page.heading,
      description: page.description,
      url: SITE + page.path,
      image: `${SITE}/og/${page.slug}.png`,
      datePublished: page.published ?? page.updated,
      dateModified: page.updated,
      inLanguage: 'en',
      about: { '@id': `${SITE}/#app-${page.slug}` },
      author: studio,
      publisher: studio,
    },
    breadcrumbs([['Home', '/'], [project.title, project.page], [page.heading, page.path]]),
  )
}
