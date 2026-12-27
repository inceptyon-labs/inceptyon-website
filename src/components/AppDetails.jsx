import { motion } from 'framer-motion'
import OpeningScreen from './OpeningScreen'
import { STATUS, formatDate, helpLinks, linkLabel, platforms } from '../lib/labels'

const LONG = { Support: 'Get support', Privacy: 'Privacy policy', Terms: 'Terms' }

const AppDetails = ({ project, wide = false, onClose }) => {
  const help = helpLinks(project)
  const facts = [
    ['Status', STATUS[project.status]],
    ['Works on', platforms(project)],
    ['Started', formatDate(project.established_on)],
    ['Last updated', formatDate(project.latest_release)],
  ]

  return (
    <div
      id={`${project.slug}-details`}
      role="region"
      aria-label={`${project.title} details`}
      className="relative mb-3 scroll-my-4 overflow-hidden rounded-xl bg-mist lg:mb-0"
    >
      <motion.div
        key={project.slug}
        initial={{ y: 10 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.22, ease: 'easeOut' }}
        className="grid lg:min-h-[20.5rem] lg:grid-cols-[1.35fr_1fr_1fr] lg:gap-x-[4vw]"
      >
        <div className="p-5 lg:py-8 lg:pl-9 lg:pr-0">
          <h3 className="pr-12 text-[1.75rem] lg:text-[2.5rem]">{project.title}</h3>
          <p className="mt-2.5 max-w-[30rem] leading-normal lg:text-[1.1875rem]">{project.plain}</p>
          {project.links.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-2">
              {project.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={`btn !px-3 !text-base lg:!px-6 lg:!text-[1.0625rem] ${
                    link.href === project.primary_link
                      ? 'bg-navy text-white hover:bg-black'
                      : 'border-2 border-navy text-navy hover:bg-navy hover:text-white'
                  }`}
                >
                  {linkLabel(link)}
                </a>
              ))}
            </div>
          )}
          <div className="mt-3 flex flex-wrap gap-x-6">
            {help.map((link) => (
              <a key={link.href} href={link.href} className="link">
                {LONG[link.label]}
              </a>
            ))}
            {help.length === 0 && (
              <a href={`mailto:hello@inceptyon.io?subject=${encodeURIComponent(project.title)}`} className="link">
                Email us about {project.title}
              </a>
            )}
          </div>
        </div>

        <dl className="grid grid-cols-2 content-start gap-x-4 gap-y-4 px-5 pb-6 lg:grid-cols-1 lg:gap-y-3 lg:px-0 lg:py-8">
          {facts.map(([term, value]) => (
            <div key={term}>
              <dt className="text-[0.9375rem] text-muted">{term}</dt>
              <dd className="font-semibold leading-snug">{value}</dd>
            </div>
          ))}
        </dl>

        {wide && (
          <div className="relative">
            {project.screen ? (
              <div className="absolute inset-x-0 top-8 pr-9">
                <OpeningScreen
                  {...project.screen}
                  sizes="24vw"
                  square={project.screen.height < project.screen.width * 1.2}
                  icon={project.icon}
                  iconSize={0.45}
                  fromTop
                />
              </div>
            ) : (
              <img
                src={project.icon}
                alt=""
                width="192"
                height="192"
                className="absolute right-9 top-8 h-48 w-48 rounded-[22.5%]"
              />
            )}
          </div>
        )}
      </motion.div>

      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label={`Close ${project.title} details`}
          className="absolute right-2 top-2 flex h-12 w-12 items-center justify-center"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <path d="M2 2l14 14M16 2L2 16" stroke="currentColor" strokeWidth="2.5" />
          </svg>
        </button>
      )}
    </div>
  )
}

export default AppDetails
