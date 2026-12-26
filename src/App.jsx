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

// Wide screens show the whole section at once. Phones go straight to the app.
const showApp = (slug) => {
  const wide = window.matchMedia('(min-width: 1024px)').matches
  document.getElementById(wide ? 'apps' : slug)?.scrollIntoView()
}

function App() {
  const [selected, setSelected] = useState(slugFromHash)

  // Keeps the chosen app in the address, so it survives a trip to the store and back.
  const select = useCallback((slug) => {
    setSelected(slug)
    window.history.replaceState(null, '', slug ? `#${slug}` : window.location.pathname)
  }, [])

  const openApp = useCallback((event, slug) => {
    event.preventDefault()
    select(slug)
    showApp(slug)
    document.getElementById(slug)?.focus({ preventScroll: true })
  }, [select])

  useEffect(() => {
    const onHash = () => {
      const slug = slugFromHash()
      if (!slug) return
      setSelected(slug)
      showApp(slug)
    }
    onHash()
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <main>
        <Hero onOpenApp={openApp} />
        <Featured />
        <AllApps selected={selected} onSelect={select} />
        <Support />
        <About />
      </main>
      <Footer />
    </MotionConfig>
  )
}

export default App
