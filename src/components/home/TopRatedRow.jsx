// TopRatedRow.jsx: a sideways-scrolling row of your highest-rated titles,
// each with a big outlined rank number ("1", "2", "3"…).
//
// LIBRARY: Embla Carousel (embla-carousel-react)
// Embla handles the hard parts of a sideways row: mouse dragging, touch
// swiping, snapping and momentum. We still write all the HTML and styling.
// useEmblaCarousel() gives us:
//   emblaRef: attach it to the outer "viewport" element
//   emblaApi: an object with methods like scrollNext() and canScrollPrev()

import { useCallback, useEffect, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { motion } from 'motion/react'
import ShowCard from '../shows/ShowCard.jsx'

export default function TopRatedRow({ shows }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: 'start',          // cards line up with the left edge
    dragFree: true,          // free, smooth dragging with momentum
    containScroll: 'trimSnaps', // no empty space at the ends
  })

  // Whether the arrow buttons can be used (greyed out at either end)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(false)

  // REACT IDEA: useCallback
  // Keeps the same function between redraws, so Embla can add and remove
  // it as an event listener reliably.
  const updateButtons = useCallback((api) => {
    setCanPrev(api.canScrollPrev())
    setCanNext(api.canScrollNext())
  }, [])

  // Once Embla is ready, check the buttons and listen for scrolling.
  useEffect(() => {
    if (!emblaApi) return
    // Reading Embla's starting position is syncing with an outside library,
    // which is what effects are for, so this lint rule doesn't apply here.
    // oxlint-disable-next-line react/set-state-in-effect
    updateButtons(emblaApi)
    emblaApi.on('select', updateButtons).on('reInit', updateButtons)
    return () => {
      emblaApi.off('select', updateButtons).off('reInit', updateButtons)
    }
  }, [emblaApi, updateButtons])

  return (
    <section aria-labelledby="top-rated-title" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        {/* Heading row: title on the left, arrows on the right */}
        <div className="flex items-end justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}  // animate when scrolled into view
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-gold">The best of the diary</p>
            <h2 id="top-rated-title" className="mt-2 font-display text-6xl leading-none tracking-wide md:text-8xl">
              Top <span className="text-gold text-glow">Rated</span>
            </h2>
          </motion.div>

          {shows.length > 0 && (
            <div className="flex gap-2">
              <ArrowButton label="Scroll left" disabled={!canPrev} onClick={() => emblaApi?.scrollPrev()}>
                ←
              </ArrowButton>
              <ArrowButton label="Scroll right" disabled={!canNext} onClick={() => emblaApi?.scrollNext()}>
                →
              </ArrowButton>
            </div>
          )}
        </div>
      </div>

      {shows.length === 0 ? (
        // Nothing rated yet
        <div className="mx-auto mt-10 max-w-7xl px-5 md:px-8">
          <p className="rounded-3xl border border-dashed border-gold/30 p-10 text-center text-muted">
            Ratings are on their way. Check back soon.
          </p>
        </div>
      ) : (
        // The Embla "viewport" (emblaRef) hides overflow; the <ol> inside
        // is the "container" that slides. <ol> = an ordered (numbered) list.
        <div ref={emblaRef} className="mt-10 overflow-hidden">
          <ol className="flex gap-2 pl-5 md:pl-[max(2rem,calc((100vw-80rem)/2+2rem))]">
            {shows.map((show, i) => (
              <motion.li
                key={show.id}
                // pl-* leaves room on the left for the rank number
                className="min-w-0 shrink-0 basis-[72%] pl-14 sm:basis-[42%] md:basis-[32%] md:pl-20 lg:basis-[24%]"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <ShowCard show={show} rank={i + 1} />
              </motion.li>
            ))}
          </ol>
        </div>
      )}
    </section>
  )
}

function ArrowButton({ label, disabled, onClick, children }) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="grid size-12 place-items-center rounded-full border border-gold/50 text-xl text-gold transition duration-300 hover:bg-gold hover:text-ink disabled:cursor-not-allowed disabled:border-cream/15 disabled:text-cream/25 disabled:hover:bg-transparent"
    >
      <span aria-hidden="true">{children}</span>
    </button>
  )
}
