import { useRef } from 'react'

const LINKS = [
  { label: 'All apps', href: '#apps' },
  { label: 'Support', href: '#support' },
  { label: 'About', href: '#about' },
]

const Header = () => {
  const menu = useRef(null)

  return (
    <header className="side absolute inset-x-0 top-0 z-10 flex flex-wrap items-center justify-between pt-3 text-navy lg:pt-[min(2.4vw,4svh)]">
      <a
        href="/"
        className="inline-flex min-h-[44px] items-center gap-[0.42em] whitespace-nowrap text-[1.375rem] font-bold leading-none max-[359px]:text-[1.1875rem] lg:min-h-[32px] lg:text-[clamp(1.375rem,1.6vw,2rem)]"
      >
        <img src="/favicon.svg" alt="" width="64" height="64" className="h-[1.55em] w-[1.55em]" />
        Inceptyon Labs
      </a>

      <nav aria-label="Main" className="hidden lg:block">
        <ul className="flex gap-5 text-white xl:gap-8">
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
