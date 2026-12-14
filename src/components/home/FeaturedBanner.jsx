// FeaturedBanner.jsx: the big rotating spotlight at the top of the Home page.
//
// How it works:
// - `index` (state) says which title is showing.
// - A timer moves to the next title every 7 seconds.
// - The timer stops when the visitor hovers over the banner, moves keyboard
//   focus into it, or presses Pause (required by WCAG for moving content).
// - People with "reduce motion" switched on start with it paused.
// - On phones you can swipe left/right.

import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import ShowImage from '../ui/ShowImage.jsx'
import StarRating from '../ui/StarRating.jsx'
import { typeLabel } from '../../content/loadShows.js'
import { getTheme } from '../../themes/themes.js'

const SLIDE_DURATION = 7000 // milliseconds each title stays on screen
const EASE = [0.22, 1, 0.36, 1] // our "cinematic" easing curve

// MOTION IDEA: Variants
// Variants are named animation states ("hidden", "visible"). A parent can
// tell all its children to animate to "visible", and `staggerChildren`
// makes each child start slightly after the previous one.
const textGroup = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.25 } },
}
const textItem = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
}

export default function FeaturedBanner({ shows }) {
  const prefersReducedMotion = useReducedMotion()

  const [index, setIndex] = useState(0)
  const [isPausedByUser, setIsPausedByUser] = useState(Boolean(prefersReducedMotion))
  const [isHovered, setIsHovered] = useState(false)
  const [hasFocusInside, setHasFocusInside] = useState(false)

  // REACT IDEA: useRef
  // A ref holds a reference to a real HTML element, here the Pause button,
  // so we can check whether that's the element that received focus.
  const pauseButtonRef = useRef(null)

  const count = shows.length
  const canRotate = count > 1
  const isRunning = canRotate && !isPausedByUser && !isHovered && !hasFocusInside
  const show = shows[index]
  const theme = getTheme(show.theme)

  // Go to a slide, wrapping around: after the last comes the first again.
  // (n + count) % count turns -1 into the last index and `count` into 0.
  function goTo(n) {
    setIndex((n + count) % count)
  }

  // The auto-rotate timer. It restarts whenever the slide changes or the
  // banner is paused/resumed. The cleanup cancels the old timer.
  useEffect(() => {
    if (!isRunning) return
    const timer = setTimeout(() => {
      setIndex((current) => (current + 1) % count)
    }, SLIDE_DURATION)
    return () => clearTimeout(timer)
  }, [isRunning, index, count])

  // Pause while keyboard focus is inside, except on the Pause/Play button
  // itself, so pressing "Play" actually resumes the rotation.
  function handleFocus(event) {
    setHasFocusInside(event.target !== pauseButtonRef.current)
  }
  function handleBlur(event) {
    // relatedTarget = where focus is going next. Still inside? Do nothing.
    if (!event.currentTarget.contains(event.relatedTarget)) setHasFocusInside(false)
  }

  // Swipe support: Motion's onPanEnd tells us how far the finger moved.
  function handlePanEnd(event, info) {
    if (!canRotate) return
    if (info.offset.x < -60) goTo(index + 1)
    if (info.offset.x > 60) goTo(index - 1)
  }

  return (
    <motion.section
      aria-roledescription="carousel"
      aria-label="Featured titles"
      className="relative isolate min-h-[88svh] overflow-hidden"
      style={{ touchAction: 'pan-y' }} // vertical scrolling still works on phones
      onPanEnd={handlePanEnd}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={handleFocus}
      onBlur={handleBlur}
    >
      {/* ---------- Background image (cross-fades between titles) ----------
          AnimatePresence lets the old slide fade OUT while the new one fades IN.
          The `key` tells it the slide has changed. */}
      <AnimatePresence initial={false}>
        <motion.div
          key={show.id}
          className="absolute inset-0 -z-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: 'easeInOut' }}
          aria-hidden="true"
        >
          {/* Slow "Ken Burns" zoom: starts slightly zoomed in, eases out */}
          <motion.div
            className="size-full"
            initial={{ scale: 1.12 }}
            animate={{ scale: 1 }}
            transition={{ duration: SLIDE_DURATION / 1000 + 2, ease: 'linear' }}
          >
            <ShowImage show={show} file={show.images.hero} alt="" label={false} className="size-full" />
          </motion.div>

          {/* Dark gradients so the text is always readable (WCAG contrast) */}
          <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/70 to-ink/10" />
          <div className="absolute inset-0 bg-linear-to-r from-ink/90 via-ink/40 to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* ---------- Text + poster ----------
          aria-live="polite": when NOT rotating on its own, screen readers
          announce the new title after Previous/Next is pressed. While it
          rotates automatically we turn that off so it doesn't keep talking. */}
      <div aria-live={isRunning ? 'off' : 'polite'}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={show.id}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${count}: ${show.title}`}
            className="mx-auto grid min-h-[88svh] max-w-7xl items-end gap-12 px-5 pb-40 pt-32 md:grid-cols-[1fr_auto] md:items-center md:px-8 md:pb-28"
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, transition: { duration: 0.35 } }}
            variants={textGroup}
          >
            <div className="max-w-3xl">
              <motion.p variants={textItem} className="flex flex-wrap items-center gap-3 text-sm font-semibold uppercase tracking-[0.25em] text-gold">
                <span className="rounded-full border border-gold/50 px-3 py-1 tracking-[0.2em]">★ Featured</span>
                <span className="text-cream/80">{show.year} · {typeLabel(show)}</span>
                {show.status === 'watching' && (
                  <span className="rounded-full bg-gold px-3 py-1 text-ink">Currently watching</span>
                )}
              </motion.p>

              <motion.h2
                variants={textItem}
                className="mt-5 font-display text-[clamp(3.5rem,11vw,8.5rem)] leading-[0.86] tracking-wide text-cream"
              >
                {show.title}
              </motion.h2>

              {show.originalTitle && (
                <motion.p variants={textItem} className="mt-3 text-lg text-muted">
                  {show.originalTitle}
                </motion.p>
              )}

              {show.tagline && (
                <motion.p variants={textItem} className="mt-5 text-xl italic text-cream/90 md:text-2xl">
                  “{show.tagline}”
                </motion.p>
              )}

              <motion.ul variants={textItem} className="mt-6 flex flex-wrap gap-2" aria-label="Genres">
                {show.details.genres.map((genre) => (
                  <li key={genre} className="rounded-full border border-cream/25 px-4 py-1 text-sm text-cream/90">
                    {genre}
                  </li>
                ))}
              </motion.ul>

              {show.rating?.overall != null && (
                <motion.div variants={textItem} className="mt-6 flex items-center gap-3">
                  <StarRating value={show.rating.overall} size="lg" />
                  <span className="font-display text-3xl text-gold">{show.rating.overall}</span>
                </motion.div>
              )}

              <motion.div variants={textItem} className="mt-8 flex flex-wrap gap-3">
                <Link
                  to={`/shows/${show.id}`}
                  className="rounded-full bg-gold px-7 py-3 font-semibold text-ink transition duration-300 hover:-translate-y-0.5 hover:bg-gold-light hover:glow-gold"
                >
                  Open diary entry
                </Link>
                <Link
                  to="/browse"
                  className="rounded-full border border-cream/30 px-7 py-3 font-semibold text-cream transition duration-300 hover:border-gold hover:text-gold"
                >
                  Browse all
                </Link>
              </motion.div>
            </div>

            {/* Poster: desktop only, tilted, with a glow in the title's own colour */}
            <motion.div
              className="relative hidden w-64 md:block lg:w-80"
              initial={{ opacity: 0, y: 40, rotate: 6 }}
              animate={{ opacity: 1, y: 0, rotate: -2 }}
              transition={{ duration: 1, ease: EASE, delay: 0.3 }}
            >
              <ShowImage
                show={show}
                file={show.images.poster}
                alt={`Poster for ${show.title}`}
                className="aspect-[2/3] w-full rounded-2xl ring-1 ring-white/15"
              />
              {/* the glow sits behind the poster */}
              <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 rounded-2xl blur-3xl"
                style={{ background: theme.accent, opacity: 0.35 }}
              />
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ---------- Controls (only when there's more than one title) ---------- */}
      {canRotate && (
        <div className="absolute inset-x-0 bottom-0 z-10">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 pb-8 md:px-8">
            {/* One segment per title. The active one fills up like a timer. */}
            <ul className="flex flex-1 items-center gap-2">
              {shows.map((item, i) => (
                <li key={item.id} className="max-w-20 flex-1">
                  <button
                    type="button"
                    onClick={() => goTo(i)}
                    aria-label={`Show ${i + 1}: ${item.title}`}
                    aria-current={i === index ? 'true' : undefined}
                    className="group flex h-6 w-full items-center" // 24px tall: easy to tap
                  >
                    <span className="relative h-1 w-full overflow-hidden rounded-full bg-cream/20 transition group-hover:bg-cream/40">
                      {i === index && (
                        <span
                          // A new key restarts the fill animation from zero
                          key={`${index}-${isRunning}`}
                          className="absolute inset-y-0 left-0 rounded-full bg-gold"
                          style={
                            isRunning
                              ? { animation: `progress-fill ${SLIDE_DURATION}ms linear forwards` }
                              : { width: '100%', opacity: 0.6 }
                          }
                        />
                      )}
                    </span>
                  </button>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-2">
              <span className="mr-2 hidden font-display text-xl tracking-widest text-cream/70 sm:block" aria-hidden="true">
                {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
              </span>
              <RoundButton label="Previous title" onClick={() => goTo(index - 1)}>‹</RoundButton>
              <RoundButton
                ref={pauseButtonRef}
                label={isPausedByUser ? 'Play rotation' : 'Pause rotation'}
                onClick={() => setIsPausedByUser(!isPausedByUser)}
              >
                {isPausedByUser ? '▶' : '❚❚'}
              </RoundButton>
              <RoundButton label="Next title" onClick={() => goTo(index + 1)}>›</RoundButton>
            </div>
          </div>
        </div>
      )}
    </motion.section>
  )
}

// A small round icon button used for the banner controls.
// In React 19, `ref` can be passed like any other prop.
function RoundButton({ label, onClick, children, ref }) {
  return (
    <button
      ref={ref}
      type="button"
      onClick={onClick}
      aria-label={label}
      className="grid size-11 place-items-center rounded-full border border-cream/30 bg-ink/40 text-lg text-cream backdrop-blur-sm transition duration-300 hover:border-gold hover:text-gold"
    >
      <span aria-hidden="true">{children}</span>
    </button>
  )
}
