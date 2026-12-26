import { motion } from 'framer-motion'
import Screen from './Screen'
import { PROJECT_TOTAL, getProject } from '../lib/projects'

const WORKS = [
  { slug: 'ephemeris', className: 'w-main', from: 48, sizes: '(min-width: 1024px) 25vw, 54vw', eager: true },
  { slug: 'foodymerge', className: 'w-a', from: 72, sizes: '(min-width: 1024px) 19vw, 42vw', eager: true },
  {
    slug: 'mise',
    className: 'w-b',
    from: 64,
    sizes: '(min-width: 1024px) 19vw, 42vw',
    screen: { src: '/home/screens/mise-recipe-700.webp', width: 700, height: 1559, className: 'screen-mise' },
  },
  { slug: 'unwyned', className: 'w-c', from: -40, sizes: '14vw' },
  { slug: 'gargantua', className: 'w-d', from: -28, sizes: '21vw', square: true },
]

const Hero = ({ onOpenApp }) => (
  <section aria-labelledby="hero-title" className="opening relative overflow-hidden bg-sun text-navy lg:flex lg:flex-col lg:justify-end">
    <div className="side relative z-[1] pt-7 lg:max-w-[60vw] lg:pb-[3.6vw] lg:pt-0">
      <h1 id="hero-title" className="text-[min(11.4vw,5.5rem)] lg:text-[clamp(3.75rem,6.1vw,7.5rem)]">
        <span className="block">{PROJECT_TOTAL} apps, games</span>
        <span className="block">and tools so far</span>
      </h1>
      <p className="mt-4 max-w-[33rem] text-[1.125rem] leading-normal lg:mt-6 lg:text-[clamp(1.125rem,1.4vw,1.625rem)]">
        Inceptyon Labs is a small software studio in Tampa, Florida. We make things for wine lists,
        home cameras, audiobooks and daily puzzles.
      </p>
      <div className="mt-6 flex flex-wrap gap-3 lg:mt-7">
        <a href="#apps" className="btn bg-navy text-white hover:bg-black">
          Find an app
        </a>
        <a href="#support" className="btn border-2 border-navy hover:bg-navy hover:text-white">
          Get support
        </a>
      </div>
    </div>

    <div className="works">
      {WORKS.map(({ slug, className, from, sizes, screen, eager, square }) => {
        const project = getProject(slug)
        return (
          <motion.a
            key={slug}
            href={`#${slug}`}
            onClick={(event) => onOpenApp(event, slug)}
            aria-label={`${project.title}: ${project.kind.toLowerCase()}`}
            className={className}
            initial={{ y: from }}
            animate={{ y: 0 }}
            transition={{ type: 'spring', stiffness: 90, damping: 18 }}
          >
            <Screen {...(screen ?? project.screen)} alt="" sizes={sizes} eager={eager} square={square} />
          </motion.a>
        )
      })}
    </div>
  </section>
)

export default Hero
