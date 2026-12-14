// ShowHero.jsx: Section 1, the full-screen opening of a show page.
// - The background image moves slower than the page as you scroll
//   ("parallax"), which gives a sense of depth.
// - Text fades in line by line.

import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import ShowImage from '../ui/ShowImage.jsx'
import ShowTitle from './ShowTitle.jsx'
import Fireflies from './Fireflies.jsx'
import Dandelions from './Dandelions.jsx'
import { typeLabel } from '../../content/loadShows.js'

const EASE = [0.22, 1, 0.36, 1]
const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: EASE },
})

export default function ShowHero({ show, theme }) {
  const heroRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()

  // MOTION IDEA: useScroll + useTransform
  // useScroll tracks how far the hero has scrolled out of view (0 → 1).
  // useTransform converts that into a movement: 0 → "0%", 1 → "30%".
  // So the image slides down a little as you scroll: the parallax effect.
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])

  const runtimeOrEpisodes = show.details.runtime || show.details.episodeCount

  return (
    <section ref={heroRef} className="on-dark relative isolate flex min-h-[100svh] items-end overflow-hidden bg-t-dark">
      {/* Background image with parallax (switched off for reduced motion) */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{ y: prefersReducedMotion ? 0 : imageY }}
      >
        <ShowImage show={show} file={show.images.hero} alt="" label={false} className="size-full scale-110" />
      </motion.div>

      {/* The theme's overlay gradient keeps the text readable */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-(image:--t-gradient-hero)" />

      {theme.heroEffect === 'fireflies' && <Fireflies />}
      {theme.heroEffect === 'dandelions' && <Dandelions />}

      <div className="mx-auto w-full max-w-7xl px-5 pb-24 pt-36 md:px-8 md:pb-28">
        <motion.p
          {...fadeUp(0.1)}
          className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm font-medium uppercase tracking-[0.25em] text-t-on-dark-muted"
        >
          <span>{show.year}</span>
          <span aria-hidden="true">·</span>
          <span>{typeLabel(show)}</span>
          {runtimeOrEpisodes && (
            <>
              <span aria-hidden="true">·</span>
              <span>{runtimeOrEpisodes}</span>
            </>
          )}
          {show.status === 'watching' && (
            <span className="rounded-full bg-t-on-dark px-3 py-1 tracking-[0.15em] text-t-dark">
              Currently watching
            </span>
          )}
        </motion.p>

        <motion.div {...fadeUp(0.25)} className="mt-5">
          <ShowTitle title={show.title} titleStyle={theme.titleStyle} />
        </motion.div>

        {show.originalTitle && (
          <motion.p {...fadeUp(0.4)} className="mt-6 text-lg text-t-on-dark/80">
            {show.originalTitle}
          </motion.p>
        )}

        {show.tagline && (
          <motion.p {...fadeUp(0.5)} className="mt-4 max-w-xl font-t-heading text-2xl italic text-t-on-dark md:text-3xl">
            “{show.tagline}”
          </motion.p>
        )}

        <motion.div {...fadeUp(0.65)} className="mt-9">
          <a
            href="#about"
            className="inline-flex items-center gap-3 rounded-full bg-t-on-dark px-7 py-3.5 font-semibold text-t-dark shadow-lg transition duration-300 hover:-translate-y-0.5 hover:bg-(image:--t-gradient-accent)"
          >
            Discover the story <span aria-hidden="true">↓</span>
          </a>
        </motion.div>
      </div>

      {/* Little "scroll" cue in the corner (decorative) */}
      <div aria-hidden="true" className="absolute bottom-8 right-6 hidden flex-col items-center gap-2 text-xs uppercase tracking-[0.3em] text-t-on-dark/70 md:flex">
        <span className="[writing-mode:vertical-rl]">Scroll</span>
        <span className="h-10 w-px bg-t-on-dark/50" style={{ animation: 'bob 2.4s ease-in-out infinite' }} />
      </div>
    </section>
  )
}
