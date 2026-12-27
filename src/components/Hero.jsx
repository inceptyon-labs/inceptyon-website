import { useLayoutEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useReducedMotion } from 'framer-motion'
import OpeningScreen from './OpeningScreen'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { PROJECTS, getProject } from '../lib/projects'

// `wide` and `narrow` are the widths set in index.css, in vw.
const WORKS = [
  {
    slug: 'mise',
    className: 'w-1',
    wide: 11,
    narrow: 24,
    screen: { src: '/home/screens/mise-list-700.webp', width: 700, height: 1559, className: 'screen-mise' },
  },
  {
    slug: 'argo',
    className: 'w-2',
    wide: 13.5,
    screen: { src: '/home/screens/argo-alerts-700.webp', width: 700, height: 1342 },
  },
  { slug: 'unwyned', className: 'w-3', wide: 15.5 },
  {
    slug: 'siren',
    className: 'w-4',
    wide: 18.5,
    narrow: 31,
    screen: { src: '/home/screens/siren-home-700.webp', width: 700, height: 1521 },
  },
  { slug: 'ephemeris', className: 'w-5', wide: 25, narrow: 46 },
]

const DOCK_ICON = { wide: 3.8, narrow: 14 }

// Each icon sits roughly under its own screen. Projects that are not listed go at the end.
const DOCK_ORDER = {
  wide: ['mise', 'foodymerge', 'ithaca', 'argo', 'gulfcoasthackers', 'sator', 'miller', 'unwyned', 'gargantua', 'sequentyol', 'newman', 'siren', 'tars', 'pasiv', 'tenet', 'lensing', 'ephemeris', 'inceptyon', 'redline'],
  narrow: ['mise', 'siren', 'argo', 'ephemeris', 'foodymerge', 'ithaca', 'inceptyon', 'unwyned', 'sator', 'gargantua', 'sequentyol', 'gulfcoasthackers', 'tars', 'pasiv', 'tenet', 'lensing', 'newman', 'miller', 'redline'],
}

const place = (project, order) => order.indexOf(project.slug) + 1 || order.length + 1

const inDockOrder = (order) => [...PROJECTS].sort((a, b) => place(a, order) - place(b, order))

// The prerendered page lists the icons in phone order, so CSS puts them in place until React does.
const dockPlace = (project) => ({
  '--wide': place(project, DOCK_ORDER.wide),
  '--narrow': place(project, DOCK_ORDER.narrow),
})

// A screenshot that comes up out of its own icon in the Dock.
const DockScreen = ({ work, isWide, delay }) => {
  const { slug, wide, narrow = wide, screen } = work
  const project = getProject(slug)
  const still = useReducedMotion()
  const box = useRef(null)
  // Hidden in the prerendered page, where the place of its Dock icon is not known yet.
  const [placed, setPlaced] = useState(false)
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  useLayoutEffect(() => {
    setPlaced(true)
    const icon = document.getElementById(`dock-${slug}`)
    if (still || !icon || !box.current.offsetWidth) return
    const from = icon.getBoundingClientRect()
    const to = box.current.getBoundingClientRect()
    x.set(from.left + from.width / 2 - (to.left + to.width / 2))
    y.set(from.top - to.top)
  }, [still, slug, x, y])

  return (
    <span ref={box} className={placed ? 'block' : 'invisible block'}>
      <OpeningScreen
        {...(screen ?? project.screen)}
        alt=""
        sizes={`(min-width: 1024px) ${wide}vw, ${narrow}vw`}
        eager
        icon={project.icon}
        iconSize={isWide ? DOCK_ICON.wide / wide : DOCK_ICON.narrow / narrow}
        fromTop
        x={x}
        y={y}
        delay={delay}
      />
    </span>
  )
}

const Hero = ({ onOpenApp }) => {
  const isWide = useMediaQuery('(min-width: 1024px)')
  const still = useReducedMotion()

  const appLink = (slug) => {
    const project = getProject(slug)
    return {
      href: `#${slug}`,
      onClick: (event) => onOpenApp(event, slug),
      'aria-label': `${project.title}: ${project.kind.toLowerCase()}`,
    }
  }

  return (
    <section aria-labelledby="hero-title" className="opening relative isolate overflow-hidden text-navy">
      <div className="side pointer-events-none relative z-[1] pt-[5.25rem] lg:pt-[calc(8.4*var(--u))] [&_a]:pointer-events-auto">
        <h1 id="hero-title" className="text-[min(11.6vw,5.5rem)] lg:text-[calc(5.7*var(--u))]">
          <span className="block">Useful apps,</span>{' '}
          <span className="block">and a few strange ones</span>
        </h1>
        <p className="mt-4 max-w-[31rem] text-pretty text-[1.125rem] leading-normal lg:mt-[calc(1.4*var(--u))] lg:max-w-[max(calc(41*var(--u)),31rem)] lg:text-[max(1.0625rem,calc(1.4*var(--u)))]">
          Inceptyon Labs is a small software studio in Tampa, Florida. Some of our apps help with dinner or
          the front door. One is about life on the moons of a gas giant.
        </p>
        <div className="mt-6 flex flex-wrap gap-3 lg:mt-[calc(1.7*var(--u))]">
          <a href="#apps" className="btn bg-navy text-white hover:bg-black">
            Find an app
          </a>
          <a href="#support" className="btn border-2 border-navy hover:bg-navy hover:text-white">
            Get support
          </a>
        </div>
      </div>

      <div className="works">
        <a {...appLink('inceptyon')} className="moon">
          <motion.img
            src="/home/screens/moon-europa-640.webp"
            srcSet="/home/screens/moon-europa-300.webp 300w, /home/screens/moon-europa-640.webp 640w"
            sizes="(min-width: 1024px) 28vw, 54vw"
            alt=""
            width="640"
            height="646"
            className="block h-auto w-full"
            initial={still ? false : { y: '160%' }}
            animate={{ y: 0 }}
            transition={{ type: 'spring', visualDuration: 1.3, bounce: 0, delay: 0.4 }}
          />
        </a>
        {WORKS.map((work, i) => (isWide || work.narrow) && (
          <a key={work.slug} {...appLink(work.slug)} className={work.className}>
            <DockScreen key={isWide} work={work} isWide={isWide} delay={0.35 + i * 0.12} />
          </a>
        ))}
      </div>

      <nav aria-label="Every app" className="dock">
        <ul>
          {inDockOrder(isWide ? DOCK_ORDER.wide : DOCK_ORDER.narrow).map((project) => (
            <li key={project.slug} style={dockPlace(project)}>
              <a {...appLink(project.slug)} id={`dock-${project.slug}`} aria-label={project.title}>
                <img src={project.icon} alt="" width="192" height="192" />
                <span aria-hidden="true">{project.title}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  )
}

export default Hero
