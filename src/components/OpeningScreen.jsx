import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import Screen from './Screen'

// A screenshot that opens from its app icon, the way an app opens on a phone.
// It stays an icon until the screenshot has loaded. `iconSize` is the icon's
// width as a share of the screenshot's width. `x` and `y` are motion values that
// hold where the icon starts, if that is not where the screenshot ends up.
const OpeningScreen = ({ icon, iconSize, delay = 0, fromTop = false, x, y, ...screen }) => {
  const still = useReducedMotion()
  const [loaded, setLoaded] = useState(false)
  const [opened, setOpened] = useState(false)
  const box = useRef(null)

  // The screenshot in the prerendered page can finish loading before React is listening.
  useEffect(() => {
    if (box.current.querySelector('img').naturalWidth) setLoaded(true)
  }, [])

  // The first render keeps the icon even for reduced motion, to match the prerendered page.
  useEffect(() => {
    if (still) setOpened(true)
  }, [still])

  const side = Math.min(screen.width, screen.height)
  const across = (side / screen.width) * 100
  const down = (side / screen.height) * 100
  const left = (100 - across) / 2
  const top = fromTop ? 0 : (100 - down) / 2
  const corner = `${across * 0.225}% / ${down * 0.225}%`
  const state = still || loaded ? 'open' : 'icon'

  return (
    <motion.span
      ref={box}
      className="block"
      style={{ x, y, transformOrigin: fromTop ? '50% 0%' : '50% 50%' }}
      initial={still ? false : 'icon'}
      animate={state}
      variants={{
        icon: { scale: (iconSize * 100) / across },
        open: { scale: 1, ...(x && { x: 0, y: 0 }), transition: { type: 'spring', visualDuration: x ? 0.7 : 0.55, bounce: 0.16, delay } },
      }}
    >
      <motion.span
        className="relative block"
        data-open={opened || undefined}
        variants={{
          icon: { clipPath: `inset(${top}% ${left}% ${100 - down - top}% ${left}% round ${corner})` },
          open: {
            clipPath: 'inset(0% 0% 0% 0% round 0% / 0%)',
            transition: { duration: 0.5, ease: [0.3, 0.7, 0.1, 1], delay },
            transitionEnd: { clipPath: 'none' },
          },
        }}
        onAnimationComplete={(name) => name === 'open' && setOpened(true)}
      >
        <Screen {...screen} onLoad={() => setLoaded(true)} />
        {!opened && (
          <motion.img
            src={icon}
            alt=""
            className="absolute"
            style={{ left: `${left}%`, top: `${top}%`, width: `${across}%`, height: `${down}%` }}
            variants={{ icon: { opacity: 1 }, open: { opacity: 0, transition: { duration: 0.2, delay: delay + 0.06 } } }}
          />
        )}
      </motion.span>
    </motion.span>
  )
}

export default OpeningScreen
