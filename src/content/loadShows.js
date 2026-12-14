// loadShows.js: finds every title folder and builds the list of shows.
//
// You never need to edit this file when adding a title. Just create a
// new folder in src/content/shows/ (copy _template) and it appears.
//
// VITE FEATURE: import.meta.glob
// import.meta.glob("pattern") loads every file matching the pattern at
// once. It returns an object like:
//   { "./shows/miracle/data.js": { default: {...the data...} }, ... }
// `eager: true` means "load them now", rather than only when needed.

import { sortShows } from './browse.js'

// 1. Every title's data.js
const dataFiles = import.meta.glob('./shows/*/data.js', { eager: true })

// 2. Every title's review.md, as plain text (`?raw` = "give me the text")
const reviewFiles = import.meta.glob('./shows/*/review.md', {
  eager: true,
  query: '?raw',
  import: 'default',
})

// 3. Every image inside each title's images/ folder, as a URL.
//    Vite copies the images into the final website and gives us their address.
const imageFiles = import.meta.glob('./shows/*/images/**/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
  query: '?url',
  import: 'default',
})

// Pull the folder name out of a path:
// "./shows/miracle/data.js" → "miracle"
function folderName(path) {
  return path.split('/')[2]
}

// Turns a file name written in data.js (e.g. "poster.jpg") into a real URL.
// Returns null when the file doesn't exist yet, so the page can show a
// labelled placeholder instead of a broken image.
function makeImageFinder(id) {
  return function findImage(fileName) {
    if (!fileName) return null
    return imageFiles[`./shows/${id}/images/${fileName}`] ?? null
    // `??` means "if the left side is null/undefined, use the right side"
  }
}

// Removes <!-- notes --> from a review, so the template's instructions
// never show up on the site. A review that is only notes becomes ''.
// The pattern /<!--[\s\S]*?-->/g finds every "<!--", then anything
// (including new lines), up to the nearest "-->".
function removeComments(text) {
  return text.replace(/<!--[\s\S]*?-->/g, '').trim()
}

// Build the final list of shows
export const shows = Object.entries(dataFiles)
  .map(([path, module]) => {
    const id = folderName(path) // the folder name becomes the URL: /shows/miracle

    return {
      ...module.default, // "spread": copy every field from data.js into this object
      id,
      review: removeComments(reviewFiles[`./shows/${id}/review.md`] ?? ''),
      image: makeImageFinder(id), // usage: show.image("poster.jpg")
    }
  })
  // Folders starting with "_" (like _template) are not real titles
  .filter((show) => !show.id.startsWith('_'))

// Find one show by its id. Returns undefined if there's no match.
export function getShowById(id) {
  return shows.find((show) => show.id === id)
}

// Titles for the Home page's rotating banner: those marked `featured: true`.
// If none are marked, fall back to every title so the banner is never empty.
export function getFeaturedShows() {
  const featured = shows.filter((show) => show.featured)
  return featured.length > 0 ? featured : shows
}

// Finished titles that have an Overall rating, highest first.
// "Currently watching" titles are left out: they aren't rated yet.
export function getTopRatedShows(limit = 10) {
  return shows
    .filter((show) => show.status === 'watched' && show.rating?.overall != null)
    .sort((a, b) => b.rating.overall - a.rating.overall)
    .slice(0, limit)
}

// "movie" → "Movie", "tv" → "TV Show"
export function typeLabel(show) {
  return show.type === 'tv' ? 'TV Show' : 'Movie'
}

// The titles just before and after this one, for the "previous / next"
// links at the bottom of a show page. Uses the same order as Browse's
// default ("Recently watched"), and wraps around at the ends.
// Returns null when there's only one title.
export function getAdjacentShows(id) {
  const ordered = sortShows(shows, 'watched')
  if (ordered.length < 2) return null

  const i = ordered.findIndex((show) => show.id === id)
  // % (remainder) makes the position wrap: past the end → back to 0
  return {
    previous: ordered[(i - 1 + ordered.length) % ordered.length],
    next: ordered[(i + 1) % ordered.length],
  }
}
