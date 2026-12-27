import { useCallback, useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import Header from './components/Header'
import Hero from './components/Hero'
import Featured from './components/Featured'
import AllApps from './components/AllApps'
import Support from './components/Support'
import About from './components/About'
import Footer from './components/Footer'
import { getProject } from './lib/projects'

const slugFromHash = () => {
  const slug = window.location.hash.slice(1)
  return getProject(slug) ? slug : null
}

// Phones go straight to the app. Wide screens show the section from its heading, or from
// lower down if the details would not fit in the window.
const showApp = (slug) => {
  if (!window.matchMedia('(min-width: 1024px)').matches) {
    document.getElementById(slug)?.scrollIntoView()
    return
  }
  const section = document.getElementById('apps')
  const details = document.getElementById(`${slug}-details`)
  const height = details.getBoundingClientRect().bottom - section.getBoundingClientRect().top
  if (height > window.innerHeight) details.scrollIntoView({ block: 'end' })
  else section.scrollIntoView()
}

function App() {
  const [selected, setSelected] = useState(slugFromHash)
  // Goes up each time an app is opened from outside its section, which needs a scroll to it.
  const [visit, setVisit] = useState(selected ? 1 : 0)

  // Keeps the chosen app in the address, so it survives a trip to the store and back.
  const select = useCallback((slug) => {
    setSelected(slug)
    window.history.replaceState(null, '', slug ? `#${slug}` : window.location.pathname)
  }, [])

  const openApp = useCallback((event, slug) => {
    event.preventDefault()
    select(slug)
    setVisit((n) => n + 1)
    document.getElementById(slug)?.focus({ preventScroll: true })
  }, [select])

  useEffect(() => {
    const onHash = () => {
      const slug = slugFromHash()
      if (!slug) return
      setSelected(slug)
      setVisit((n) => n + 1)
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  useEffect(() => {
    if (visit) showApp(selected)
  }, [visit])

  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <main>
        <Hero onOpenApp={openApp} />
        <Featured />
        <AllApps selected={selected} visit={visit} onSelect={select} />
        <Support />
        <About />
      </main>
      <Footer />
    </MotionConfig>
  )
}

export default App
