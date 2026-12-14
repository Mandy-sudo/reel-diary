// loadAbout.js: loads YOUR words for the About page.
//
// Write in these files (plain text / Markdown, blank line between paragraphs):
//   src/content/about/hello.md    → about you
//   src/content/about/why.md      → why you keep this diary
//   src/content/about/ratings.md  → anything extra about how you rate (optional)
// Optional photo: src/content/about/images/photo.jpg (or .png / .webp)
//
// `?raw` imports a file's text as a string.

import hello from './about/hello.md?raw'
import why from './about/why.md?raw'
import ratings from './about/ratings.md?raw'

// The photo is optional, so we use import.meta.glob: it simply finds
// nothing (instead of crashing) if the file isn't there yet.
const photos = import.meta.glob('./about/images/photo.{jpg,jpeg,png,webp,avif}', {
  eager: true,
  query: '?url',
  import: 'default',
})

export const about = {
  hello: hello.trim(),
  why: why.trim(),
  ratings: ratings.trim(),
  photo: Object.values(photos)[0] ?? null, // the first photo found, or null
}
