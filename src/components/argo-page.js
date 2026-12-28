// The timeline on the Argo page. ArgoPage.jsx puts this script in the page itself. Without it, the five pictures show
// side by side with their times.
;(() => {
  const recorder = document.querySelector('.recorder')
  const line = recorder.querySelector('.line')
  const range = line.querySelector('input')
  const output = line.querySelector('output')
  const frames = [...recorder.querySelectorAll('.frames li')]
  const show = () => {
    const at = +range.value
    const minutes = 16 + Math.floor(at / 10)
    const time = at === 100 ? 'Live' : `1:${minutes} PM`
    let current = frames[0]
    for (const frame of frames) if (+frame.dataset.from <= at) current = frame
    for (const frame of frames) frame.classList.toggle('on', frame === current)
    output.textContent = time
    range.setAttribute('aria-valuetext', `${time}. ${current.querySelector('img').alt}`)
  }
  line.hidden = false
  recorder.classList.add('ready')
  // The other pictures load once the timeline is near, so a drag never waits for them.
  new IntersectionObserver(
    ([entry], seen) => {
      if (!entry.isIntersecting) return
      seen.disconnect()
      for (const img of recorder.querySelectorAll('.frames img')) img.loading = 'eager'
    },
    { rootMargin: '600px' },
  ).observe(recorder)
  range.addEventListener('input', show)
  range.value = 100
  show()
})()
