import Screen from './Screen'
import { getProject } from '../lib/projects'
import { formatDate, helpLinks, linkLabel } from '../lib/labels'

const GROUND = {
  argo: 'bg-argo',
  siren: 'bg-siren',
  ithaca: 'bg-ithaca',
  mise: 'bg-mise',
  ephemeris: 'bg-ephemeris',
}

const HELP = { Support: 'Get support', Privacy: 'Privacy policy', Terms: 'Terms' }

const LINKS = [
  { label: 'All apps', href: '/#apps' },
  { label: 'Support', href: '/#support' },
  { label: 'About', href: '/#about' },
]

export const Top = () => (
  <header className="side flex flex-wrap items-center justify-between gap-x-6 pt-3 lg:pt-6">
    <a href="/" className="inline-flex min-h-[44px] items-center gap-[0.42em] whitespace-nowrap text-[1.25rem] font-bold leading-none lg:text-[1.5rem]">
      <img src="/favicon.svg" alt="" width="64" height="64" className="h-[1.55em] w-[1.55em]" />
      Inceptyon Labs
    </a>
    <nav aria-label="Main">
      <ul className="flex flex-wrap gap-x-5 xl:gap-x-8">
        {LINKS.map((link) => (
          <li key={link.href}>
            <a href={link.href} className="inline-flex min-h-[44px] items-center font-medium underline-offset-4 hover:underline">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  </header>
)

const Buttons = ({ project }) => (
  <div className="flex flex-wrap gap-3">
    {project.links.map((link) => (
      <a
        key={link.href}
        href={link.href}
        className={`btn ${link.href === project.primary_link ? 'bg-white text-ink hover:bg-sun' : 'border-2 border-white hover:bg-white hover:text-ink'}`}
      >
        {linkLabel(link)}
      </a>
    ))}
  </div>
)

const Help = ({ project }) => (
  <p className="flex flex-wrap gap-x-6">
    {helpLinks(project)
      .filter((link) => link.label !== 'About')
      .map((link) => (
        <a key={link.href} href={link.href} className="link">
          {HELP[link.label]}
        </a>
      ))}
  </p>
)

// The heading stands beside its text from 1024px, and above it on phones.
const Section = ({ title, children }) => (
  <section className="border-t border-ink/15 py-8 lg:grid lg:grid-cols-[4fr_7fr] lg:gap-x-[4vw] lg:py-11">
    <h2 className="text-[1.625rem] lg:text-[2rem]">{title}</h2>
    <div className="page-text mt-3 max-w-[42rem] lg:mt-1">{children}</div>
  </section>
)

const Guides = ({ guides }) => (
  <Section title={guides.length > 1 ? 'Guides' : 'Guide'}>
    <ul>
      {guides.map((guide) => (
        <li key={guide.path}>
          <a href={guide.path}>{guide.heading}</a>
        </li>
      ))}
    </ul>
  </Section>
)

const App = ({ page, project, guides }) => {
  const screens = [project.screen, ...project.more]
  return (
    <>
      <div className={`text-white ${GROUND[page.slug]}`}>
        <Top />
        <div className="side grid gap-y-10 pb-10 pt-8 lg:grid-cols-[6fr_7fr] lg:items-center lg:gap-x-[4vw] lg:pb-16 lg:pt-14">
          <div>
            <img src={project.icon} alt="" width="192" height="192" className="h-20 w-20 rounded-[22.5%] shadow-[0_0_0_1px_rgb(255_255_255/0.18)] lg:h-24 lg:w-24" />
            <h1 className="mt-5 text-[2.5rem] lg:text-[clamp(3rem,4.4vw,5rem)]">{page.heading}</h1>
            <p className="mb-6 mt-4 max-w-[34rem] text-[1.125rem] leading-normal lg:text-[1.25rem]">{page.lead}</p>
            <Buttons project={project} />
            <div className="mt-3">
              <Help project={project} />
            </div>
          </div>
          <div className="grid grid-cols-2 items-start gap-4 sm:grid-cols-3 lg:gap-5">
            {screens.map((screen, i) => (
              <div key={screen.src} className={i === 2 ? 'hidden sm:block' : ''}>
                <Screen
                  {...screen}
                  sizes="(min-width: 1024px) 16vw, (min-width: 640px) 29vw, 43vw"
                  eager={i < 2}
                  className={page.slug === 'mise' ? 'screen-mise' : ''}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <main className="side pb-10 pt-10 lg:pb-16 lg:pt-14">
        <dl className="grid gap-x-[4vw] gap-y-5 pb-9 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(14rem,1fr))] lg:pb-12">
          {page.facts.map(([term, value]) => (
            <div key={term}>
              <dt className="text-muted">{term}</dt>
              <dd className="max-w-[26rem] text-[1.125rem] font-semibold leading-snug">{value}</dd>
            </div>
          ))}
        </dl>
        {page.sections.map((section) => (
          <Section key={section.title} title={section.title}>
            {section.body}
          </Section>
        ))}
        {guides.length > 0 && <Guides guides={guides} />}
        <Section title="Questions">
          {page.questions.map(({ q, a }) => (
            <div key={q} className="[&+&]:mt-7">
              <h3>{q}</h3>
              {a}
            </div>
          ))}
        </Section>
        <Notes page={page} project={project} />
      </main>
    </>
  )
}

const Guide = ({ page, project }) => (
  <>
    <div className={`text-white ${GROUND[page.slug]}`}>
      <Top />
      <div className="side pb-10 pt-8 lg:pb-14 lg:pt-12">
        <p>
          <a href={project.page} className="link">
            {project.title}
          </a>
        </p>
        <h1 className="mt-1 max-w-[56rem] text-[2.25rem] lg:text-[clamp(2.75rem,4vw,4.5rem)]">{page.heading}</h1>
        <p className="mt-4 max-w-[42rem] text-[1.125rem] leading-normal lg:text-[1.25rem]">{page.lead}</p>
        <p className="mt-4">Updated {formatDate(new Date(page.updated))}</p>
      </div>
    </div>
    <main className="side pb-10 pt-8 lg:pb-16 lg:pt-12">
      <div className="page-text max-w-[46rem]">
        {page.sections.map((section) => (
          <section key={section.title} className="[&+&]:mt-10">
            <h2 className="mb-3 text-[1.625rem] lg:text-[2rem]">{section.title}</h2>
            {section.body}
          </section>
        ))}
      </div>
      <aside aria-label={`About ${project.title}`} className="mt-12 flex max-w-[46rem] flex-wrap items-center gap-5 rounded-xl bg-mist p-5 lg:p-7">
        <img src={project.icon} alt="" width="192" height="192" loading="lazy" className="h-20 w-20 rounded-[22.5%]" />
        <div className="min-w-0 flex-1 basis-[16rem]">
          <p className="font-title text-[1.375rem] leading-tight">{project.title}</p>
          <p className="mt-1 leading-normal">{project.plain}</p>
          <a href={project.page} className="link">
            Read more about {project.title}
          </a>
        </div>
      </aside>
      <div className="mt-8">
        <Notes page={page} project={project} />
      </div>
    </main>
  </>
)

const Notes = ({ page, project }) => (
  <div className="max-w-[46rem] text-[0.9375rem] text-muted">
    {page.note && <p>{page.note}</p>}
    {project.credit && page.kind === 'app' && <p className="mt-1">{project.credit}</p>}
  </div>
)

export const Footer = () => (
  <footer className="side flex flex-wrap items-center justify-between gap-x-8 gap-y-1 bg-navy py-6 text-white">
    <p>© {new Date().getFullYear()} Inceptyon Labs LLC</p>
    <nav aria-label="Footer" className="flex flex-wrap gap-x-6">
      <a href="/" className="link !font-normal">Home</a>
      <a href="/#apps" className="link !font-normal">All apps</a>
      <a href="mailto:hello@inceptyon.io" className="link !font-normal">Email us</a>
    </nav>
  </footer>
)

// A page file can bring its own layout, as Siren, Ithaca, Argo and Mise do.
const AppPage = ({ page, guides }) => {
  const project = getProject(page.slug)
  if (page.Layout) return <page.Layout page={page} project={project} guides={guides} />
  return (
    <>
      {page.kind === 'app' ? <App page={page} project={project} guides={guides} /> : <Guide page={page} project={project} />}
      <Footer />
    </>
  )
}

export default AppPage
