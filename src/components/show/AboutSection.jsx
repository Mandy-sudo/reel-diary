// AboutSection.jsx: Section 2. Facts only: poster, synopsis, details.
// (Your opinions live in My Rating and My Review.)

import ShowImage from '../ui/ShowImage.jsx'
import Reveal from '../ui/Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

export default function AboutSection({ show }) {
  const d = show.details
  const isTv = show.type === 'tv'

  // [label, value] pairs. Empty values are skipped below.
  const facts = [
    ['Released', d.releaseDate],
    ['Country', d.country],
    ['Language', d.language],
    [isTv ? 'Episodes' : 'Runtime', isTv ? d.episodeCount : d.runtime],
    [isTv ? 'Created by' : 'Director', d.director],
    ['Writers', d.writers],
  ].filter(([, value]) => value)

  return (
    <section
      aria-labelledby="about-title"
      id="about"
      className="scroll-mt-32 bg-(image:--t-gradient-page) py-24 md:py-32"
    >
      <div className="mx-auto grid max-w-7xl items-start gap-14 px-5 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-20 md:px-8">
        {/* Poster, framed like a photo pinned to a page */}
        <Reveal className="mx-auto w-full max-w-sm md:sticky md:top-36">
          <figure className="-rotate-2 rounded-2xl bg-t-surface p-3 pb-5 shadow-[0_30px_60px_-20px_rgb(56_40_58/0.35)] transition duration-500 hover:rotate-0">
            <ShowImage
              show={show}
              file={show.images.poster}
              alt={`Official poster for ${show.title}`}
              className="aspect-[2/3] w-full rounded-xl"
            />
            {show.originalTitle && (
              <figcaption className="mt-3 text-center font-t-hand text-2xl text-t-accent-text">
                {show.originalTitle}
              </figcaption>
            )}
          </figure>
        </Reveal>

        <div>
          <SectionHeading id="about-title" eyebrow="The story" title={isTv ? 'About the Show' : 'About the Film'} />

          <Reveal delay={0.1} className="mt-8 space-y-5 text-lg leading-relaxed text-t-text">
            {show.synopsis.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </Reveal>

          {/* Genre pills */}
          <Reveal delay={0.15}>
            <ul aria-label="Genres" className="mt-8 flex flex-wrap gap-2">
              {d.genres.map((genre) => (
                <li
                  key={genre}
                  className="rounded-full border border-t-accent bg-t-surface/70 px-4 py-1.5 text-sm font-medium text-t-heading"
                >
                  {genre}
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Details grid. <dl> = description list: <dt> label, <dd> value */}
          <Reveal delay={0.2}>
            <dl className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {facts.map(([label, value]) => (
                <div
                  key={label}
                  className="rounded-2xl border border-t-border bg-t-surface/70 p-4 transition duration-300 hover:-translate-y-0.5 hover:bg-t-surface"
                >
                  <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-t-accent-text">{label}</dt>
                  <dd className="mt-1.5 font-t-heading text-xl leading-snug text-t-heading">{value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
