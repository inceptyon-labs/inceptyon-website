// The three things to try on the Mise page. MisePage.jsx puts this script in the page itself.
;(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)')
  const $ = (selector, from = document) => from.querySelector(selector)
  const $$ = (selector, from = document) => [...from.querySelectorAll(selector)]

  // Moves elements from where they were to where they are now.
  const slide = (elements, change) => {
    const before = elements.map((el) => !el.hidden && el.getBoundingClientRect())
    change()
    if (still.matches) return
    elements.forEach((el, i) => {
      if (el.hidden) return
      const now = el.getBoundingClientRect()
      if (!before[i]) return el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 250, easing: 'ease-out' })
      const x = before[i].left - now.left
      const y = before[i].top - now.top
      if (x || y) el.animate([{ transform: `translate(${x}px, ${y}px)` }, { transform: 'none' }], { duration: 320, easing: 'cubic-bezier(0.3, 0, 0.1, 1)' })
    })
  }

  // The route is drawn once the plan is in view.
  const walk = $('.walk')
  new IntersectionObserver(
    ([entry], seen) => {
      if (!entry.isIntersecting) return
      seen.disconnect()
      walk.classList.add('go')
    },
    { threshold: 0.5 },
  ).observe($('.floor'))

  // The trip. A checked item leaves its section. Limes belong in Produce, so once anything after Produce is checked they go last.
  const cart = $('.cart')
  const sections = $$('.aisles fieldset')
  const [produce] = sections
  const late = $('.late')
  const limes = $('.limes')
  const reset = $('[type="reset"]', cart)
  const rows = () => $$('.aisles label', cart)
  const count = () => {
    const all = rows()
    const checked = all.filter((row) => $('input', row).checked).length
    const left = all.length - checked
    $('.count b').textContent = $('.live .left b').textContent = left
    $('.count span').textContent = `of ${all.length} left`
    $('.live .checked').textContent = left ? `${checked} of ${all.length} checked` : 'All done — nice trip'
    for (const bar of $$('.trip .bar i')) bar.style.transform = `translateX(${(checked / all.length - 1) * 100}%)`
    reset.hidden = !checked && !limes.disabled
  }
  const tidy = () => {
    for (const section of sections) section.hidden = !$$('label', section).some((row) => !row.hidden)
    $('.aisles .done').hidden = rows().some((row) => !row.hidden)
  }
  cart.addEventListener('change', ({ target }) => {
    count()
    const row = target.closest('label')
    setTimeout(() => {
      if (!target.checked || row.hidden) return
      const visible = rows().filter((other) => !other.hidden)
      const next = visible[visible.indexOf(row) + 1] ?? visible[visible.indexOf(row) - 1]
      const focused = document.activeElement === target
      slide([...sections, ...visible, $('.aisles .done')], () => {
        row.hidden = true
        tidy()
      })
      if (focused) (next ? $('input', next) : reset).focus({ preventScroll: true })
    }, still.matches ? 0 : 280)
  })
  limes.addEventListener('click', () => {
    const passed = sections.slice(1).some((section) => $$('input', section).some((input) => input.checked))
    const row = document.createElement('label')
    row.className = 'added'
    row.innerHTML = '<input type="checkbox" value="Limes"><span><b>Limes</b></span>'
    limes.disabled = true
    limes.textContent = passed ? 'Added at the end' : 'Added to Produce'
    row.hidden = true
    ;(passed ? late : produce).append(row)
    slide([...sections, ...rows()], () => {
      row.hidden = false
      tidy()
    })
    count()
    reset.focus({ preventScroll: true })
  })
  cart.addEventListener('reset', () => {
    setTimeout(() => {
      slide([...sections, ...rows()], () => {
        $('.added')?.remove()
        for (const row of rows()) row.hidden = false
        tidy()
      })
      limes.disabled = false
      limes.textContent = 'Add limes'
      count()
      $('input', cart).focus({ preventScroll: true })
    })
  })
  count()

  // What can I make? The share of each recipe's ingredients you have. 20 percent or less isn't listed.
  const make = $('.make form')
  const found = $('.found')
  const recipes = $$('li', found)
  make.addEventListener('change', () => {
    const have = new Set($$('input:checked', make).map((input) => input.value))
    slide(recipes, () => {
      const match = new Map(recipes.map((li) => [li, Math.floor((li.dataset.has.split(' ').filter((id) => have.has(id)).length * 100) / li.dataset.total)]))
      for (const li of [...recipes].sort((a, b) => match.get(b) - match.get(a))) {
        li.hidden = match.get(li) <= 20
        $('b', li).textContent = `${match.get(li)}%`
        found.append(li)
      }
      $('.none').hidden = recipes.some((li) => !li.hidden)
    })
  })
})()
