import { useRef } from 'react'

const LINKS = [
  { label: 'All apps', href: '#apps' },
  { label: 'Support', href: '#support' },
  { label: 'About', href: '#about' },
]

const Header = () => {
  const menu = useRef(null)

  return (
    <header className="side relative z-10 flex flex-wrap items-center justify-between bg-sun pt-3 text-navy lg:absolute lg:left-0 lg:top-0 lg:block lg:bg-transparent lg:pt-[3.2vw]">
      <a
        href="/"
        className="inline-flex min-h-[44px] items-center text-[1.375rem] font-bold leading-none lg:min-h-[32px] lg:text-[clamp(1.375rem,1.6vw,2rem)]"
      >
        Inceptyon Labs
      </a>

      <nav aria-label="Main" className="hidden lg:block">
        <ul className="mt-3">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="inline-flex min-h-[34px] items-center text-[1.125rem] font-medium underline-offset-4 hover:underline"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <button
        type="button"
        popoverTarget="menu"
        className="-mr-3 inline-flex min-h-[44px] items-center gap-2.5 px-3 text-[1.0625rem] font-semibold lg:hidden"
      >
        Menu
        <svg width="20" height="12" viewBox="0 0 20 12" aria-hidden="true">
          <path d="M0 2h20M0 10h20" stroke="currentColor" strokeWidth="2.25" />
        </svg>
      </button>
      <nav
        id="menu"
        ref={menu}
        popover="auto"
        aria-label="Menu"
        onClick={(event) => event.target.closest('a') && menu.current.hidePopover()}
        className="fixed inset-auto right-3 top-[60px] m-0 w-[min(19rem,calc(100vw-24px))] rounded-lg bg-navy p-2 text-white shadow-xl lg:hidden"
      >
        {[...LINKS, { label: 'Email us', href: 'mailto:hello@inceptyon.io' }].map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="flex min-h-[52px] items-center px-4 text-[1.25rem] font-semibold hover:underline focus-visible:outline-offset-[-3px]"
          >
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  )
}

export default Header
