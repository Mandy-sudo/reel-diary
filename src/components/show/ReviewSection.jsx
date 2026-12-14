// ReviewSection.jsx: Section 6. Your review (from review.md) plus your
// diary details (date watched, favourite quote, mood tags…).
//
// With reviewStyle "letter" (Miracle), the review looks like a handwritten
// letter on lined paper, with a postage stamp: a nod to the film's title.
//
// LIBRARY: react-markdown
// Your review is written in Markdown (plain text with simple formatting,
// like **bold**). <Markdown> turns it into proper HTML: paragraphs, bold,
// quotes. The `components` option lets us style each kind of element.

import { useState } from 'react'
import Markdown from 'react-markdown'
import Reveal from '../ui/Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'
import DevNote from './DevNote.jsx'
import { site } from '../../config/site.js'
import { formatDate } from '../../utils/formatDate.js'

// How each Markdown element looks inside the review
const markdownStyles = {
  p: (props) => <p className="mb-[2.4rem] last:mb-0" {...props} />,
  strong: (props) => <strong className="font-bold text-t-heading" {...props} />,
  em: (props) => <em className="italic" {...props} />,
  blockquote: (props) => (
    <blockquote className="mb-[2.4rem] border-l-4 border-t-accent pl-5 italic text-t-heading" {...props} />
  ),
}

// Lined paper: a thin rose line every 2.4rem, matching the text's line height
const linedPaper = {
  backgroundImage:
    'repeating-linear-gradient(to bottom, transparent 0, transparent calc(2.4rem - 1px), rgb(201 130 139 / 0.22) calc(2.4rem - 1px), rgb(201 130 139 / 0.22) 2.4rem)',
}

// Notebook paper: soft green dots on a 2.4rem grid, matching the line height
const dottedPaper = {
  backgroundImage: 'radial-gradient(circle, rgb(61 102 80 / 0.22) 1.2px, transparent 1.6px)',
  backgroundSize: '1.6rem 2.4rem',
  backgroundPosition: '0 -1.2rem',
}

export default function ReviewSection({ show, theme }) {
  const { diary } = show
  const isLetter = theme.reviewStyle === 'letter'
  const isNotes = theme.reviewStyle === 'notes'
  const paperStyle = isLetter ? linedPaper : isNotes ? dottedPaper : undefined

  // Spoiler guard: if data.js says reviewHasSpoilers: true, the review starts
  // blurred until the reader chooses to see it.
  const hasSpoilerGuard = show.reviewHasSpoilers && show.review !== ''
  const [isRevealed, setIsRevealed] = useState(false)
  const isHidden = hasSpoilerGuard && !isRevealed

  return (
    <section
      aria-labelledby="review-title"
      id="review"
      className="relative scroll-mt-32 overflow-hidden bg-t-bg py-24 md:py-32"
    >
      {/* Soft blurred colour blobs in the background (decorative) */}
      <div aria-hidden="true" className="absolute -left-40 top-20 size-96 rounded-full bg-t-accent/25 blur-3xl" />
      <div aria-hidden="true" className="absolute -right-32 bottom-10 size-80 rounded-full bg-t-heading/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-16">
        <div>
          <SectionHeading id="review-title" eyebrow="Written after the credits" title="My Review" />

          <Reveal delay={0.1}>
            <article
              aria-label={`My review of ${show.title}`}
              className={`relative mt-10 rounded-[2rem] bg-t-surface px-6 py-10 shadow-[0_40px_80px_-40px_rgb(56_40_58/0.45)] md:px-14 md:py-14 ${
                isLetter ? 'md:-rotate-[0.6deg]' : isNotes ? 'md:rotate-[0.4deg]' : ''
              }`}
            >
              {isLetter && <PostageStamp year={show.year} />}
              {isNotes && <OkayStamp />}

              {/* The date you watched it, written at the top like a letter */}
              {diary.watchedOn && (
                <p className="mb-6 pr-20 font-t-hand text-2xl text-t-accent-text">{formatDate(diary.watchedOn)}</p>
              )}

              {/* Big decorative opening quote mark */}
              <span aria-hidden="true" className="block font-t-heading text-8xl leading-[0.5] text-t-accent/60">
                “
              </span>

              {hasSpoilerGuard && (
                <SpoilerToggle isRevealed={isRevealed} onToggle={() => setIsRevealed(!isRevealed)} />
              )}

              <div className="relative mt-4">
                <div
                  id="review-text"
                  className={`font-t-heading text-xl leading-[2.4rem] text-t-text transition duration-700 ease-cinematic md:text-[1.35rem] ${
                    isHidden ? 'pointer-events-none select-none blur-md' : ''
                  }`}
                  style={paperStyle}
                  // While hidden, `inert` makes the blurred text unreachable by
                  // keyboard and screen readers, so it can't be read by accident
                  inert={isHidden}
                >
                  {show.review ? (
                    <Markdown components={markdownStyles}>{show.review}</Markdown>
                  ) : (
                    <DevNote className="font-t-body text-t-heading">
                      write your review in src/content/shows/{show.id}/review.md.
                    </DevNote>
                  )}
                </div>

                {/* Message over the blurred text */}
                {isHidden && (
                  <div className="absolute inset-0 grid place-items-center p-4">
                    <p className="max-w-sm rounded-2xl bg-t-surface/90 px-6 py-4 text-center font-t-body text-sm text-t-text shadow-lg">
                      <span aria-hidden="true" className="mb-1 block text-2xl">🤫</span>
                      This review contains spoilers. Use <strong className="text-t-heading">Show spoilers</strong> above to read it.
                    </p>
                  </div>
                )}
              </div>

              {/* Signature */}
              <p className="mt-10 text-right font-t-hand text-3xl text-t-heading">— {site.ownerName}</p>
            </article>
          </Reveal>
        </div>

        <DiaryDetails show={show} />
      </div>
    </section>
  )
}

// The "Show / Hide spoilers" switch above the review.
// aria-expanded tells screen readers whether the review is currently shown;
// aria-controls says which part of the page the button affects.
function SpoilerToggle({ isRevealed, onToggle }) {
  return (
    <div className="mt-2 flex flex-wrap items-center gap-3 pr-20">
      <span className="rounded-full bg-t-accent/30 px-3 py-1 font-t-body text-xs font-semibold uppercase tracking-[0.15em] text-t-heading">
        Contains spoilers
      </span>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isRevealed}
        aria-controls="review-text"
        className="inline-flex items-center gap-2 rounded-full bg-t-button px-4 py-2 font-t-body text-sm font-semibold text-t-on-button transition hover:-translate-y-0.5 hover:shadow-lg"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          {isRevealed ? (
            <path d="M3 3l18 18M10.6 10.6a2 2 0 0 0 2.8 2.8M9.9 5.1A9.8 9.8 0 0 1 12 5c5 0 9 4.5 10 7a12.6 12.6 0 0 1-3.1 4.2M6.6 6.6C4.3 8 2.7 10.1 2 12c1 2.5 5 7 10 7a9.7 9.7 0 0 0 4.4-1" />
          ) : (
            <>
              <path d="M2 12c1-2.5 5-7 10-7s9 4.5 10 7c-1 2.5-5 7-10 7s-9-4.5-10-7Z" />
              <circle cx="12" cy="12" r="3" />
            </>
          )}
        </svg>
        {isRevealed ? 'Hide spoilers' : 'Show spoilers'}
      </button>
    </div>
  )
}

// A round rubber stamp saying "It's okay", in the notebook's corner
// (decorative: reviewStyle "notes")
function OkayStamp() {
  return (
    <div
      aria-hidden="true"
      className="absolute right-5 top-5 grid size-20 -rotate-12 place-items-center rounded-full border-[3px] border-double border-t-accent text-center text-t-accent-text opacity-80 md:right-8 md:top-8 md:size-24"
    >
      <span className="font-t-hand text-2xl leading-[0.9] md:text-3xl">
        it's
        <br />
        okay
      </span>
      <span className="absolute -bottom-1 text-sm">♥</span>
    </div>
  )
}

// A little postage stamp in the letter's corner (decorative)
function PostageStamp({ year }) {
  return (
    <div aria-hidden="true" className="absolute right-5 top-5 rotate-6 bg-t-surface p-1.5 shadow-md md:right-8 md:top-8">
      <div className="grid size-16 place-items-center border-2 border-dashed border-t-accent bg-(image:--t-gradient-accent) text-t-dark md:size-20">
        {/* simple train icon */}
        <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="1.6">
          <rect x="5" y="3" width="14" height="13" rx="3" />
          <path d="M5 10h14M9 20l-2 2M15 20l2 2M8.5 13h.01M15.5 13h.01" strokeLinecap="round" />
        </svg>
        <span className="font-t-hand text-sm leading-none">{year}</span>
      </div>
    </div>
  )
}

// Your diary details, shown beside (or below) the review
function DiaryDetails({ show }) {
  const { diary } = show

  // [label, value] pairs; empty ones are skipped
  const rows = [
    ['Watched on', formatDate(diary.watchedOn)],
    ['Where', diary.whereWatched],
    ['Times rewatched', diary.rewatchCount != null ? String(diary.rewatchCount) : ''],
    ['Favourite character', diary.favouriteCharacter],
    ['Recommended for', diary.recommendFor],
  ].filter(([, value]) => value)

  const isEmpty = rows.length === 0 && diary.moodTags.length === 0 && !diary.favouriteQuote

  return (
    <Reveal delay={0.2} as="aside" className="lg:pt-32">
      <h3 id="diary-title" className="font-t-heading text-3xl font-semibold text-t-heading">
        Diary details
      </h3>

      {isEmpty && (
        <DevNote className="mt-4 text-t-heading">
          the `diary` section of data.js: date watched, where, rewatches, favourite quote and character, mood tags, who
          you&apos;d recommend it to.
        </DevNote>
      )}

      {diary.favouriteQuote && (
        <figure className="mt-5 rounded-[1.5rem] bg-(image:--t-gradient-dark) p-6 text-t-on-dark">
          <span aria-hidden="true" className="font-t-heading text-6xl leading-[0.4] text-t-on-dark-muted">“</span>
          <blockquote className="font-t-heading text-2xl italic leading-snug">{diary.favouriteQuote}</blockquote>
          <figcaption className="mt-3 font-t-hand text-xl text-t-on-dark-muted">Favourite quote</figcaption>
        </figure>
      )}

      {rows.length > 0 && (
        <dl className="mt-5 divide-y divide-t-border rounded-[1.5rem] border border-t-border bg-t-surface/80 px-5">
          {rows.map(([label, value]) => (
            <div key={label} className="py-3.5">
              <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-t-accent-text">{label}</dt>
              <dd className="mt-1 text-t-text">{value}</dd>
            </div>
          ))}
        </dl>
      )}

      {diary.moodTags.length > 0 && (
        <ul aria-label="Mood tags" className="mt-5 flex flex-wrap gap-2">
          {diary.moodTags.map((tag) => (
            <li key={tag} className="rounded-full bg-(image:--t-gradient-accent) px-4 py-1.5 text-sm font-medium text-t-dark">
              #{tag}
            </li>
          ))}
        </ul>
      )}
    </Reveal>
  )
}
