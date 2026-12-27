// The cover on the Siren page. Moving the slider moves the ink, the chapter and the time left.
// SirenPage.jsx puts this script in the page itself. Without it, the page shows one fixed place in the book.
;(() => {
  const demo = document.querySelector('.demo')
  const slider = demo.querySelector('input')
  const chapters = JSON.parse(slider.dataset.chapters)
  const total = chapters.reduce((sum, [, seconds]) => sum + seconds, 0)
  const out = (name) => demo.querySelector(`[data-out="${name}"]`)
  const time = (seconds) => `${Math.floor(seconds / 3600)}h ${Math.floor((seconds % 3600) / 60)}m`

  const show = () => {
    const share = slider.value / slider.max
    const at = share * total
    let start = 0
    let i = 0
    while (i < chapters.length - 1 && start + chapters[i][1] <= at) start += chapters[i++][1]
    const chapter = `Chapter ${i + 1}, ${chapters[i][0]}`
    const left = share === 0 ? `Not started, ${time(total)}` : share === 1 ? 'Finished' : `${Math.floor(share * 100)}%, ${time(total - at)} left in book`
    demo.style.setProperty('--p', `${share * 100}%`)
    out('chapter').textContent = chapter
    out('time').textContent = left
    slider.setAttribute('aria-valuetext', `${chapter}. ${left}`)
  }

  let frame
  const stop = () => {
    cancelAnimationFrame(frame)
    seen.disconnect()
  }

  // The first time the cover comes into view, the ink runs from chapter 3 to where the page left it.
  // A cover that is in view from the start stays as it is.
  const end = Number(slider.value)
  let waiting = false
  const seen = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) {
        if (!waiting) {
          waiting = true
          slider.value = 120
          show()
        }
        return
      }
      seen.disconnect()
      if (!waiting) return
      const begin = performance.now()
      const step = (now) => {
        const t = Math.min(1, Math.max(0, (now - begin) / 1600))
        slider.value = 120 + (end - 120) * (t < 0.5 ? 2 * t * t : 1 - 2 * (1 - t) ** 2)
        show()
        if (t < 1) frame = requestAnimationFrame(step)
      }
      frame = requestAnimationFrame(step)
    },
    { threshold: 0.6 },
  )
  if (matchMedia('(prefers-reduced-motion: no-preference)').matches) seen.observe(demo.querySelector('.cover'))

  slider.addEventListener('input', show)
  for (const event of ['pointerdown', 'keydown', 'focus']) slider.addEventListener(event, stop)
  show()
  demo.querySelector('.hold').hidden = false
})()
