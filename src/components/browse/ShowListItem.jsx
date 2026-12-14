// ShowListItem.jsx: one title as a wide row, for the Browse page's list view.
// Shows more detail than a grid card: original title, country, genres,
// date watched and status. A stripe and glow in the title's OWN theme colour
// hint at its world, like ShowCard does.

import { Link } from 'react-router'
import ShowImage from '../ui/ShowImage.jsx'
import StarRating from '../ui/StarRating.jsx'
import { typeLabel } from '../../content/loadShows.js'
import { getTheme } from '../../themes/themes.js'
import { formatDate } from '../../utils/formatDate.js'

export default function ShowListItem({ show }) {
  const theme = getTheme(show.theme)
  const isWatching = show.status === 'watching'

  return (
    <Link
      to={`/shows/${show.id}`}
      style={{ '--accent': theme.accent }}
      className="group relative flex items-center gap-4 overflow-hidden rounded-3xl border border-cream/10 bg-surface p-3 pr-5 transition duration-500 ease-cinematic hover:-translate-y-0.5 hover:border-(--accent) hover:shadow-[0_16px_40px_-18px_var(--accent)] md:gap-6 md:p-4 md:pr-8"
    >
      {/* Theme-coloured stripe on the left edge */}
      <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1 bg-(--accent) opacity-60 transition group-hover:opacity-100" />

      <ShowImage
        show={show}
        file={show.images.poster}
        alt=""
        label={false}
        className="aspect-[2/3] w-16 shrink-0 overflow-hidden rounded-xl transition duration-500 group-hover:scale-[1.03] md:w-20"
      />

      {/* min-w-0 lets long titles wrap instead of pushing the row wider */}
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <h3 className="font-display text-2xl leading-none tracking-wide text-cream transition group-hover:text-gold-light md:text-3xl">
            {show.title}
          </h3>
          {isWatching && (
            <span className="rounded-full border border-gold/60 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-gold">
              Currently watching
            </span>
          )}
        </div>

        <p className="mt-1.5 text-sm text-muted">
          {[show.year, typeLabel(show), show.details.country].filter(Boolean).join(' · ')}
          {show.originalTitle && <span className="hidden sm:inline"> · {show.originalTitle}</span>}
        </p>

        {show.details.genres.length > 0 && (
          <ul aria-label="Genres" className="mt-2.5 hidden flex-wrap gap-1.5 sm:flex">
            {show.details.genres.map((genre) => (
              <li key={genre} className="rounded-full bg-cream/8 px-2.5 py-0.5 text-xs text-cream/80">
                {genre}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Right side: rating + date watched */}
      <div className="hidden shrink-0 flex-col items-end gap-1.5 text-right md:flex">
        {show.rating.overall != null ? (
          <div className="flex items-center gap-2">
            <StarRating value={show.rating.overall} size="sm" />
            <span className="font-display text-2xl leading-none text-gold">{show.rating.overall}</span>
          </div>
        ) : (
          <span className="text-sm text-muted">{isWatching ? 'In progress' : 'Not rated yet'}</span>
        )}
        {show.diary.watchedOn && <span className="text-xs text-muted">Watched {formatDate(show.diary.watchedOn)}</span>}
      </div>

      {/* Phones: just the score, compactly */}
      {show.rating.overall != null && (
        <span className="font-display text-2xl text-gold md:hidden">
          <span className="sr-only">Rated </span>
          {show.rating.overall}
          <span className="text-sm text-muted">/5</span>
        </span>
      )}

      <span aria-hidden="true" className="hidden text-xl text-gold transition group-hover:translate-x-1 md:block">
        →
      </span>
    </Link>
  )
}
