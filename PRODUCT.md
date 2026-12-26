# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Primary: app-store users.** They saw or installed one of the studio's apps and come to inceptyon.io to check who makes it, find the studio's other apps, or reach support.

**Secondary:** technical peers and collaborators judging the studio by its shipped work and public repos, and curious visitors arriving from a single project.

## Product Purpose

inceptyon.io is the public site of Inceptyon Labs LLC, an independent software studio in Tampa, Florida. It does three jobs:

1. Shows who is behind an app and what else the studio makes.
2. Sends visitors on to a project's store listing, website or repository.
3. Hosts the support, privacy and terms pages that the studio's App Store and Google Play listings link to.

It succeeds when someone arriving from one app can confirm the maker, find another project, or get help without searching for it.

## Positioning

A catalog, not a roadmap: one small studio's shipped and in-progress work across unrelated fields (wine, mathematics, games, home media, agent tooling), each entry with its real status, dates and links.

Tagline: "Systems for impossible ideas."

## Operating Context

- Visitors often arrive from an App Store or Google Play listing, on a phone, straight to an app's support or privacy page and not the home page.
- App review teams check the support and privacy URLs. Those URLs are entered in store listings, so they must stay live and must not move without a redirect.
- Pages: the React home page (`/`), the INCEPTYON game page with its support, privacy and terms pages, and support and privacy pages for Mise, Argo, Ephemeris, Ithaca and Siren under `public/<app>/`.
- Pushing to `main` deploys to Cloudflare Pages.

## Capabilities and Constraints

- Static site: no backend, accounts, forms or API routes. Contact is by email.
- `hello@inceptyon.io` is the studio address. `support@inceptyon.io` is app support, and the app support pages promise a reply from a real person, usually within a day or two.
- The catalog lives in `src/lib/projects.js`. Entries are numbered oldest to newest and carry a status: CONCEPT, IN-DEVELOPMENT, DEPLOYED or ACTIVE.
- **Catalog rule:** in-development work belongs in the catalog, not only released apps.
- An entry's optional `support`, `privacy` and `terms` links in `src/lib/projects.js` build the footer's App Support list. A new app with a help page needs them set.
- Privacy and support copy makes factual and legal statements about each app. Change it only to match what the app does.
- Terminology: a catalog entry is a "dossier". The game's catalog name is "INCEPTYON: JOVIAN SYSTEM", to separate it from the studio. The public name is "FoodieMerge", although its repository is `foodymerge`.

## Brand Commitments

Fixed:

- Never name or directly reference a film, franchise or director in public copy.
- Dreamheist never appears in the public project set.
- App support and privacy pages match their own app's look, not the studio site's.

Current, open to change:

- `inceptyon-labs-brand-kit-v0.3.md` describes the voice, naming and visual system the studio site uses now. It is the reference for work that extends the site, but it is not binding on a redesign.

## Evidence on Hand

- 18 catalog entries with descriptions, dates, status and links: `src/lib/projects.js`. A plain-language version: `public/llms.txt`.
- Project logos: `public/project-*`. Studio image: `public/studio.png`. Logo explorations: `public/brand-concepts/`.
- Live store listings and project sites linked from the catalog, and public repositories at github.com/inceptyon-labs.
- Established 2024-03-12 (`src/lib/studio.js`).
- The repository has no testimonials, press coverage, user counts, ratings or revenue figures. Do not invent any.

## Product Principles

1. **Someone arriving from an app comes first.** Who made this, what else is there, and how to get help should be quick to find.
2. **The brand may withhold narrative, never meaning.** A visitor who doesn't know the studio's vocabulary must still understand what each project is.
3. **Show the real state of the work.** Status, dates and links are true, including for unfinished projects.
4. **Each app keeps its own identity.** The studio site introduces the apps and does not restyle them.

## Accessibility & Inclusion

- No formal standard has been chosen (open decision).
- Existing behavior to preserve: `prefers-reduced-motion` is honored and live clocks become static, keyboard focus is visible, and status is never shown by color alone.
