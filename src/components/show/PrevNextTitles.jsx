// PrevNextTitles.jsx: links to the previous and next titles in the diary,
// shown at the very end of a show page. Each card glows in ITS title's own
// theme colour, a little preview of the world you're about to step into.

import { Link } from 'react-router'
import ShowImage from '../ui/ShowImage.jsx'
import { getAdjacentShows, typeLabel } from '../../content/loadShows.js'
import { getTheme } from '../../themes/themes.js'

export default function PrevNextTitles({ show }) {
  const adjacent = getAdjacentShows(show.id)
  if (!adjacent) return null // only one title so far

  return (
    <nav aria-label="More titles" className="mx-auto mt-14 grid max-w-4xl grid-cols-1 gap-4 px-5 text-left sm:grid-cols-2">
      {/* min-w-0 on each card (below): lets a long title shorten with "…"
          instead of stretching the grid wider than a phone screen */}
      <TitleLink target={adjacent.previous} direction="previous" />
      <TitleLink target={adjacent.next} direction="next" />
    </nav>
  )
}

function TitleLink({ target, direction }) {
  const theme = getTheme(target.theme)
  const isNext = direction === 'next'

  return (
    <Link
      to={`/shows/${target.id}`}
      style={{ '--accent': theme.accent }}
      className={`group flex min-w-0 items-center gap-4 rounded-[1.5rem] border border-white/15 bg-black/20 p-3 backdrop-blur transition duration-500 ease-cinematic hover:-translate-y-1 hover:border-(--accent) hover:shadow-[0_20px_50px_-20px_var(--accent)] ${
        isNext ? 'flex-row-reverse text-right' : ''
      }`}
    >
      <ShowImage
        show={target}
        file={target.images.poster}
        alt=""
        label={false}
        className="aspect-[2/3] w-14 shrink-0 rounded-xl transition duration-500 group-hover:scale-105"
      />
      <span className="min-w-0 flex-1">
        <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-t-on-dark/70">
          {isNext ? 'Next title →' : '← Previous title'}
        </span>
        <span className="mt-1 block truncate font-t-heading text-xl text-t-on-dark md:text-2xl">{target.title}</span>
        <span className="block text-sm text-t-on-dark/70">
          {target.year} · {typeLabel(target)}
        </span>
      </span>
    </Link>
  )
}
