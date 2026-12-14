// ShowCard.jsx: a poster card linking to a title's page.
// Used in the Top rated row and the Browse page's grid view.
//
// On hover/focus: the card lifts, the poster slowly zooms, and a glow
// appears in the title's OWN theme colour, a small hint of its world.

import { Link } from 'react-router'
import ShowImage from '../ui/ShowImage.jsx'
import StarRating from '../ui/StarRating.jsx'
import { typeLabel } from '../../content/loadShows.js'
import { getTheme } from '../../themes/themes.js'

// `rank` is optional: pass a number (1, 2, 3…) to show a big outlined
// rank behind the poster's left edge, as in the Top rated row.
export default function ShowCard({ show, rank }) {
  const theme = getTheme(show.theme)

  return (
    <Link
      to={`/shows/${show.id}`}
      className="group block rounded-2xl"
      // A CSS variable set right here, so the Tailwind classes below can use
      // this title's accent colour: shadow-[…var(--accent)]
      style={{ '--accent': theme.accent }}
    >
      <div className="relative">
        {/* Rank number, tucked behind the poster (decorative: the list is
            already numbered for screen readers) */}
        {rank && (
          <span
            aria-hidden="true"
            className="absolute bottom-0 right-full -mr-5 translate-y-[10%] select-none font-display text-[8rem] leading-[0.8] text-transparent [-webkit-text-stroke:2px_var(--color-gold)] md:text-[10rem]"
          >
            {rank}
          </span>
        )}

        <div className="relative overflow-hidden rounded-2xl ring-1 ring-white/10 transition duration-500 ease-cinematic group-hover:-translate-y-1.5 group-hover:shadow-[0_18px_50px_-12px_var(--accent)] group-hover:ring-(--accent) group-focus-visible:shadow-[0_18px_50px_-12px_var(--accent)]">
          <ShowImage
            show={show}
            file={show.images.poster}
            alt="" // decorative here: the title is written right below
            className="aspect-[2/3] w-full transition duration-700 ease-cinematic group-hover:scale-105"
          />
          {show.status === 'watching' && (
            <span className="absolute left-3 top-3 rounded-full bg-ink/80 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-gold backdrop-blur-sm">
              Watching
            </span>
          )}
        </div>
      </div>

      <div className="mt-4">
        <h3 className="font-display text-2xl leading-none tracking-wide text-cream transition group-hover:text-gold-light">
          {show.title}
        </h3>
        <p className="mt-1.5 text-sm text-muted">
          {show.year} · {typeLabel(show)}
        </p>
        {show.rating?.overall != null && (
          <div className="mt-2 flex items-center gap-2">
            <StarRating value={show.rating.overall} size="sm" />
            <span className="text-sm font-semibold text-gold">{show.rating.overall}</span>
          </div>
        )}
      </div>
    </Link>
  )
}
