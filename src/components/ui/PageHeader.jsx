// PageHeader.jsx: the big title block at the top of Browse, About, etc.
// Usage: <PageHeader eyebrow="The collection" title="Browse" intro="…" />

export default function PageHeader({ eyebrow, title, intro }) {
  return (
    <header className="mx-auto max-w-7xl px-5 pb-10 pt-32 md:px-8 md:pt-40">
      {/* "Eyebrow": the small label above a heading */}
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-gold">{eyebrow}</p>
      <h1 className="mt-3 font-display text-7xl leading-[0.9] tracking-wide text-cream md:text-9xl">
        {title}
      </h1>
      {intro && <p className="mt-5 max-w-xl text-lg text-muted">{intro}</p>}
    </header>
  )
}
