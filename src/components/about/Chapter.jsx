// Chapter.jsx: one numbered "chapter" of the About page.
// Desktop: a big outlined number and a sideways label on the left, like a
// film's chapter card (inspired by the sideways titles in your gallery
// reference). Phones: the number and label sit above the content.
//
// Usage:
// <Chapter number="01" label="Hello" title="About me">…content…</Chapter>

import Reveal from '../ui/Reveal.jsx'

export default function Chapter({ number, label, title, id, children }) {
  return (
    <section
      aria-labelledby={id}
      className="mx-auto grid max-w-7xl gap-6 px-5 py-16 md:grid-cols-[8rem_minmax(0,1fr)] md:gap-12 md:px-8 md:py-24"
    >
      {/* Number + sideways label (decorative: the heading below says the same) */}
      <div aria-hidden="true" className="flex items-end gap-4 md:flex-col md:items-start">
        <span className="font-display text-7xl leading-none text-transparent [-webkit-text-stroke:1.5px_var(--color-gold)] md:text-8xl">
          {number}
        </span>
        <span className="pb-2 text-xs font-semibold uppercase tracking-[0.4em] text-gold md:pb-0 md:[writing-mode:vertical-rl]">
          {label}
        </span>
      </div>

      <Reveal>
        <h2 id={id} className="font-display text-5xl leading-none tracking-wide text-cream md:text-7xl">
          {title}
        </h2>
        <div className="mt-8">{children}</div>
      </Reveal>
    </section>
  )
}
