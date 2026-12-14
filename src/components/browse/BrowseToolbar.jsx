// BrowseToolbar.jsx: the controls above the Browse results:
// live search, type (All / Movies / TV), genre, country, sort and grid/list view.
//
// This component doesn't keep any state itself. It receives the current
// `filters` and a `setFilter(name, value)` function from BrowsePage as props,
// and calls setFilter whenever the user changes something. Keeping the state
// in ONE place (the page) is called "lifting state up".

import { motion } from 'motion/react'
import SelectField from './SelectField.jsx'
import { sortOptions } from '../../content/browse.js'

const typeOptions = [
  { value: 'all', label: 'All' },
  { value: 'movie', label: 'Movies' },
  { value: 'tv', label: 'TV Shows' },
]

const viewOptions = [
  { value: 'grid', label: 'Grid view', icon: GridIcon },
  { value: 'list', label: 'List view', icon: ListIcon },
]

export default function BrowseToolbar({ filters, setFilter, genres, countries }) {
  return (
    <div className="rounded-[2rem] border border-cream/10 bg-surface/70 p-4 backdrop-blur md:p-6">
      {/* ---------- Row 1: search + type ---------- */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
        {/* Search. type="search" gives phones a "search" keyboard button. */}
        <div className="relative flex-1">
          <label htmlFor="browse-search" className="sr-only">
            Search titles
          </label>
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="pointer-events-none absolute left-5 top-1/2 size-5 -translate-y-1/2 text-gold"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            id="browse-search"
            type="search"
            value={filters.query}
            onChange={(event) => setFilter('query', event.target.value)}
            placeholder="Search by title…"
            autoComplete="off"
            className="w-full rounded-full border border-cream/15 bg-ink/60 py-3.5 pl-13 pr-12 text-base text-cream placeholder:text-muted/80 transition hover:border-gold/50 focus:border-gold [&::-webkit-search-cancel-button]:hidden"
          />
          {filters.query && (
            <button
              type="button"
              onClick={() => setFilter('query', '')}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full text-muted transition hover:bg-cream/10 hover:text-cream"
            >
              <span aria-hidden="true" className="text-xl leading-none">×</span>
            </button>
          )}
        </div>

        {/* Type: a "segmented control", one button per option.
            aria-pressed tells screen readers which one is switched on. */}
        <div role="group" aria-label="Type" className="flex rounded-full border border-cream/15 bg-ink/60 p-1">
          {typeOptions.map((option) => {
            const isSelected = filters.type === option.value
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setFilter('type', option.value)}
                className={`relative flex-1 whitespace-nowrap rounded-full px-3 py-2.5 text-sm sm:px-5 font-semibold transition lg:flex-none ${
                  isSelected ? 'text-ink' : 'text-cream/80 hover:text-cream'
                }`}
              >
                {/* The gold pill slides between buttons: Motion animates any two
                    elements that share the same layoutId from one to the other. */}
                {isSelected && (
                  <motion.span
                    layoutId="type-pill"
                    className="absolute inset-0 rounded-full bg-gold"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative">{option.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* ---------- Row 2: genre, country, sort, view ---------- */}
      <div className="mt-4 grid grid-cols-2 items-end gap-3 md:mt-5 md:grid-cols-[1fr_1fr_1fr_auto] md:gap-4">
        <SelectField
          label="Genre"
          value={filters.genre}
          onChange={(value) => setFilter('genre', value)}
          options={[{ value: '', label: 'All genres' }, ...genres.map((g) => ({ value: g, label: g }))]}
        />
        <SelectField
          label="Country"
          value={filters.country}
          onChange={(value) => setFilter('country', value)}
          options={[{ value: '', label: 'All countries' }, ...countries.map((c) => ({ value: c, label: c }))]}
        />
        {/* Phones: sort + view share a full-width row.
            md:contents → from tablet up, this wrapper "disappears" and its two
            children become columns of the grid above, all on one line. */}
        <div className="col-span-2 flex items-end gap-3 md:contents">
        <div className="flex-1">
          <SelectField
            label="Sort by"
            value={filters.sort}
            onChange={(value) => setFilter('sort', value)}
            options={sortOptions}
          />
        </div>

        {/* View toggle */}
        <div role="group" aria-label="Layout" className="flex shrink-0 gap-1 justify-self-end rounded-full border border-cream/15 bg-ink/60 p-1">
          {viewOptions.map(({ value, label, icon: Icon }) => {
            const isSelected = filters.view === value
            return (
              <button
                key={value}
                type="button"
                aria-pressed={isSelected}
                aria-label={label}
                title={label}
                onClick={() => setFilter('view', value)}
                className={`grid size-10 place-items-center rounded-full transition ${
                  isSelected ? 'bg-gold text-ink' : 'text-cream/70 hover:bg-cream/10 hover:text-cream'
                }`}
              >
                <Icon />
              </button>
            )
          })}
        </div>
        </div>
      </div>
    </div>
  )
}

function GridIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="size-5" fill="currentColor">
      <rect x="3" y="3" width="6" height="6" rx="1.5" />
      <rect x="11" y="3" width="6" height="6" rx="1.5" />
      <rect x="3" y="11" width="6" height="6" rx="1.5" />
      <rect x="11" y="11" width="6" height="6" rx="1.5" />
    </svg>
  )
}

function ListIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="size-5" fill="currentColor">
      <rect x="3" y="4" width="14" height="3" rx="1.5" />
      <rect x="3" y="8.5" width="14" height="3" rx="1.5" />
      <rect x="3" y="13" width="14" height="3" rx="1.5" />
    </svg>
  )
}
