// The timeline and the camera that turns on the Argo page. ArgoPage.jsx puts this script in the page itself. Without it,
// the five pictures show side by side with their times, and the camera has only its saved views.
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

;(() => {
  const section = document.querySelector('.move')
  const img = section.querySelector('.yard img')
  const views = [...section.querySelectorAll('[name="view"]')]
  const TURN = { up: [0, -1, 0], down: [0, 1, 0], left: [-1, 0, 0], right: [1, 0, 0], in: [0, 0, 1], out: [0, 0, -1] }
  const clamp = (value, low, high) => Math.min(high, Math.max(low, value))
  let x, y, z, move, last, frame, nudge
  // Where the camera points now, also in the middle of a turn to a saved view.
  const read = () => {
    const at = new DOMMatrix(getComputedStyle(img).transform)
    z = at.a
    x = (img.offsetWidth / 2 - at.e) / z / img.offsetWidth
    y = (img.offsetWidth * (9 / 32) - at.f) / z / img.offsetHeight
  }
  const step = (now) => {
    const time = Math.min(now - last, 50) / 1000
    last = now
    z = clamp(z * (1 + move[2] * time * 0.7), 1.05, 3)
    // The part of the photo in view, half as wide and half as tall. It never leaves the photo.
    x = clamp(x + (move[0] * time * 0.34) / z, 0.5 / z, 1 - 0.5 / z)
    y = clamp(y + (move[1] * time * 0.24) / z, 0.1 + 0.1875 / z, 1 - 0.1875 / z)
    img.style.setProperty('--x', x)
    img.style.setProperty('--y', y)
    img.style.setProperty('--z', z)
    frame = requestAnimationFrame(step)
  }
  const stop = () => {
    cancelAnimationFrame(frame)
    clearTimeout(nudge)
    frame = 0
    for (const button of section.querySelectorAll('.held-down')) button.classList.remove('held-down')
  }
  const start = (button) => {
    stop()
    read()
    move = TURN[button.dataset.move]
    last = performance.now()
    section.classList.add('by-hand')
    button.classList.add('held-down')
    for (const view of views) view.checked = false
    frame = requestAnimationFrame(step)
  }
  for (const button of section.querySelectorAll('[data-move]')) {
    button.addEventListener('pointerdown', (event) => {
      if (event.button) return
      button.setPointerCapture(event.pointerId)
      start(button)
    })
    // Pressing one button takes the focus from the last one, so a button only stops its own turn.
    const release = () => button.classList.contains('held-down') && stop()
    for (const end of ['pointerup', 'pointercancel', 'lostpointercapture', 'keyup', 'blur']) button.addEventListener(end, release)
    button.addEventListener('contextmenu', (event) => event.preventDefault())
    button.addEventListener('keydown', (event) => {
      if (event.key !== ' ' && event.key !== 'Enter') return
      event.preventDefault()
      if (!event.repeat) start(button)
    })
    // A click without a pointer or a key, as from VoiceOver, moves it for half a second. The app does the same.
    button.addEventListener('click', (event) => {
      if (event.detail || frame) return
      start(button)
      nudge = setTimeout(stop, 500)
    })
  }
  for (const view of views) {
    view.addEventListener('change', () => {
      stop()
      section.classList.remove('by-hand')
      img.removeAttribute('style')
    })
  }
  for (const group of section.querySelectorAll('.turn, .zoom')) group.hidden = false
})()
