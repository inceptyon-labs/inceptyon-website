const Footer = () => (
  <footer className="side -mt-px flex flex-wrap items-center justify-between gap-x-8 bg-navy pb-6 text-white">
    <p suppressHydrationWarning>© {new Date().getFullYear()} Inceptyon Labs LLC</p>
    <nav aria-label="Footer" className="flex gap-x-6">
      <a href="#apps" className="link !font-normal">All apps</a>
      <a href="#support" className="link !font-normal">Support</a>
    </nav>
  </footer>
)

export default Footer
