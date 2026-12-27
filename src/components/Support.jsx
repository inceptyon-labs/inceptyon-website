import { PROJECTS } from '../lib/projects'
import { helpLinks } from '../lib/labels'

const withHelp = PROJECTS.filter((p) => p.support || p.privacy || p.terms).sort((a, b) =>
  a.title.localeCompare(b.title, 'en', { sensitivity: 'base' }),
)

const Support = () => (
  <section
    id="support"
    aria-labelledby="support-title"
    className="side bg-sun py-14 text-navy lg:grid lg:grid-cols-[1fr_2fr] xl:grid-cols-[4fr_7fr] lg:gap-x-[5vw] lg:py-[5vw]"
  >
    <div>
      <h2 id="support-title" className="text-[2.25rem] lg:text-[clamp(2.75rem,4vw,5rem)]">
        Get help with an app
      </h2>
      <p className="mt-4 max-w-[27rem] lg:text-[1.1875rem]">
        Each support page has answers to common questions and an address to write to. For anything
        else, email{' '}
        <a href="mailto:hello@inceptyon.io" className="font-semibold underline decoration-2 underline-offset-4 [overflow-wrap:anywhere]">
          hello@inceptyon.io
        </a>
        .
      </p>
    </div>

    <ul className="mt-8 grid grid-cols-1 gap-y-4 lg:mt-1 lg:grid-cols-2 lg:gap-x-[3vw] lg:gap-y-7">
      {withHelp.map((project) => (
        <li key={project.slug} className="flex items-center gap-4 lg:gap-3 xl:gap-4">
          <img
            src={project.icon}
            alt=""
            width="192"
            height="192"
            loading="lazy"
            decoding="async"
            className="h-[64px] w-[64px] flex-none lg:h-[56px] lg:w-[56px] xl:h-[64px] xl:w-[64px] rounded-[22.5%]"
          />
          <div className="min-w-0">
            <h3 className="break-words text-[1.25rem]">{project.title}</h3>
            <div className="flex flex-wrap gap-x-5 lg:gap-x-4 xl:gap-x-5">
              {helpLinks(project).map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  aria-label={link.label === 'About' ? `About ${project.title}` : `${project.title} ${link.label.toLowerCase()}`}
                  className={`inline-flex min-h-[44px] items-center underline underline-offset-[5px] hover:decoration-[3px] ${
                    link.label === 'Support' ? 'font-bold decoration-2' : ''
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </li>
      ))}
    </ul>
  </section>
)

export default Support
