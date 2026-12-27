import OpeningScreen from './OpeningScreen'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { PROJECT_TOTAL, getProject } from '../lib/projects'

// `wide` and `narrow` are the widths set in index.css, in vw.
const WORKS = [
  { slug: 'ephemeris', className: 'w-main', wide: 24.5, narrow: 54, eager: true },
  { slug: 'foodymerge', className: 'w-a', wide: 19, narrow: 42, eager: true },
  {
    slug: 'mise',
    className: 'w-b',
    wide: 19,
    screen: { src: '/home/screens/mise-recipe-700.webp', width: 700, height: 1559, className: 'screen-mise' },
  },
  { slug: 'unwyned', className: 'w-c', wide: 14 },
  { slug: 'gargantua', className: 'w-d', wide: 21, square: true },
]

const ICON = { wide: 7.4, narrow: 21 }

const Hero = ({ onOpenApp }) => {
  const isWide = useMediaQuery('(min-width: 1024px)')
  return (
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
        {WORKS.map(({ slug, className, wide, narrow = wide, screen, eager, square }, i) => {
          const project = getProject(slug)
          return (
            <a
              key={slug}
              href={`#${slug}`}
              onClick={(event) => onOpenApp(event, slug)}
              aria-label={`${project.title}: ${project.kind.toLowerCase()}`}
              className={className}
            >
              <OpeningScreen
                {...(screen ?? project.screen)}
                alt=""
                sizes={`(min-width: 1024px) ${wide}vw, ${narrow}vw`}
                eager={eager}
                square={square}
                icon={project.icon}
                iconSize={isWide ? ICON.wide / wide : ICON.narrow / narrow}
                delay={0.3 + i * 0.11}
              />
            </a>
          )
        })}
      </div>
    </section>
  )
}

export default Hero
