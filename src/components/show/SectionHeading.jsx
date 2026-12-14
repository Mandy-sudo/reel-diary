// SectionHeading.jsx: the eyebrow + heading at the top of each show-page
// section, styled by the title's theme (font-t-heading, text-t-heading…).
// `onDark` switches to light text for dark sections.

import Reveal from '../ui/Reveal.jsx'

export default function SectionHeading({ id, eyebrow, title, onDark = false, align = 'left' }) {
  return (
    <Reveal className={align === 'center' ? 'text-center' : ''}>
      <p
        className={`font-t-hand text-2xl md:text-3xl ${onDark ? 'text-t-on-dark-muted' : 'text-t-accent-text'}`}
      >
        {eyebrow}
      </p>
      <h2
        id={id}
        className={`mt-1 font-t-heading text-5xl font-medium leading-none md:text-7xl ${
          onDark ? 'text-t-on-dark' : 'text-t-heading'
        }`}
      >
        {title}
      </h2>
    </Reveal>
  )
}
