#!/usr/bin/env node
// Draws the pictures shown when a link to the site is shared: one for the home
// page (public/og-studio.png) and one per project (public/og/{slug}.png).
// Text, icons and screenshots come from src/lib/projects.js, colours from
// tailwind.config.js, the logo from public/favicon.svg. Also draws the logo as PNG for
// iPhone home screens and search engines. Runs before every production build.

import { Resvg } from '@resvg/resvg-js'
import sharp from 'sharp'
import { mkdirSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

import tailwind from '../tailwind.config.js'
import { PROJECTS, getProject } from '../src/lib/projects.js'

const path = (relative) => fileURLToPath(new URL(relative, import.meta.url))
const PUBLIC = path('../public')

const W = 1200
const H = 630
const EDGE = 64
const COLORS = tailwind.theme.extend.colors
const GROUND = { ...COLORS, inceptyon: COLORS.space }

// Static cuts of the site's own font. "Title" is weight 630, filed as bold.
const FONT = {
  loadSystemFonts: false,
  fontFiles: [path('fonts/PublicSans-Medium.ttf'), path('fonts/PublicSans-Title.ttf')],
  defaultFontFamily: 'Public Sans',
}

const escapeXml = (s) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)

const text = (words, { x = 0, y = 0, size, weight = 500, fill = '#000', opacity = 1 }) =>
  `<text x="${x}" y="${y}" font-family="Public Sans" font-size="${size}" font-weight="${weight}" letter-spacing="${weight > 500 ? size * -0.015 : 0}" fill="${fill}" fill-opacity="${opacity}">${escapeXml(words)}</text>`

const svg = (body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${body}</svg>`

const widthOf = (words, style) => new Resvg(svg(text(words, { y: 300, ...style })), { font: FONT }).getBBox()?.width ?? 0

const wrap = (words, width, style) => {
  const lines = ['']
  for (const word of words.split(' ')) {
    const longer = `${lines.at(-1)} ${word}`.trim()
    if (lines.at(-1) && widthOf(longer, style) > width) lines.push(word)
    else lines[lines.length - 1] = longer
  }
  return lines
}

// The narrowest setting with the same number of lines, so none ends on a single word.
const balance = (words, width, style) => {
  let lines = wrap(words, width, style)
  for (let w = width - 15; w > width / 2; w -= 15) {
    const next = wrap(words, w, style)
    if (next.length > lines.length) break
    lines = next
  }
  return lines
}

const paragraph = (lines, { y, leading, ...style }) =>
  lines.map((line, i) => text(line, { ...style, y: y + i * leading })).join('')

// The renderer cannot read WebP, so each picture is resized and passed on as PNG.
let clips = 0
const picture = async (src, { x, y, width, height, radius = 0, shadow = true }) => {
  const png = await sharp(PUBLIC + src).resize({ width: Math.round(width * 2), withoutEnlargement: true }).png().toBuffer()
  const id = `clip-${clips++}`
  const box = `x="${x}" y="${y}" width="${width}" height="${height}" rx="${radius}"`
  return `
    ${shadow ? `<rect ${box} fill="#0b1220" opacity="0.32" filter="url(#shadow)"/>` : ''}
    <clipPath id="${id}"><rect ${box}/></clipPath>
    <image x="${x}" y="${y}" width="${width}" height="${height}" clip-path="url(#${id})" href="data:image/png;base64,${png.toString('base64')}"/>`
}

const SHADOW = '<filter id="shadow" x="-20%" y="-20%" width="140%" height="140%"><feOffset dy="10"/><feGaussianBlur stdDeviation="16"/></filter>'

const screen = ({ src, width, height }, box) =>
  picture(src, { ...box, height: (box.width * height) / width, radius: box.radius ?? box.width * 0.085 })

const LOGO = readFileSync(`${PUBLIC}/favicon.svg`, 'utf8')

// The logo and the studio's name on one line. Gold and navy swap places on dark grounds.
const studio = ({ y, size, fill }) => {
  const side = size * 1.45
  const swap = { [COLORS.navy]: COLORS.sun, [COLORS.sun]: COLORS.navy }
  const logo = fill === COLORS.navy ? LOGO : LOGO.replace(/#[0-9A-F]{6}/g, (c) => swap[c])
  return `
    ${logo.replace('<svg', `<svg x="${EDGE}" y="${y - size * 0.36 - side / 2}" width="${side}" height="${side}"`)}
    ${text('Inceptyon Labs', { x: EDGE + side + size * 0.4, y, size, weight: 700, fill })}`
}

// The home page opening, without the parts too small to read in a preview.
const home = async () => {
  const works = await Promise.all([
    picture('/home/screens/moon-europa-640.webp', { x: 850, y: 56, width: 330, height: 333, shadow: false }),
    screen(getProject('mise').screen, { x: EDGE, y: 520, width: 122 }),
    screen(getProject('argo').screen, { x: 222, y: 490, width: 146 }),
    screen(getProject('unwyned').screen, { x: 404, y: 452, width: 172 }),
    screen(getProject('siren').screen, { x: 650, y: 398, width: 188 }),
    screen(getProject('ephemeris').screen, { x: 862, y: 206, width: 274 }),
  ])
  const title = { x: EDGE, size: 95, weight: 700, fill: COLORS.navy }
  return svg(`
    <defs>
      ${SHADOW}
      <linearGradient id="dusk" x1="0" y1="0" x2="1" y2="0.18">
        <stop offset="0.42" stop-color="${COLORS.sun}"/>
        <stop offset="0.57" stop-color="#ec8f4b"/>
        <stop offset="0.7" stop-color="#964866"/>
        <stop offset="0.82" stop-color="#38305f"/>
        <stop offset="0.94" stop-color="${COLORS.navy}"/>
      </linearGradient>
    </defs>
    <rect width="${W}" height="${H}" fill="url(#dusk)"/>
    ${works.join('')}
    ${studio({ y: 92, size: 36, fill: COLORS.navy })}
    ${paragraph(['Useful apps,', 'and a few', 'strange ones'], { ...title, y: 206, leading: 100 })}`)
}

const card = async (project) => {
  const ground = GROUND[project.slug] ?? COLORS.sun
  const ink = ground === COLORS.sun ? COLORS.navy : '#fff'
  const shot = project.screen
  const moon = project.slug === 'inceptyon'

  // A name on two lines is smaller, and so is its icon, so they do not meet.
  const bold = { x: EDGE, weight: 700, fill: ink }
  const long = wrap(project.title, 640, { ...bold, size: 104 }).length > 1
  const title = { ...bold, size: long ? 88 : 104 }
  const name = wrap(project.title, long ? 520 : 640, title)
  const leading = title.size * 0.96
  const side = long ? 96 : 120

  const icon = { x: EDGE, y: EDGE, width: side, height: side, radius: side * 0.225 }
  const pictures = shot
    ? [
        picture(project.icon, icon),
        moon
          ? picture('/home/screens/moon-europa-640.webp', { x: 690, y: 90, width: 620, height: 626, shadow: false })
          : shot.width > shot.height
            ? screen(shot, { x: 730, y: 120, width: 640, radius: 18 })
            : screen(shot, { x: 770, y: 72, width: 350 }),
      ]
    : [picture(project.icon, { x: 816, y: 165, width: 300, height: 300, radius: 68 })]

  const [sentence] = project.plain.match(/^.*?[.!?](?=\s|$)/) ?? [project.plain]
  const size = wrap(sentence, 600, { size: 36 }).length > 3 ? 32 : 36
  const body = { x: EDGE, size, fill: ink }
  const lines = balance(sentence, 600, body)

  // The studio name sits at the bottom, with the words stacked just above it.
  const bodyTop = 500 - (lines.length - 1) * size * 1.33
  const nameTop = bodyTop - 72 - (name.length - 1) * leading
  return svg(`
    <defs>${SHADOW}</defs>
    <rect width="${W}" height="${H}" fill="${ground}"/>
    ${(await Promise.all(pictures)).join('')}
    ${paragraph(name, { ...title, y: nameTop, leading })}
    ${paragraph(lines, { ...body, y: bodyTop, leading: size * 1.33 })}
    ${studio({ y: 574, size: 28, fill: ink })}`)
}

const save = async (drawing, name) => {
  const png = new Resvg(await drawing, { font: FONT }).render().asPng()
  const { size } = await sharp(png).png({ compressionLevel: 9 }).toFile(`${PUBLIC}/${name}`)
  console.log(`✓ ${name} (${Math.round(size / 1024)} KB)`)
}

mkdirSync(`${PUBLIC}/og`, { recursive: true })
// iOS rounds the corners itself, so its icon fills the square.
for (const [name, size, radius] of [['apple-touch-icon', 180, 0], ['inceptyon-labs', 512, 14.4]]) {
  await sharp(Buffer.from(LOGO.replace('rx="14.4"', `rx="${radius}"`)), { density: 72 * 8 })
    .resize(size)
    .png()
    .toFile(`${PUBLIC}/${name}.png`)
}
await save(home(), 'og-studio.png')
for (const project of PROJECTS) await save(card(project), `og/${project.slug}.png`)
