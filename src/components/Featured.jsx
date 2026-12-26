import Screen from './Screen'
import { getProject } from '../lib/projects'
import { linkLabel, primaryLink } from '../lib/labels'

const HOME = '/home/screens'

const Words = ({ slug, className = '' }) => {
  const project = getProject(slug)
  const link = primaryLink(project)
  return (
    <div className={`relative z-[1] ${className}`}>
      <h3 className="text-[2.25rem] lg:text-[clamp(2.75rem,4vw,5rem)]">{project.title}</h3>
      <p className="mt-3 max-w-[27rem] text-[1.125rem] leading-normal lg:text-[clamp(1.125rem,1.35vw,1.5rem)]">
        {project.plain}
      </p>
      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
        <a href={link.href} aria-label={`${linkLabel(link)}: ${project.title}`} className="btn bg-white text-ink hover:bg-sun">
          {linkLabel(link)}
        </a>
        {project.support && (
          <a href={project.support} aria-label={`Get support for ${project.title}`} className="link">
            Get support
          </a>
        )}
      </div>
    </div>
  )
}

const MOONS = [
  { name: 'io', height: 646, className: 'left-[-14%] top-[2%] w-[62%] lg:left-[36%] lg:top-[-16%] lg:w-[34vw]' },
  { name: 'europa', height: 646, className: 'left-[54%] top-[0%] w-[34%] lg:left-[69%] lg:top-[9%] lg:w-[14vw]' },
  { name: 'ganymede', height: 646, className: 'left-[50%] top-[44%] w-[64%] lg:left-[78%] lg:top-[40%] lg:w-[29vw]' },
  { name: 'callisto', height: 651, className: 'left-[14%] top-[72%] w-[26%] lg:left-[62%] lg:top-[66%] lg:w-[9vw]' },
]

const Featured = () => (
  <section aria-labelledby="featured-title" className="pt-14 lg:pt-0">
    <h2 id="featured-title" className="side pb-5 text-[1.75rem] lg:sr-only">
      A closer look at four
    </h2>
    <div className="features lg:grid lg:grid-cols-12">
      <article className="feature relative overflow-hidden bg-siren text-white lg:col-span-12 lg:h-[46vw]">
        <Words slug="siren" className="p-6 lg:absolute lg:left-[var(--side)] lg:top-1/2 lg:w-[27vw] lg:-translate-y-1/2 lg:p-0" />
        <div className="px-10 lg:contents">
          <Screen
            src={`${HOME}/siren-map-700.webp`}
            width={700}
            height={1521}
            alt="Siren playing A Study in Scarlet, with the story’s chapters drawn as a map"
            sizes="(min-width: 1024px) 21vw, 65vw"
            className="lg:absolute lg:left-[37vw] lg:top-[5vw] lg:!w-[20.5vw]"
          />
          <Screen
            src={`${HOME}/siren-home-700.webp`}
            width={700}
            height={1521}
            alt="Siren’s home screen, ready to resume an audiobook that is 70% done"
            sizes="21vw"
            className="hidden lg:absolute lg:left-[59.5vw] lg:top-[-4vw] lg:block lg:!w-[20.5vw]"
          />
          <Screen
            src={`${HOME}/siren-library-700.webp`}
            width={700}
            height={1521}
            alt="A Siren library of classic audiobooks"
            sizes="21vw"
            className="hidden lg:absolute lg:left-[82vw] lg:top-[9vw] lg:block lg:!w-[20.5vw]"
          />
        </div>
      </article>

      <article className="feature relative overflow-hidden bg-argo text-white lg:col-span-7 lg:h-[max(52vw,36rem)]">
        <Words slug="argo" className="p-6 lg:p-[var(--side)] lg:pb-0" />
        <div className="px-10 lg:contents">
          <Screen
            src={`${HOME}/argo-cameras-667.webp`}
            width={667}
            height={636}
            alt="Six home cameras in Argo: front door, driveway, backyard, pool, side gate and front yard"
            sizes="(min-width: 1024px) 24vw, 70vw"
            square
            className="rounded-[1rem] lg:absolute lg:left-[var(--side)] lg:top-[max(25vw,18rem)] lg:!w-[24vw]"
          />
          <Screen
            src={`${HOME}/argo-live-700.webp`}
            width={700}
            height={1117}
            alt="Live video in Argo of someone at the front door with a parcel"
            sizes="(min-width: 1024px) 22vw, 70vw"
            square
            className="mt-5 rounded-[2rem] lg:absolute lg:left-[31.5vw] lg:top-[max(19vw,17rem)] lg:mt-0 lg:!w-[22vw] lg:rounded-[2.4vw]"
          />
        </div>
      </article>

      <article className="feature relative overflow-hidden bg-mise text-white lg:col-span-5 lg:h-[max(52vw,36rem)]">
        <Words slug="mise" className="p-6 lg:p-[var(--side)] lg:pb-0" />
        <div className="px-10 lg:absolute lg:left-[8vw] lg:top-[max(24vw,16rem)] lg:w-[26vw] lg:px-0">
          <Screen {...getProject('mise').screen} sizes="(min-width: 1024px) 26vw, 65vw" className="screen-mise" />
        </div>
      </article>

      <article className="feature relative overflow-hidden bg-space text-white lg:col-span-12 lg:h-[40vw]">
        <Words slug="inceptyon" className="p-6 lg:absolute lg:left-[var(--side)] lg:top-1/2 lg:w-[30vw] lg:-translate-y-1/2 lg:p-0" />
        <div className="relative aspect-[3/4] lg:static lg:aspect-auto" role="img" aria-label="Four moons from the game: Io, Europa, Ganymede and Callisto">
          {MOONS.map((moon) => (
            <img
              key={moon.name}
              src={`${HOME}/moon-${moon.name}-640.webp`}
              srcSet={`${HOME}/moon-${moon.name}-300.webp 300w, ${HOME}/moon-${moon.name}-640.webp 640w`}
              sizes="(min-width: 1024px) 34vw, 54vw"
              width="640"
              height={moon.height}
              alt=""
              loading="lazy"
              decoding="async"
              className={`absolute h-auto ${moon.className}`}
            />
          ))}
        </div>
      </article>
    </div>
  </section>
)

export default Featured
