// RatingSection.jsx: Section 5. Your Overall score, large, plus the
// five category scores as stars and animated bars.
// Overall is your own score (not an average), so it's shown separately.

import { motion } from 'motion/react'
import StarRating from '../ui/StarRating.jsx'
import Reveal from '../ui/Reveal.jsx'
import DevNote from './DevNote.jsx'

const categories = [
  { key: 'story', label: 'Story' },
  { key: 'characters', label: 'Characters' },
  { key: 'acting', label: 'Acting' },
  { key: 'emotions', label: 'Emotions' },
  { key: 'rewatchability', label: 'Rewatchability' },
]

// Stars in the theme's dark colour on the bright accent background
const starColours = { fillClass: 'text-t-dark', emptyClass: 'text-t-dark/20' }

export default function RatingSection({ show }) {
  const { rating } = show
  const hasOverall = rating.overall != null

  return (
    <section
      aria-labelledby="rating-title"
      id="rating"
      className="scroll-mt-32 bg-(image:--t-gradient-accent) py-24 text-t-dark md:py-32"
    >
      <div className="mx-auto grid max-w-7xl gap-14 px-5 md:grid-cols-2 md:items-center md:px-8">
        <div>
          {/* Heading in the dark theme colour: this section has a bright background */}
          <Reveal>
            <p className="font-t-hand text-2xl md:text-3xl">Out of five stars</p>
            <h2 id="rating-title" className="mt-1 font-t-heading text-5xl font-medium leading-none md:text-7xl">
              My Rating
            </h2>
          </Reveal>

          <Reveal delay={0.15} className="mt-8 flex items-end gap-4">
            <span className="font-t-heading text-[clamp(7rem,22vw,12rem)] font-light leading-[0.8]">
              {hasOverall ? rating.overall : '?'}
            </span>
            <span className="pb-3 font-t-heading text-3xl opacity-80">/ 5</span>
          </Reveal>

          {hasOverall && (
            <Reveal delay={0.25} className="mt-5">
              <StarRating value={rating.overall} size="lg" {...starColours} />
            </Reveal>
          )}

          {!hasOverall && (
            <DevNote className="mt-6">your scores out of 5 (halves allowed) in the `rating` section of data.js.</DevNote>
          )}
        </div>

        {/* Category breakdown */}
        <Reveal delay={0.2}>
          <ul className="space-y-5 rounded-[2rem] bg-white/35 p-6 backdrop-blur-sm md:p-8">
            {categories.map(({ key, label }) => {
              const score = rating[key]
              return (
                <li key={key}>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-t-heading text-2xl font-semibold">{label}</span>
                    {score != null ? (
                      <StarRating value={score} size="sm" {...starColours} />
                    ) : (
                      <span className="text-sm opacity-70">Not rated yet</span>
                    )}
                  </div>
                  {/* Bar that fills to the score when scrolled into view (decorative) */}
                  <div aria-hidden="true" className="mt-2 h-1.5 overflow-hidden rounded-full bg-t-dark/15">
                    <motion.div
                      className="h-full rounded-full bg-t-dark"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${((score ?? 0) / 5) * 100}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
                    />
                  </div>
                </li>
              )
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
