# Inceptyon Website

> Tool-agnostic project guidance. Read by any AGENTS.md-compatible agent.

## Repository Overview

This repository contains the **Inceptyon Labs LLC** marketing website — a modern, responsive single-page application built with React 19, Vite 7, Tailwind CSS 3, and Framer Motion 12. Currently deployed to Cloudflare Pages at https://inceptyon.io.

## Development Commands

```bash
npm install              # Install dependencies
npm run dev             # Start dev server at http://localhost:3000
npm run build           # Draw the preview images, then build:vite
npm run build:vite      # Vite build, then prerender (outputs to dist/)
npm run preview         # Preview production build
```

**Deployment**: Push to main branch → auto-deployed to Cloudflare Pages

## Architecture

### Single-Page Application Structure

`src/App.jsx` composes the page and holds one piece of state: which app is selected. The selection is mirrored in the address (`/#siren`), so a link can open an app and it survives a trip to the store and back.

`scripts/prerender.js` runs after the Vite build. It renders the home page into `dist/index.html`, and `main.jsx` hydrates it. The first render must match that HTML: it is the phone layout, with no app selected and motion on. Anything that depends on the window, the address or reduced motion waits for an effect, or for `useMediaQuery`. A mismatch shows as React error 418 in the console.

- `Header.jsx` - Name and links, folding into a native popover menu below 1024px
- `Hero.jsx` - Headline, "Find an app" and "Get support", five app screens and a moon, and a Dock with every project icon
- `Featured.jsx` - Five large app panels. A swipe row on phones, a full-width wall from 1024px
- `AllApps.jsx` + `AppDetails.jsx` - Every project as an icon in three groups. Details open under the row on phones and stay open below the wall from 1024px. From 1024px the right half holds the app's `screen` and its `more` screens, whole and at one height (`--shot`). Phones show only `screen`
- `Support.jsx` - Support, privacy and terms links for every project that has them
- `About.jsx`, `Footer.jsx` - Who we are, contact, copyright
- `AppPage.jsx` - Layout for the app pages and guides, with `SirenPage.jsx`, `IthacaPage.jsx`, `ArgoPage.jsx` and `MisePage.jsx` for those four apps (see "App pages and guides")
- `Screen.jsx` - App screenshot with its smaller copy in `srcset`
- `OpeningScreen.jsx` - A `Screen` that opens from its app icon, used in the opening and in the desktop details

### Styling System

- Tailwind colours in `tailwind.config.js`: `sun` and `navy` for the studio, one flat ground per featured app (`siren`, `argo`, `mise`, `sator`, `space`).
- Public Sans, self-hosted at `public/home/fonts/` with its licence.
- `src/index.css` holds the base styles, buttons, and the opening: its background, the screenshot positions and the Dock. There `--u` is 1% of the width, or less in a short window.

### Animation Strategy

Framer Motion, wrapped in `<MotionConfig reducedMotion="user">`. That setting covers transforms and layout only, so anything else (such as the height of the phone details) checks `useReducedMotion`.

- Opening screenshots rise out of their own Dock icons once each image has loaded. A missing image leaves the icon in place. The `wide`, `narrow` and `DOCK_ICON` widths in `Hero.jsx` must match `index.css`. `DOCK_ORDER` keeps each icon under its screen; new projects go at the end until they are listed.
- Animating `height: auto` makes Framer Motion reset the page scroll while it measures. That cancels any smooth scroll in progress, so `AllApps` skips the phone height animation when an app is opened from outside its section (`visit`).
- Each featured panel plays once when 35% of it is visible (60% for Sator, whose moving app sits lower). Argo's live view starts at the Front Door picture in the camera grid, measured on load, so new Argo screenshots need new shares in `Cameras`. In Sator's panel one app moves from page 2 to page 1: `sator-pages-*` is the screenshot without that app and `sator-tile-69` is the app, so replace both together.
- In the opening and the featured panels, text and buttons do not animate, so nothing waits to be read or tapped.

### Content Management

`src/lib/projects.js` is the only source for project names, text, status, dates and links. `src/lib/labels.js` turns its codes into the words visitors read (`DEPLOYED` becomes "Released"). Copy never names or hints at a film, franchise or director.

Links between our own pages have no `.html`: Cloudflare Pages redirects those addresses.

### App pages and guides

Each file in `src/pages/` is one page, such as `/argo` or `/argo/frigate-notifications-iphone`. The prerender step writes it as plain HTML with no React in the browser, and `vite.config.js` serves the same page in development. A project with a page has `page:` in `projects.js`, which adds the "About" links. `/inceptyon` is a static file in `public/`.

- A page can bring its own layout with `Layout`, and preload extra fonts with `fonts`. `/siren` does: `src/components/SirenPage.jsx`, with its styles (`siren.css`) and one small script (`siren-cover.js`) written into the page, so no other page loads them. Metadata, structured data and the sitemap work the same. Its pictures are in `public/home/siren/`, made from `docs/app-store/panels` in the Siren repo (AVIF in the listed widths, one WebP for older browsers). The opening and the ending are the same scene in pencil and in color, cropped alike: if a crop changes, change its widths and `--p` in `siren.css` too. The Trim Silence chart (`SPEECH`) is measured from the LibriVox recording with the app's own rules, so measure it again if those rules change. The stats and Connections screens come from the Debug build's screenshot mode with sample data.
- `/ithaca` has its own layout too: `src/components/IthacaPage.jsx`, `ithaca.css` and `ithaca-page.js`.
  - Movement follows the scroll in CSS (`animation-timeline`), inside `@supports` and `prefers-reduced-motion: no-preference`. The page must also look finished without it, so check it with reduced motion on. In the opening, the picture and the app's Home are the same film still placed alike, so the picture can shrink into the device.
  - The file checker is radio buttons and CSS `:has()`, with every result in the HTML. Its rules are those of Ithaca 1.0.5 (`StreamResolver.swift` and `docs/playback.md` in the Ithaca repo). Every combination must show exactly one result per row. The Dolby Vision guide states the same rules, so change both.
  - Pictures are in `public/home/ithaca/`. The two Home screens, Pick Something and Downloads come from the 1.0.5 Debug build's screenshot mode with a stand-in Plex server; the other screens and the film art are from `docs/app-store` in the Ithaca repo. Use only films with an open licence, and list each one in `CREDITS`.
- `/argo` has its own layout too: `src/components/ArgoPage.jsx`, `argo.css` and `argo-page.js`.
  - The page is one day at one house: the grounds are the app's own sky colors, from day to night, darkened where small text needs it. The large sentence is the app's (`Conditions.swift` in the Argo repo), so keep its wording.
  - There are many Frigate apps. After the sentence come the alerts, a main feature that most other apps have too, so don't call them rare. Then comes what few apps do: cars coming and going, quiet rules, live video in the alert, the hours. The timeline and talk come after. "Four things most Frigate apps don't do" (`OTHERS`) was checked against other apps' App Store pages, so check again before changing it. Don't write "the only app".
  - Widgets, the Watch app, turning a camera and several servers (Argo 1.1.0) come later on the page. Other Frigate apps have them too, so don't call them rare.
  - The camera picker, the quiet switches and the saved views of the camera that turns are form controls and CSS `:has()`. An alert is quiet only when everything in it is switched on, as in `Rules.swift`. The script runs the timeline and the arrows; without it the five pictures show side by side and the arrows are hidden.
  - The camera that turns is one tall photo behind a 16:9 window. `--x`, `--y` and `--z` in `argo.css` are where it points and its zoom, and the script keeps the window inside the photo.
  - Movement follows the scroll in CSS, with the same rules as `/ithaca`.
  - Pictures are in `public/home/argo/`. The house photos and camera pictures are computer-made samples from `docs/app-store` and `app/DemoSources` in the Argo repo. `door-1`, `door-3`, `door-4` and `door-5` were made for this page from the front door picture. `driveway-left` was made from the driveway picture. The Lock Screen (`wallpaper`, a crop of the pool photo) is drawn in HTML, not a screenshot. The screens come from the 1.0.4 Debug build with its sample cameras; the widgets and the two places come from the 1.1.0 one (Settings, “Add a second sample home”), and the Watch screens are its App Store screenshots. The Home Screen and Lock Screen around the widgets are drawn in HTML. The TODAY strip is cut from the iPad screen and laid over it, so replace both together.
- `/mise` has its own layout too: `src/components/MisePage.jsx`, `mise.css` and `mise-page.js`. Its data text is `sends` in `src/pages/mise.jsx`.
  - The opening is one pile of groceries that sorts itself. `SHELF` holds each item's place in the pile and on the shelf, for wide and narrow windows. The sections are those of the app (`CategoryDictionary.json` in the Mise repo). Short windows, narrow phones and reduced motion get the sorted shelf under the text.
  - Three things to try follow the app's rules: the order of each store (`AisleOrderService.swift`; radio buttons and CSS), the trip (`CockpitView.swift`: limes go to the end only when a later section has a checked item) and What can I make? (`RecipeSearchService.swift`: share of ingredients, 20 percent or less isn't listed). `order` in `SECTIONS` must match the routes in `PLANS`.
  - Learning a store's order works only for the US chains in the app's list. The same goes for store detection by location. The page says so, so keep it there. What it says about location must match `public/mise/privacy.html`.
  - The groceries in `UNUSUAL` aren't in the app's own list, and their sections are what the app's prompt answers. Check both before adding one. The alert on the map says 2 items because the sample trip below it has two on sale.
  - The typed recipe lies on the photo of the card. The positions in `.read` are measured on that photo, so a new photo needs new ones.
  - Pictures are in `public/home/mise/`. The food photos are computer-made samples; groceries and dishes are cut out, with transparent backgrounds. The screens come from the 1.2.6 Debug build with sample data. In samples use whole amounts: 1.2.6 scales "1/2 cup" wrongly.
- `kind: 'app'` has `facts`, `sections` and `questions`. `kind: 'guide'` has an `updated` date. `slug` is the project it belongs to.
- Check every statement against the released version of the app, not `main`. When an app changes its price, requirements or data use, update its page and its support and privacy pages together.
- `src/lib/schema.js` builds the structured data. No ratings or reviews unless they are real and shown on the page.
- `dist/sitemap.xml` and `dist/llms.txt` are generated. A new page appears in the sitemap by itself. Its date there is the last commit to the page's own files (`sources` in `scripts/prerender.js`), so a page built from other files needs them added.
- `public/_headers` sets the security and cache headers, and `public/404.html` makes unknown addresses return 404.

### Support, privacy and terms pages

Hand-written HTML in `public/`, each with its own styles. `docs/legal-pages.md` describes the INCEPTYON ones. The INCEPTYON pages take their icons from `public/home/ui.svg` (Font Awesome, CC BY 4.0) and their font from `public/home/fonts/`.

### Link Preview Images

`scripts/generate-og.js` draws `public/og-studio.png` (the home page) and `public/og/<slug>.png` (one per project) from `projects.js` and the Tailwind colours. `npm run build` runs it first; `npm run og` runs it alone. It draws SVG with resvg, which cannot read WebP or WOFF2, so `sharp` converts the pictures and `scripts/fonts/` holds TTF cuts of Public Sans. The app pages and the support and privacy pages use the per-project images.

### Build Configuration

**Vite** (`vite.config.js`):
- Dev server runs on port 3000 with auto-open
- Uses `@vitejs/plugin-react` for Fast Refresh
- Production builds to `dist/` with automatic optimization
- Configured for SPA with proper asset handling

## Deployment

### Cloudflare Pages (Current)
- **Live site**: https://inceptyon.io
- **Build command**: `npm run build`
- **Output directory**: `dist/`
- **Auto-deployed** on push to main branch
- Global CDN coverage with automatic HTTPS

To deploy a fork:
1. Push to GitHub
2. Connect repo to Cloudflare Pages
3. Set build command: `npm run build`
4. Set output directory: `dist/`

## Important Notes

- **No tests configured** - Add test framework if needed
- **No linting configured** - Add ESLint if code quality checks needed
- **No TypeScript** - Pure JavaScript with JSX
- **No backend** - Static site only, no API routes
- **Contact email and social links**: `About.jsx` (the email is also in `Header.jsx`, `Support.jsx` and `AppDetails.jsx`)
- **Logo**: `public/favicon.svg` is the only source. The header shows it, and `scripts/generate-og.js` draws it into the preview images, `public/apple-touch-icon.png` and `public/inceptyon-labs.png` (search engines)

## Making Changes

### Adding a Project
Add an entry to `src/lib/projects.js` with `kind`, `plain`, `group` and `icon` as well as the older fields. The Dock, the icon wall, the support list and the preview images update themselves.

- `icon`: a 192px square WebP in `public/home/icons/`, with no rounded corners (CSS rounds it).
- `screen` (optional): a 700px-wide WebP in `public/home/screens/` named `<name>-700.webp`, plus a 400px copy named `<name>-400.webp`. Landscape ones are 1200px and 700px wide. Crop out any store caption. Use sample data: no real mail, names, addresses or home folder paths.
- `more` (optional): two more screens in the same format. Phone apps have three in all, so they fill the panel.
- `page` (optional): the address of its page in `src/pages/`.
- `game: true`: for games, so search engines get the right type.
- `credit` (optional): a line under the details for artwork in the screens that is not ours.
- `status: 'COMING-SOON'`: for a project nobody can get yet. It needs no links and sorts to the end of its group.

### Changing the Featured Apps
Edit `src/components/Featured.jsx`. Each panel is laid out by hand; its text and links still come from `projects.js`.

## Package Versions

All dependencies are kept up-to-date:
- React 19.2.3 (latest)
- Vite 7.3.1 (latest)
- Tailwind CSS 3.4.19 (latest stable)
- Framer Motion 12.25.0 (latest)

Run `npm outdated` to check for updates.

## Architecture diagram

`docs/architecture.json` is the Archify spec for the system overview
(browser-side React page components, the visitor-to-Cloudflare Pages load path,
the browser and Pages trust boundaries, and outbound links), with
file:line sources pinned to a commit. If a change adds, removes, or rewires a
top-level component, external service, trust boundary, or the deploy shape,
update the spec after committing it: re-pin `meta.repository.revision` to
that commit, fix the affected nodes, edges, and sources, re-render with the
`archify` skill (`finalize ... --repo-root .`), and commit the spec. Internal
refactors and shifted line numbers don't need it. Rendered HTML goes in
`.archify/` (gitignored).
