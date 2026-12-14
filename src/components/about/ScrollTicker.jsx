// ScrollTicker.jsx: a tilted band of your titles that slides sideways as
// you scroll (inspired by the ticker banner in your panda reference).
//
// It only moves when YOU scroll, never on its own, so it doesn't distract
// anyone (WCAG asks for a pause button on content that moves by itself).
// With "reduce motion" on, it stays still.

import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { shows } from '../../content/loadShows.js'

export default function ScrollTicker() {
  const ref = useRef(null)
  const prefersReducedMotion = useReducedMotion()

  // 0 when the band enters the bottom of the screen, 1 when it leaves the top
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-25%'])

  // Repeat the titles so the band is always full, even with one title
  const titles = shows.map((show) => show.title)
  const items = Array.from({ length: 12 }, (_, i) => titles[i % titles.length])

  return (
    // aria-hidden: purely decorative, the titles are listed on Browse.
    // The outer div clips anything sideways (overflow-x-clip), so the tilted
    // band can be wider than the screen without causing sideways scrolling.
    <div ref={ref} aria-hidden="true" className="my-16 overflow-x-clip py-6 md:my-24">
      <div className="-mx-8 -rotate-2 overflow-hidden border-y border-gold/40 bg-gold py-4">
      <motion.div
        className="flex w-max gap-8 whitespace-nowrap font-display text-3xl tracking-wider text-ink md:text-4xl"
        style={{ x: prefersReducedMotion ? 0 : x }}
      >
        {items.map((title, i) => (
          <span key={i} className="flex items-center gap-8">
            {title} <span className="text-ink/60">✦</span>
          </span>
        ))}
      </motion.div>
      </div>
    </div>
  )
}
