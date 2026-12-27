import { Fragment, useEffect, useRef } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import AppDetails from './AppDetails'
import { PROJECTS, getProject } from '../lib/projects'
import { STATUS, UNFINISHED } from '../lib/labels'
import { useMediaQuery } from '../hooks/useMediaQuery'

const isComing = (project) => project.status === 'COMING-SOON'

// Newest first, with the ones nobody can get yet at the end.
const newestFirst = [...PROJECTS].sort(
  (a, b) => isComing(a) - isComing(b) || b.established_on - a.established_on,
)

const newestReleased = newestFirst.find((p) => !UNFINISHED.has(p.status))

const GROUPS = [
  { id: 'phone', title: 'Phone, tablet and TV' },
  { id: 'web', title: 'Web' },
  { id: 'computer', title: 'Computer and developer tools' },
].map((group) => ({ ...group, projects: newestFirst.filter((p) => p.group === group.id) }))

const LG_COLUMNS = {
  phone: 'lg:grid-cols-4',
  web: 'lg:grid-cols-2',
  computer: 'lg:grid-cols-4',
}

const AppIcon = ({ project, open, wide, onClick }) => (
  <li>
    <button
      type="button"
      id={project.slug}
      {...(wide ? { 'aria-pressed': open } : { 'aria-expanded': open })}
      aria-controls={open ? `${project.slug}-details` : undefined}
      aria-describedby={`${project.slug}-plain`}
      onClick={onClick}
      className="group relative flex w-full scroll-mt-4 flex-col items-center rounded-xl px-1 pb-2.5 pt-2.5 text-center lg:min-h-[calc(clamp(68px,5.2vw,112px)+6.1rem)] lg:pb-1.5"
    >
      {open && (
        <motion.span
          layoutId="chosen"
          className="absolute inset-0 -z-10 rounded-xl bg-sun"
          transition={{ type: 'spring', stiffness: 420, damping: 38 }}
        />
      )}
      <img
        src={project.icon}
        alt=""
        width="192"
        height="192"
        loading="lazy"
        decoding="async"
        className="relative h-[72px] w-[72px] rounded-[22.5%] shadow-[0_0_0_1px_rgb(20_24_31/0.1)] transition-transform duration-200 motion-safe:group-hover:-translate-y-1 lg:h-[clamp(68px,5.2vw,112px)] lg:w-[clamp(68px,5.2vw,112px)]"
      />
      <span className="relative mt-2.5 text-[0.9375rem] font-semibold max-[359px]:text-[0.8125rem] leading-tight lg:text-[clamp(0.875rem,1.18vw,1.25rem)]">
        {project.title}
      </span>
      <span className={`relative mt-1 text-[0.875rem] leading-tight lg:max-xl:text-[0.8125rem] ${open ? 'text-ink' : 'text-muted'}`}>
        {project.kind}
      </span>
      {UNFINISHED.has(project.status) && (
        <span className="relative mt-1.5 whitespace-nowrap rounded bg-ink px-1.5 py-1 text-[0.8125rem] font-semibold leading-none text-white lg:max-xl:px-1 lg:max-xl:text-[0.75rem]">
          {STATUS[project.status]}
        </span>
      )}
    </button>
    <p id={`${project.slug}-plain`} hidden>
      {project.plain}
    </p>
  </li>
)

const AllApps = ({ selected, visit, onSelect }) => {
  const wide = useMediaQuery('(min-width: 1024px)')
  const chosenByTap = useRef(false)
  const still = useReducedMotion()

  // Wide screens have room for the details at all times, so one app is always open there.
  const current = selected ?? (wide ? newestReleased.slug : null)
  const project = current && getProject(current)

  const toggle = (slug) => {
    chosenByTap.current = true
    onSelect(!wide && slug === selected ? null : slug)
  }

  const close = () => {
    document.getElementById(selected)?.focus()
    onSelect(null)
  }

  // Bring the details into view if they open below the fold.
  useEffect(() => {
    if (!selected || !chosenByTap.current) return undefined
    chosenByTap.current = false
    const timer = setTimeout(() => document.getElementById(`${selected}-details`)?.scrollIntoView({ block: 'nearest' }), 280)
    return () => clearTimeout(timer)
  }, [selected, wide])

  return (
    <section id="apps" aria-labelledby="apps-title" className="pb-16 pt-14 lg:pb-[4.5vw] lg:pt-[3vw]">
      <div className="side">
        <h2 id="apps-title" className="text-[2.25rem] lg:text-[clamp(2.5rem,3.4vw,4.5rem)]">
          Find your app
        </h2>
        <p className="mt-3 max-w-[38rem] text-muted lg:mt-2 lg:max-w-none">
          They’re all here. Choose one to see what it does, where to get it and how to get help.{' '}
          Unfinished ones are marked.
        </p>
      </div>

      <div
        className="side isolate mt-8 grid gap-y-8 lg:mt-6 lg:grid-cols-[4fr_2fr_4fr] lg:gap-x-[1.6vw]"
        onKeyDown={(event) => event.key === 'Escape' && !wide && selected && close()}
      >
        {GROUPS.map((group) => (
          <div key={group.id}>
            <h3 className="pb-2 text-[1.125rem]">{group.title}</h3>
            {/* Dense flow lets the icons after an open one fill its row, so the details sit under the row. */}
            <ul
              className={`grid grid-flow-row-dense grid-cols-[repeat(auto-fill,minmax(max(5.5rem,26%),1fr))] gap-1 sm:grid-cols-[repeat(auto-fill,minmax(8rem,1fr))] ${LG_COLUMNS[group.id]}`}
            >
              {group.projects.map((p) => (
                <Fragment key={p.slug}>
                  <AppIcon project={p} open={p.slug === current} wide={wide} onClick={() => toggle(p.slug)} />
                  {/* A new key skips the height animation: Motion resets the scroll while it measures, which would cancel the scroll to the app. */}
                  <AnimatePresence key={visit} initial={false}>
                    {!wide && p.slug === selected && (
                      <motion.li
                        className="col-span-full overflow-hidden"
                        initial={{ height: 0 }}
                        animate={{ height: 'auto' }}
                        exit={{ height: 0 }}
                        transition={{ duration: still ? 0 : 0.24, ease: [0.2, 0.7, 0.2, 1] }}
                      >
                        <AppDetails project={p} onClose={close} />
                      </motion.li>
                    )}
                  </AnimatePresence>
                </Fragment>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {wide && (
        <div className="side mt-4">
          <AppDetails project={project} wide />
        </div>
      )}
    </section>
  )
}

export default AllApps
