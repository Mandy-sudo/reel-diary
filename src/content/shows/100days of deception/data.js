// =========================================================
// TEMPLATE: copy this whole _template folder to add a new title.
// ---------------------------------------------------------
// 1. Copy src/content/shows/_template → src/content/shows/your-title-id
//    The folder name becomes the URL: /shows/your-title-id
//    Use lowercase-with-dashes, e.g. "crash-landing-on-you".
// 2. Fill in this file. Only add facts you can verify.
// 3. Put images in the images/ folder and write their file names below.
// 4. Write your review in review.md.
// Folders starting with "_" are ignored by the site.
// =========================================================

export default {
  // ---------- Basics ----------
  title: '100days of Deception',
  originalTitle: '100일의 거짓말',    // optional: original-language title
  year: 2026,
  type: 'tv',        // "movie" or "tv"
  status: 'watched',    // "watched" or "watching"
  featured: false,      // show in the rotating banner on the Home page?
  theme: '',            // the visual theme's name (Claude suggests one, you approve)
  tagline: '',

  // ---------- Images (file names inside images/) ----------
  images: {
    poster: 'poster.jpg',
    hero: 'hero.jpg',
  },

  // ---------- About (facts only) ----------
  synopsis: ['Lee Ga-kyung dreams of escaping to America until resistance fighters recruit her for a 100-day undercover mission posing as an English interpreter inside the Government-General of Korea. Her plan complicates when she crosses paths with interpreter Kim Tae-woong, a Korean-born man raised under the Japanese name Sato Hideo.'],       // one string per paragraph
  details: {
    releaseDate: '',
    country: 'South Korea',
    language: 'Korean',
    genres: [],
    runtime: '',        // movies, e.g. '117 minutes'
    episodeCount: '16 episodes',   // TV, e.g. '16 episodes'
    director: '',
    writers: '',
  },
  credit: '',           // studio / network, for the image credit

  // ---------- Characters ----------
  characters: [
    // { name: '', actor: '', description: '', image: 'characters/name.jpg' },
  ],

  // ---------- Scenes & Moments (movies) ----------
  scenes: [
    // { title: '', description: '', image: 'scenes/scene-1.jpg' },
  ],

  // ---------- Episodes (TV shows) ----------
  episodes: [
    // { number: 1, title: '', description: '', image: 'episodes/ep-01.jpg' },
  ],

  // ---------- Extras ----------
  // The official trailer's YouTube id: the part after "v=" in
  // https://www.youtube.com/watch?v=XXXXXXXXXXX
  trailerYoutubeId: '',

  soundtrack: [
    // { title: 'Song title', artist: 'Singer', url: 'https://open.spotify.com/track/…' },
  ],

  // Stills for the gallery (images in images/gallery/). Write what each
  // image shows in `alt`, for screen readers. `caption` is optional.
  gallery: [
    // { image: 'gallery/still-1.jpg', alt: '', caption: '' },
  ],

  // ---------- My diary ----------
  diary: {
    watchedOn: '2026-12-12',          // 'YYYY-MM-DD'
    rewatchCount: null,
    whereWatched: '',
    favouriteQuote: '',
    favouriteCharacter: '',
    moodTags: [],
    recommendFor: '',
  },

  // ---------- My rating (out of 5, halves allowed, null = not yet) ----------
  rating: {
    story: null,
    characters: null,
    acting: null,
    emotions: null,
    rewatchability: null,
    overall: null,
  },

  reviewHasSpoilers: false,
}
