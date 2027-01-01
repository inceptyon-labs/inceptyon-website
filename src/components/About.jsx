const LINKS = [
  { label: 'hello@inceptyon.io', href: 'mailto:hello@inceptyon.io' },
  { label: 'Our apps on the App Store', href: 'https://apps.apple.com/us/developer/inceptyon-labs-llc/id1844744303' },
  { label: 'inceptyon-labs on GitHub', href: 'https://github.com/inceptyon-labs' },
  { label: '@inceptyonlabs on X', href: 'https://x.com/inceptyonlabs' },
]

const About = () => (
  <section id="about" aria-labelledby="about-title" className="side bg-navy pb-12 pt-16 text-white lg:pb-[4vw] lg:pt-[6.5vw]">
    <p className="font-title text-balance text-[min(9.8vw,5.5rem)] leading-[1.02] text-sun lg:text-[clamp(4rem,8.4vw,11rem)]">
      Systems for impossible ideas.
    </p>
    <div className="mt-10 grid gap-y-10 lg:mt-[4vw] lg:grid-cols-[7fr_4fr] lg:gap-x-[5vw]">
      <div className="max-w-[40rem]">
        <h2 id="about-title" className="text-[1.75rem] lg:text-[2.25rem]">
          Who we are
        </h2>
        <p className="mt-4 text-[1.125rem] lg:text-[1.25rem]">
          Inceptyon Labs is an independent software studio in Tampa, Florida, started in 2024. Some of
          our projects are apps and games for anyone. Others are tools we built for ourselves and then
          shared, such as{' '}
          <a href="https://gargantua.inceptyon.io/" className="underline underline-offset-4 hover:decoration-2">
            Gargantua, a Mac cleaner
          </a>
          . We work on whatever interests us, so the list runs from wine to{' '}
          <a href="https://sequentyol.com/" className="underline underline-offset-4 hover:decoration-2">
            number sequences
          </a>
          .
        </p>
      </div>
      <div>
        <h2 className="text-[1.75rem] lg:text-[2.25rem]">Write to us</h2>
        <ul className="mt-2.5">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="link [overflow-wrap:anywhere] text-[1.125rem] lg:text-[1.25rem]">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
)

export default About
