import { useLayoutEffect, useRef } from 'react'
import { motion, useMotionValue, useReducedMotion } from 'framer-motion'
import Screen from './Screen'
import { getProject } from '../lib/projects'
import { linkLabel, primaryLink } from '../lib/labels'

const HOME = '/home/screens'

const ARRIVE = { type: 'spring', visualDuration: 0.65, bounce: 0.14 }

const arriveFrom = (away, delay = 0) => ({
  away,
  here: { x: '0%', y: '0%', scale: 1, transition: { ...ARRIVE, delay } },
})

// One panel. Its screens start "away" and move into place the first time it is seen.
const Feature = ({ className, amount = 0.35, children }) => (
  <motion.article
    className={`feature relative overflow-hidden text-white ${className}`}
    initial={useReducedMotion() ? false : 'away'}
    whileInView="here"
    viewport={{ once: true, amount }}
  >
    {children}
  </motion.article>
)

const Words = ({ slug, className = '' }) => {
  const project = getProject(slug)
  const link = primaryLink(project)
  return (
    <div className={`relative z-[1] ${className}`}>
      <h3 className="text-[2.25rem] lg:text-[clamp(2.75rem,4vw,5rem)]">{project.title}</h3>
      <p className="mt-3 max-w-[27rem] text-[1.125rem] leading-normal lg:text-[clamp(1.125rem,1.35vw,1.5rem)]">
        {project.plain}
      </p>
      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
        <a href={link.href} aria-label={`${linkLabel(link)}: ${project.title}`} className="btn bg-white text-ink hover:bg-sun">
          {linkLabel(link)}
        </a>
        {project.support && (
          <a href={project.support} aria-label={`Get support for ${project.title}`} className="link">
            Get support
          </a>
        )}
        {project.page && (
          <a href={project.page} className="link">
            About {project.title}
          </a>
        )}
      </div>
    </div>
  )
}

// Live view opens from the Front Door picture in the camera grid.
// The shares below are where that picture sits in each screenshot.
const Cameras = () => {
  const still = useReducedMotion()
  const grid = useRef(null)
  const live = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const scale = useMotionValue(1)
  const clipPath = useMotionValue('inset(0% 0% 0% 0% round 5% / 3%)')

  useLayoutEffect(() => {
    if (still) return
    const from = grid.current
    const to = live.current
    const size = (0.45 * from.offsetWidth) / to.offsetWidth
    scale.set(size)
    x.set(from.offsetLeft + 0.26 * from.offsetWidth - (to.offsetLeft + 0.5 * to.offsetWidth))
    y.set(from.offsetTop + 0.25 * from.offsetHeight - (to.offsetTop + (0.5 + 0.133 * size) * to.offsetHeight))
    clipPath.set('inset(46% 0% 19% 0% round 5% / 3%)')
  }, [still, x, y, scale, clipPath])

  return (
    <div className="px-10 lg:contents">
      <div ref={grid} className="lg:absolute lg:left-[var(--side)] lg:top-[max(25vw,18rem)] lg:w-[24vw]">
        <Screen
          src={`${HOME}/argo-cameras-667.webp`}
          width={667}
          height={636}
          alt="Six home cameras in Argo: front door, driveway, backyard, pool, side gate and front yard"
          sizes="(min-width: 1024px) 24vw, 70vw"
          square
          className="rounded-[1rem]"
        />
      </div>
      <motion.div
        ref={live}
        className="ml-auto mt-[-38%] w-[62%] lg:absolute lg:left-[31.5vw] lg:top-[max(19vw,17rem)] lg:mt-0 lg:w-[22vw]"
        style={{ x, y, scale, clipPath }}
        variants={{ here: { x: 0, y: 0, scale: 1, clipPath: 'inset(0% 0% 0% 0% round 5% / 3%)', transition: { ...ARRIVE, delay: 0.45 } } }}
      >
        <Screen
          src={`${HOME}/argo-live-700.webp`}
          width={700}
          height={1117}
          alt="Live video in Argo of someone at the front door with a parcel"
          sizes="(min-width: 1024px) 22vw, 44vw"
          square
          className="rounded-[10.9%_/_6.8%]"
        />
      </motion.div>
    </div>
  )
}

// Orbit, the selected app, moves from the end of page 2 to its place on page 1.
// The window is a copy of the screenshot without that app; the shares are where it belongs.
const HomeScreens = () => (
  <motion.div
    className="ml-6 w-[51rem] lg:absolute lg:left-[8vw] lg:top-[max(14vw,11rem)] lg:ml-0 lg:w-[84vw]"
    variants={arriveFrom({ y: '12%' })}
  >
    <div className="relative">
      <Screen
        src={`${HOME}/sator-pages-1800.webp`}
        width={1800}
        height={1085}
        alt="Sator editing three pages of an iPhone Home Screen side by side on a Mac"
        sizes="(min-width: 1024px) 84vw, 816px"
        square
      />
      <motion.img
        src={`${HOME}/sator-tile-69.webp`}
        width="69"
        height="77"
        alt=""
        loading="lazy"
        className="absolute left-[14.889%] top-[39.724%] h-auto w-[3.833%]"
        variants={{
          away: { x: '429%', y: '-93.5%' },
          here: {
            x: '0%',
            y: '0%',
            scale: [1, 1.3, 1.3, 1],
            transition: { ...ARRIVE, delay: 0.75, scale: { duration: 0.85, times: [0, 0.2, 0.65, 1], delay: 0.6 } },
          },
        }}
      />
    </div>
  </motion.div>
)

// The small moons come out from behind Io.
const MOONS = [
  { name: 'io', sizes: '(min-width: 1024px) 34vw, 52vw', height: 646, className: 'z-[1] left-[-14%] top-[2%] w-[62%] lg:left-[36%] lg:top-[-16%] lg:w-[34vw]' },
  { name: 'europa', sizes: '(min-width: 1024px) 14vw, 29vw', away: { x: '-160%', y: '0%', scale: 0.4 }, height: 646, className: 'left-[54%] top-[0%] w-[34%] lg:left-[69%] lg:top-[9%] lg:w-[14vw]' },
  { name: 'ganymede', sizes: '(min-width: 1024px) 29vw, 54vw', away: { x: '-120%', y: '-78%', scale: 0.4 }, height: 646, className: 'left-[50%] top-[44%] w-[64%] lg:left-[78%] lg:top-[40%] lg:w-[29vw]' },
  { name: 'callisto', sizes: '(min-width: 1024px) 9vw, 22vw', away: { x: '-95%', y: '-255%', scale: 0.4 }, height: 651, className: 'left-[14%] top-[72%] w-[26%] lg:left-[62%] lg:top-[66%] lg:w-[9vw]' },
]

const Featured = () => (
  <section aria-labelledby="featured-title" className="pt-14 lg:pt-0">
    <h2 id="featured-title" className="side pb-5 text-[1.75rem] lg:sr-only">
      A closer look at five
    </h2>
    <div className="features lg:grid lg:grid-cols-12">
      <Feature className="bg-siren lg:col-span-12 lg:h-[46vw]">
        <Words slug="siren" className="p-6 lg:absolute lg:left-[var(--side)] lg:top-1/2 lg:w-[27vw] lg:-translate-y-1/2 lg:p-0" />
        <div className="px-10 lg:contents">
          <motion.div className="lg:absolute lg:left-[37vw] lg:top-[5vw] lg:w-[20.5vw] lg:z-[1]" variants={arriveFrom({ y: '14%' })}>
            <Screen
              src={`${HOME}/siren-map-700.webp`}
              width={700}
              height={1521}
              alt="Siren playing A Study in Scarlet, with the story’s chapters drawn as a map"
              sizes="(min-width: 1024px) 21vw, 65vw"
            />
          </motion.div>
          <motion.div className="hidden lg:absolute lg:left-[59.5vw] lg:top-[-4vw] lg:block lg:w-[20.5vw]" variants={arriveFrom({ x: '-110%', y: '34%' }, 0.1)}>
            <Screen
              src={`${HOME}/siren-home-700.webp`}
              width={700}
              height={1521}
              alt="Siren’s home screen, ready to resume an audiobook that is 70% done"
              sizes="21vw"
            />
          </motion.div>
          <motion.div className="hidden lg:absolute lg:left-[82vw] lg:top-[9vw] lg:block lg:w-[20.5vw]" variants={arriveFrom({ x: '-220%', y: '5%' }, 0.16)}>
            <Screen
              src={`${HOME}/siren-library-700.webp`}
              width={700}
              height={1521}
              alt="A Siren library of classic audiobooks"
              sizes="21vw"
            />
          </motion.div>
        </div>
      </Feature>

      <Feature className="bg-argo lg:col-span-7 lg:h-[max(52vw,36rem)]">
        <Words slug="argo" className="p-6 lg:p-[var(--side)] lg:pb-0" />
        <Cameras />
      </Feature>

      <Feature className="bg-mise lg:col-span-5 lg:h-[max(52vw,36rem)]">
        <Words slug="mise" className="p-6 lg:p-[var(--side)] lg:pb-0" />
        <motion.div
          className="px-10 lg:absolute lg:left-[8vw] lg:top-[max(24vw,16rem)] lg:w-[26vw] lg:px-0"
          variants={arriveFrom({ y: '30%' })}
        >
          <Screen {...getProject('mise').screen} sizes="(min-width: 1024px) 26vw, 65vw" className="screen-mise" />
        </motion.div>
      </Feature>

      <Feature className="bg-sator lg:col-span-12 lg:h-[max(54vw,37rem)]" amount={0.6}>
        <Words
          slug="sator"
          className="p-6 lg:grid lg:grid-cols-[auto_minmax(0,1fr)_auto] lg:items-center lg:gap-x-[4vw] lg:px-[var(--side)] lg:pb-0 lg:pt-[3.6vw] lg:[&>*]:mt-0 lg:[&>p]:max-w-[36rem]"
        />
        <HomeScreens />
      </Feature>

      <Feature className="bg-space lg:col-span-12 lg:h-[40vw]">
        <Words slug="inceptyon" className="p-6 lg:absolute lg:left-[var(--side)] lg:top-1/2 lg:w-[30vw] lg:-translate-y-1/2 lg:p-0" />
        <div className="relative aspect-[3/4] lg:static lg:aspect-auto" role="img" aria-label="Four moons from the game: Io, Europa, Ganymede and Callisto">
          {MOONS.map((moon, i) => (
            <motion.img
              key={moon.name}
              src={`${HOME}/moon-${moon.name}-640.webp`}
              srcSet={`${HOME}/moon-${moon.name}-300.webp 300w, ${HOME}/moon-${moon.name}-640.webp 640w`}
              sizes={moon.sizes}
              width="640"
              height={moon.height}
              alt=""
              loading="lazy"
              decoding="async"
              className={`absolute h-auto ${moon.className}`}
              variants={moon.away && arriveFrom(moon.away, i * 0.08)}
            />
          ))}
        </div>
      </Feature>
    </div>
  </section>
)

export default Featured
