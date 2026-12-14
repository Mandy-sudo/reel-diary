// ShowTitle.jsx: the big title in the hero, styled by the theme.
//
// titleStyle "split-hand" (Miracle): a title with a colon is split in two.
//   "Miracle: Letters to the President" →
//   MIRACLE in a large serif + "Letters to the President" handwritten with
//   a hand-drawn underline, echoing the lettering on the official poster.
// titleStyle "heart-line" (It's Okay, That's Love): the title splits at its
//   comma onto two lines, in a soft serif, with a heartbeat line beneath that
//   draws itself and ends in a small heart.
// Any other titleStyle: the title is shown in one piece.

import { motion, useReducedMotion } from 'motion/react'

function HeartLineTitle({ title }) {
  const prefersReducedMotion = useReducedMotion()
  const commaAt = title.indexOf(',')
  const first = commaAt === -1 ? title : title.slice(0, commaAt + 1) // "It's Okay,"
  const second = commaAt === -1 ? '' : title.slice(commaAt + 1).trim() // "That's Love"

  // MOTION IDEA: pathLength
  // pathLength animates how much of an SVG line is drawn, from 0 (none)
  // to 1 (all of it), so the line looks like it's being drawn by hand.
  const draw = (delay) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { pathLength: 0, opacity: 0 },
          animate: { pathLength: 1, opacity: 1 },
          transition: { duration: 1.6, delay, ease: [0.65, 0, 0.35, 1] },
        }

  return (
    <h1 className="text-t-on-dark">
      <span className="block font-t-heading text-[clamp(3.25rem,10vw,7.5rem)] font-light leading-[0.95]">{first}</span>
      {second && (
        <span className="block font-t-heading text-[clamp(3.25rem,10vw,7.5rem)] font-light italic leading-[0.95] text-[#F2C4B8]">
          {second}
        </span>
      )}

      {/* Heartbeat line ending in a heart (decorative) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 420 60"
        className="mt-4 h-10 w-[min(26rem,85%)] text-t-on-dark-muted md:h-14"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <motion.path {...draw(0.6)} d="M2 34 H120 L134 34 L144 12 L156 52 L168 22 L178 34 H330" />
        <motion.path
          {...draw(1.9)}
          className="text-[#F2C4B8]"
          stroke="currentColor"
          d="M352 26 C 346 14, 330 18, 333 31 C 336 42, 352 50, 352 50 C 352 50, 368 42, 371 31 C 374 18, 358 14, 352 26 Z"
        />
      </svg>
    </h1>
  )
}

export default function ShowTitle({ title, titleStyle }) {
  if (titleStyle === 'heart-line') return <HeartLineTitle title={title} />

  const colonAt = title.indexOf(':')

  if (titleStyle !== 'split-hand' || colonAt === -1) {
    return (
      <h1 className="font-t-heading text-[clamp(3.5rem,11vw,8rem)] leading-[0.9] text-t-on-dark">
        {title}
      </h1>
    )
  }

  const main = title.slice(0, colonAt)            // "Miracle"
  const sub = title.slice(colonAt + 1).trim()     // "Letters to the President"

  return (
    <h1 className="text-t-on-dark">
      <span className="block font-t-heading text-[clamp(4.5rem,17vw,11rem)] font-light uppercase leading-[0.85] tracking-[0.06em]">
        {main}
      </span>
      {/* Screen readers still hear the colon, so the title reads naturally */}
      <span className="sr-only">: </span>
      <span className="relative mt-2 inline-block font-t-hand text-[clamp(2.25rem,7vw,4rem)] leading-none text-t-on-dark-muted">
        {sub}
        {/* Hand-drawn underline (a slightly wavy SVG line) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 300 12"
          preserveAspectRatio="none"
          className="absolute -bottom-3 left-0 h-3 w-full text-t-on-dark-muted"
        >
          <path d="M2 8 C 60 3, 120 10, 180 6 S 270 4, 298 7" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      </span>
    </h1>
  )
}
