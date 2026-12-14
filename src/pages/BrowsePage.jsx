// BrowsePage.jsx: every title, with live search, filters, sorting and a
// grid/list toggle ("/browse").
//
// NEW IDEA: keeping state in the URL with useSearchParams.
// Instead of useState, the current search and filters live in the address
// bar, e.g. /browse?genre=Drama&sort=rating. That means:
//   - a filtered view can be bookmarked or shared as a link
//   - the browser's Back button returns to the filters you had
//   - coming back from a show page restores exactly what you were looking at
// useSearchParams works like useState: it gives the current value and a
// function to change it, and changing it re-renders the page.
//
// The results are simply recalculated on every render. With up to a few
// hundred titles this takes well under a millisecond, so no caching is needed.

import { useSearchParams } from 'react-router'
import { AnimatePresence, motion } from 'motion/react'
import PageTransition from '../components/ui/PageTransition.jsx'
import BrowseToolbar from '../components/browse/BrowseToolbar.jsx'
import BrowseResults from '../components/browse/BrowseResults.jsx'
import { shows } from '../content/loadShows.js'
import { filterShows, sortShows, getGenres, getCountries } from '../content/browse.js'

// What each setting is when it isn't in the URL
const defaults = { query: '', type: 'all', genre: '', country: '', sort: 'watched', view: 'grid' }
// The URL uses short, readable names: ?q=miracle instead of ?query=miracle
const urlNames = { query: 'q', type: 'type', genre: 'genre', country: 'country', sort: 'sort', view: 'view' }

// Calculated once: these lists only change when you add a title (and the
// page reloads then anyway)
const genres = getGenres(shows)
const countries = getCountries(shows)

export default function BrowsePage() {
  const [searchParams, setSearchParams] = useSearchParams()

  // Read every setting from the URL, falling back to its default
  const filters = Object.fromEntries(
    Object.entries(urlNames).map(([name, urlName]) => [name, searchParams.get(urlName) ?? defaults[name]]),
  )

  function setFilter(name, value) {
    // Copy the current URL settings, change one, and save them back
    const next = new URLSearchParams(searchParams)
    if (value === defaults[name]) {
      next.delete(urlNames[name]) // keep the URL tidy: defaults aren't written
    } else {
      next.set(urlNames[name], value)
    }
    // replace: true → typing in the search box doesn't add one history
    // entry per letter, so Back still goes to the previous page
    setSearchParams(next, { replace: true, preventScrollReset: true })
  }

  function clearFilters() {
    // Remove the search and filters, but keep the sort order and view (grid/list)
    const next = new URLSearchParams(searchParams)
    for (const name of ['query', 'type', 'genre', 'country']) next.delete(urlNames[name])
    setSearchParams(next, { replace: true, preventScrollReset: true })
  }

  const results = sortShows(filterShows(shows, filters), filters.sort)

  const isFiltered =
    filters.query !== '' || filters.type !== 'all' || filters.genre !== '' || filters.country !== ''

  return (
    <PageTransition>
      <title>Browse · REEL DIARY</title>

      {/* ---------- Header ---------- */}
      <header className="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-6 px-5 pb-10 pt-32 md:px-8 md:pt-40">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-gold">The collection</p>
          <h1 className="mt-3 font-display text-7xl leading-[0.9] tracking-wide text-cream md:text-9xl">
            Bro<span className="text-gold text-glow">wse</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-muted">Every movie and TV show in the diary.</p>
        </div>

        {/* Total, as a big outlined number */}
        <p className="flex items-end gap-3">
          <span className="font-display text-8xl leading-[0.8] text-transparent [-webkit-text-stroke:1.5px_var(--color-gold)] md:text-9xl">
            {String(shows.length).padStart(2, '0')}
          </span>
          <span className="pb-1 text-xs font-semibold uppercase tracking-[0.3em] text-muted">
            {shows.length === 1 ? 'title' : 'titles'}
            <br />
            in the diary
          </span>
        </p>
      </header>

      <div className="mx-auto max-w-7xl px-5 pb-16 md:px-8">
        {/* Search is the page's main task, so the toolbar gets a landmark */}
        <search aria-label="Search and filter titles">
          <BrowseToolbar filters={filters} setFilter={setFilter} genres={genres} countries={countries} />
        </search>

        {/* ---------- Result count ---------- */}
        <div className="mt-8 flex min-h-10 flex-wrap items-center justify-between gap-3">
          {/* aria-live="polite": screen readers announce the new count after
              each change, so non-sighted users know the filters worked */}
          <p aria-live="polite" className="text-sm text-muted">
            Showing <strong className="font-semibold text-cream">{results.length}</strong> of {shows.length}{' '}
            {shows.length === 1 ? 'title' : 'titles'}
          </p>
          {isFiltered && (
            <button
              type="button"
              onClick={clearFilters}
              className="rounded-full border border-cream/20 px-4 py-2 text-sm font-semibold text-cream transition hover:border-gold hover:text-gold"
            >
              Clear filters
            </button>
          )}
        </div>

        {/* ---------- Results (or an empty state) ---------- */}
        <div className="mt-6">
          <AnimatePresence mode="wait">
            {results.length > 0 ? (
              <motion.div
                key="results"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.15 } }}
              >
                <BrowseResults shows={results} view={filters.view} />
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="rounded-[2rem] border border-dashed border-cream/20 px-6 py-20 text-center"
              >
                <p aria-hidden="true" className="font-display text-7xl tracking-wide text-gold/40">
                  Cut!
                </p>
                <h2 className="mt-3 font-display text-4xl tracking-wide text-cream">No titles match</h2>
                <p className="mx-auto mt-2 max-w-md text-muted">Try a different search or fewer filters.</p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-6 rounded-full bg-gold px-6 py-3 font-semibold text-ink transition hover:bg-gold-light hover:glow-gold"
                >
                  Clear filters
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </PageTransition>
  )
}
