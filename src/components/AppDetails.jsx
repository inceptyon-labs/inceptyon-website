import { motion } from 'framer-motion'
import OpeningScreen from './OpeningScreen'
import Screen from './Screen'
import { STATUS, formatDate, helpLinks, linkLabel, platforms } from '../lib/labels'

const LONG = { About: 'Read more', Support: 'Get support', Privacy: 'Privacy policy', Terms: 'Terms' }

const isLandscape = (screen) => screen.width > screen.height

const FRAME = 'rounded-lg shadow-[0_0_0_1px_rgb(20_24_31/0.12)]'

const look = (project, screen) =>
  isLandscape(screen)
    ? { square: true, className: FRAME }
    : { className: project.slug === 'mise' ? 'screen-mise' : '' }

// Whole screens side by side, all as tall as --shot, or smaller if they would not fit.
const Screens = ({ project }) => {
  const { screen, more = [], icon } = project
  if (!screen) {
    return <img src={icon} alt="" width="192" height="192" className="m-auto h-48 w-48 rounded-[22.5%]" />
  }
  return [screen, ...more].map((item, i) => {
    const shared = { ...item, ...look(project, item), sizes: isLandscape(item) ? '44vw' : '13vw' }
    return (
      <div key={item.src} className="min-w-0" style={{ flexBasis: `calc(var(--shot) * ${item.width / item.height})` }}>
        {i === 0 ? (
          <OpeningScreen {...shared} icon={icon} iconSize={0.45} fromTop />
        ) : (
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ type: 'spring', visualDuration: 0.45, bounce: 0.1, delay: 0.12 + i * 0.08 }}
          >
            <Screen {...shared} />
          </motion.div>
        )}
      </div>
    )
  })
}

const AppDetails = ({ project, wide = false, onClose }) => {
  const help = helpLinks(project)
  const { screen } = project
  const beside = screen && !isLandscape(screen)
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
        className="p-5 pb-6 [--shot:clamp(20rem,min(27vw,46svh),36rem)] lg:grid lg:min-h-[calc(var(--shot)+4rem)] lg:grid-cols-2 lg:gap-x-[3vw] lg:px-9 lg:py-8"
      >
        <div className="flex flex-col">
          <h3 className="pr-12 text-[1.75rem] lg:text-[2.5rem]">{project.title}</h3>
          <p className="mt-2.5 max-w-[34rem] leading-normal lg:text-[1.1875rem]">{project.plain}</p>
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
            {!help.some((link) => link.label !== 'About') && (
              <a href={`mailto:hello@inceptyon.io?subject=${encodeURIComponent(project.title)}`} className="link">
                Email us about {project.title}
              </a>
            )}
          </div>

          {!wide && screen && !beside && (
            <div className="mt-5">
              <Screen {...screen} {...look(project, screen)} sizes="92vw" />
            </div>
          )}

          <div className={`mt-5 lg:mt-auto lg:pt-6 ${!wide && beside ? 'grid grid-cols-2 items-start gap-4' : ''}`}>
            <dl className={`grid content-start gap-4 xl:grid-cols-4 ${!wide && beside ? '' : 'grid-cols-2'}`}>
              {facts.map(([term, value]) => (
                <div key={term}>
                  <dt className="text-[0.9375rem] text-muted">{term}</dt>
                  <dd className="font-semibold leading-snug">{value}</dd>
                </div>
              ))}
            </dl>
            {!wide && beside && (
              <div className="w-full max-w-[15rem] justify-self-end">
                <Screen {...screen} {...look(project, screen)} sizes="43vw" />
              </div>
            )}
          </div>
          {project.credit && <p className="mt-4 text-[0.875rem] text-muted">{project.credit}</p>}
        </div>

        {wide && (
          <div className="flex items-center justify-end gap-3 xl:gap-4">
            <Screens project={project} />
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
