// themes.js: every title's visual theme, in one place.
//
// A theme has two halves:
// 1. A CSS file (e.g. miracle.css) with its colours, gradients and fonts,
//    set as --t- variables inside a class like .theme-miracle.
// 2. An entry below with its class name, the colours the dark Home/Browse
//    pages use for its cards, and style choices for its show page.
//
// TO ADD A THEME: create src/themes/<name>.css (copy miracle.css),
// @import it in src/index.css, import its fonts here, and add an entry.

// Theme fonts (each import adds the font files to the site)
import '@fontsource-variable/cormorant-garamond'             // Miracle: elegant serif
import '@fontsource-variable/cormorant-garamond/wght-italic.css' // …and its italics
import '@fontsource-variable/caveat'                          // Miracle: handwriting
import '@fontsource-variable/fraunces/soft.css'               // It's Okay: soft rounded serif
import '@fontsource-variable/fraunces/soft-italic.css'        // …and its italics
import '@fontsource-variable/nunito'                          // It's Okay: rounded body text
import '@fontsource/nanum-pen-script'                         // It's Okay: Korean-made handwriting

export const themes = {
  miracle: {
    label: 'Dreamy rose & plum',
    className: 'theme-miracle',

    // Used on the dark Home/Browse pages (card glow, image placeholders)
    accent: '#E8B4B8',
    accentStrong: '#C9828B',
    gradient: 'linear-gradient(135deg, #38283A 0%, #68445F 55%, #C9828B 100%)',

    // Show-page style choices
    titleStyle: 'split-hand', // "Miracle" large serif + "Letters to the President" handwritten
    heroEffect: 'fireflies',  // drifting golden lights, like the film's key art
    reviewStyle: 'letter',    // the review looks like a handwritten letter
  },

  'its-okay': {
    label: 'Healing Notes: sage, cream & coral',
    className: 'theme-its-okay',

    accent: '#9DBA98',
    accentStrong: '#E59A88',
    gradient: 'linear-gradient(135deg, #22352A 0%, #3D6650 55%, #E59A88 100%)',

    titleStyle: 'heart-line',  // soft serif title over a hand-drawn heartbeat line
    heroEffect: 'dandelions',  // dandelion seeds floating up: letting go, healing
    reviewStyle: 'notes',      // a soft notebook card with an "It's okay" stamp
  },
}

// Used when a title has no theme yet (or the name is misspelled)
const defaultTheme = {
  label: 'Default gold',
  className: 'theme-default',
  accent: '#e8a33d',
  accentStrong: '#b9771b',
  gradient: 'linear-gradient(135deg, #17130f 0%, #231c16 60%, #b9771b 100%)',
  titleStyle: 'plain',
  heroEffect: 'none',
  reviewStyle: 'plain',
}

export function getTheme(name) {
  return themes[name] ?? defaultTheme
}
