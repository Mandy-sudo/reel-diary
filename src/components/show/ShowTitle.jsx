// ShowTitle.jsx: the big title in the hero, styled by the theme.
//
// titleStyle "split-hand" (Miracle): a title with a colon is split in two.
//   "Miracle: Letters to the President" →
//   MIRACLE in a large serif + "Letters to the President" handwritten with
//   a hand-drawn underline, echoing the lettering on the official poster.
// Any other titleStyle: the title is shown in one piece.

export default function ShowTitle({ title, titleStyle }) {
  const colonAt = title.indexOf(':')

  if (titleStyle !== 'split-hand' || colonAt === -1) {
    return (
      <h1 className="font-t-heading text-[clamp(3.5rem,11vw,8rem)] leading-[0.9] text-t-on-dark">
        {title}
      </h1>
    )
  }

  const main = title.slice(0, colonAt)            // "Miracle"
  const sub = title.slice(colonAt + 1).trim()     // "Letters to the President"

  return (
    <h1 className="text-t-on-dark">
      <span className="block font-t-heading text-[clamp(4.5rem,17vw,11rem)] font-light uppercase leading-[0.85] tracking-[0.06em]">
        {main}
      </span>
      {/* Screen readers still hear the colon, so the title reads naturally */}
      <span className="sr-only">: </span>
      <span className="relative mt-2 inline-block font-t-hand text-[clamp(2.25rem,7vw,4rem)] leading-none text-t-on-dark-muted">
        {sub}
        {/* Hand-drawn underline (a slightly wavy SVG line) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 300 12"
          preserveAspectRatio="none"
          className="absolute -bottom-3 left-0 h-3 w-full text-t-on-dark-muted"
        >
          <path d="M2 8 C 60 3, 120 10, 180 6 S 270 4, 298 7" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      </span>
    </h1>
  )
}
