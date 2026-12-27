// Turns the short codes in projects.js into words a visitor reads.

export const STATUS = {
  DEPLOYED: 'Released',
  ACTIVE: 'Active',
  'IN-DEVELOPMENT': 'In development',
  CONCEPT: 'Concept',
  'COMING-SOON': 'Coming soon',
}

export const UNFINISHED = new Set(['IN-DEVELOPMENT', 'CONCEPT', 'COMING-SOON'])

const PLATFORM = {
  iOS: 'iPhone',
  iPadOS: 'iPad',
  tvOS: 'Apple TV',
  watchOS: 'Apple Watch',
  macOS: 'Mac',
  WIN: 'Windows',
  LINUX: 'Linux',
  ANDROID: 'Android',
  WEB: 'Web',
  CLI: 'Command line',
  DASHBOARD: 'Web dashboard',
  'RASPBERRY PI': 'Raspberry Pi',
  'CLAUDE CODE PLUGIN': 'Claude Code',
}

export const platforms = (project) =>
  project.instances.map((code) => PLATFORM[code] ?? code).join(', ')

const LINK = {
  'APP STORE': 'Open App Store',
  'GOOGLE PLAY': 'Open Google Play',
  WEBSITE: 'Visit website',
  GITHUB: 'View on GitHub',
  DASHBOARD: 'View dashboard code',
  SKILLS: 'View skills code',
}

export const linkLabel = (link) => LINK[link.label] ?? link.label

export const primaryLink = (project) =>
  project.links.find((link) => link.href === project.primary_link) ?? project.links[0]

const HELP = [
  ['page', 'About'],
  ['support', 'Support'],
  ['privacy', 'Privacy'],
  ['terms', 'Terms'],
]

export const helpLinks = (project) =>
  HELP.filter(([key]) => project[key]).map(([key, label]) => ({ label, href: project[key] }))

const dateFormat = new Intl.DateTimeFormat('en-US', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
})

export const formatDate = (date) => dateFormat.format(date)
