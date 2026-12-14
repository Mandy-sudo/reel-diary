// browse.js: the filtering and sorting logic for the Browse page.
//
// These are "pure functions": they take a list in, return a new list,
// and never change anything else. That makes them easy to understand and
// test, and keeps the BrowsePage component focused on what's on screen.

// ---------- Options for the filter controls ----------

// Every genre used by any title, A–Z, with no duplicates.
// A Set only keeps unique values: new Set(['Drama','Drama']) → {'Drama'}
export function getGenres(shows) {
  const all = shows.flatMap((show) => show.details.genres)
  return [...new Set(all)].sort()
}

// Every country, A–Z, with no duplicates
export function getCountries(shows) {
  const all = shows.map((show) => show.details.country).filter(Boolean)
  return [...new Set(all)].sort()
}

export const sortOptions = [
  { value: 'watched', label: 'Recently watched' },
  { value: 'rating', label: 'Highest rated' },
  { value: 'newest', label: 'Newest release' },
  { value: 'oldest', label: 'Oldest release' },
  { value: 'az', label: 'Title A–Z' },
]

// ---------- Filtering ----------

// filters = { query, type, genre, country }
// An empty filter ('' or 'all') means "don't filter by this".
export function filterShows(shows, filters) {
  const query = filters.query.trim().toLowerCase()

  return shows.filter((show) => {
    // Search: does the title (or original title) contain the typed text?
    if (query) {
      const searchable = `${show.title} ${show.originalTitle ?? ''}`.toLowerCase()
      if (!searchable.includes(query)) return false
    }
    if (filters.type !== 'all' && show.type !== filters.type) return false
    if (filters.genre && !show.details.genres.includes(filters.genre)) return false
    if (filters.country && show.details.country !== filters.country) return false
    return true // passed every filter
  })
}

// ---------- Sorting ----------

// Titles missing the value we sort by (no rating yet, no watch date yet)
// always go to the END of the list, whichever direction we sort.
function compareMissingLast(a, b, compare) {
  if (a == null && b == null) return 0
  if (a == null) return 1
  if (b == null) return -1
  return compare(a, b)
}

export function sortShows(shows, sortBy) {
  // [...shows] makes a copy first: .sort() would otherwise change the original
  const list = [...shows]

  switch (sortBy) {
    case 'rating':
      return list.sort((a, b) =>
        compareMissingLast(a.rating.overall, b.rating.overall, (x, y) => y - x),
      )
    case 'newest':
      return list.sort((a, b) => b.year - a.year)
    case 'oldest':
      return list.sort((a, b) => a.year - b.year)
    case 'az':
      // localeCompare sorts text alphabetically, handling accents properly
      return list.sort((a, b) => a.title.localeCompare(b.title))
    case 'watched':
    default:
      // 'YYYY-MM-DD' dates sort correctly as plain text, newest first
      return list.sort((a, b) =>
        compareMissingLast(a.diary.watchedOn || null, b.diary.watchedOn || null, (x, y) => y.localeCompare(x)),
      )
  }
}
