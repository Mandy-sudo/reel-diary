// HighlightsSection.jsx: Section 4.
// Movies → "Scenes & Moments" (the moments YOU pick, from data.js `scenes`)
// TV     → "Episodes" (from data.js `episodes`)
// A darker, "screening room" section for contrast with the light ones.

import ShowImage from '../ui/ShowImage.jsx'
import Reveal from '../ui/Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'
import DevNote from './DevNote.jsx'

export default function HighlightsSection({ show, id }) {
  const isTv = show.type === 'tv'
  const items = isTv ? show.episodes : show.scenes

  return (
    <section
      aria-labelledby={`${id}-title`}
      id={id}
      className="on-dark scroll-mt-32 bg-(image:--t-gradient-dark) py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          id={`${id}-title`}
          onDark
          eyebrow={isTv ? 'Episode by episode' : 'Highlights from the film'}
          title={isTv ? 'Episodes' : 'Scenes & Moments'}
        />

        {items.length === 0 && (
          <DevNote className="mt-8 text-t-on-dark">
            {isTv
              ? 'add episodes to the `episodes` list in data.js.'
              : 'add the moments you choose to the `scenes` list in data.js, with stills in images/scenes/.'}
          </DevNote>
        )}

        {/* The first item is shown extra-wide, like a magazine feature */}
        <ol className="mt-12 grid gap-6 md:grid-cols-2">
          {items.map((item, i) => (
            <Reveal as="li" key={i} delay={(i % 2) * 0.1} className={i === 0 ? 'md:col-span-2' : ''}>
              <article className="group relative overflow-hidden rounded-[1.75rem] ring-1 ring-white/10">
                <ShowImage
                  show={show}
                  file={item.image}
                  alt={item.title}
                  className={`w-full transition duration-1000 ease-cinematic group-hover:scale-105 ${
                    i === 0 ? 'aspect-video md:aspect-[21/9]' : 'aspect-video'
                  }`}
                />
                {/* Caption sits over a dark fade at the bottom of the image */}
                <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/85 via-black/50 to-transparent p-6 pt-20 md:p-8 md:pt-24">
                  <p className="font-t-hand text-2xl text-t-on-dark-muted">
                    {isTv ? `Episode ${item.number}` : `Scene ${String(i + 1).padStart(2, '0')}`}
                  </p>
                  <h3 className="font-t-heading text-3xl text-white md:text-4xl">{item.title}</h3>
                  {item.description && (
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/85 md:text-base">{item.description}</p>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
