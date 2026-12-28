// Pick Something on the Ithaca page. The first time the phone comes into view, the text is typed and the picks follow.
// IthacaPage.jsx puts this script in the page itself. Without it, the finished screen shows from the start.
;(() => {
  const phone = document.querySelector('.pick .device')
  const seen = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return phone.classList.add('wait')
      seen.disconnect()
      if (phone.classList.contains('wait')) phone.classList.replace('wait', 'go')
    },
    { threshold: 0.45 },
  )
  if (matchMedia('(prefers-reduced-motion: no-preference)').matches) seen.observe(phone)
})()
