// CharactersSection.jsx: Section 3. One card per character.
// Phones: a sideways-swipe row (CSS scroll-snap). Larger screens: a grid.

import ShowImage from '../ui/ShowImage.jsx'
import Reveal from '../ui/Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'
import DevNote from './DevNote.jsx'

export default function CharactersSection({ show }) {
  return (
    <section
      aria-labelledby="characters-title"
      id="characters"
      className="scroll-mt-32 overflow-hidden bg-(image:--t-gradient-soft) py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading id="characters-title" eyebrow="Who's who" title="Characters" />

        {show.characters.length === 0 && (
          <DevNote className="mt-8 text-t-heading">add characters in data.js.</DevNote>
        )}

        {/* tabIndex={0} lets keyboard users focus the row and scroll it with arrow keys */}
        <ul
          tabIndex={0}
          aria-label="Characters"
          className="-mx-5 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-6 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 lg:grid-cols-5 [scrollbar-width:thin]"
        >
          {show.characters.map((character, i) => (
            <Reveal
              as="li"
              key={character.name}
              delay={i * 0.08}
              className="w-[72%] shrink-0 snap-start sm:w-[45%] md:w-auto"
            >
              <article className="group h-full rounded-[1.75rem] bg-t-surface p-3 shadow-[0_20px_40px_-24px_rgb(56_40_58/0.45)] transition duration-500 ease-cinematic hover:-translate-y-2 hover:shadow-[0_30px_50px_-20px_rgb(201_130_139/0.6)]">
                <div className="overflow-hidden rounded-[1.25rem]">
                  <ShowImage
                    show={show}
                    file={character.image}
                    alt={`${character.actor} as ${character.name}`}
                    className="aspect-[3/4] w-full transition duration-700 ease-cinematic group-hover:scale-105"
                  />
                </div>
                <div className="px-2 pb-3 pt-4">
                  <h3 className="font-t-heading text-2xl font-semibold leading-tight text-t-heading">{character.name}</h3>
                  <p className="mt-0.5 text-sm text-t-accent-text">
                    played by <span className="font-semibold">{character.actor}</span>
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-t-text">{character.description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
