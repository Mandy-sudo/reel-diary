// =========================================================
// Miracle: Letters to the President (2021)
// ---------------------------------------------------------
// FACTS: checked against English Wikipedia, "Miracle: Letters to the
// President". The tagline is from the official poster.
// PERSONAL fields (diary, rating, scenes, review) are yours to fill in.
// =========================================================

export default {
  // ---------- Basics ----------
  title: 'Miracle: Letters to the President',
  originalTitle: '기적 (Gijeok)',
  year: 2021,
  type: 'movie',        // "movie" or "tv"
  status: 'watched',    // "watched" or "watching"
  featured: true,       // show in the rotating banner on the Home page?
  theme: 'miracle',     // which visual theme the show page uses
  tagline: 'Make a wish upon a railroad',

  // ---------- Images ----------
  // File names inside this folder's images/ folder.
  // Missing files show a labelled placeholder until you add them.
  images: {
    poster: 'poster.jpg',  // portrait, about 2:3
    hero: 'hero.jpg',      // wide landscape, at least 1920px wide
  },

  // ---------- About (facts only) ----------
  synopsis: [
    'In the 1980s, a remote village in North Gyeongsang Province has railway tracks running right through it, but no station. Without one, there is no easy way in or out.',
    'Joon-kyeong, a high school maths prodigy, his engineer father Tae-yoon and the villagers set out to change that. Inspired by a true family story, the film follows their efforts to establish a small, privately owned train station.',
  ],
  details: {
    releaseDate: '15 September 2021',
    country: 'South Korea',
    language: 'Korean',
    genres: ['Drama', 'Romance'],
    runtime: '117 minutes',
    director: 'Lee Jang-hoon',
    writers: 'Lee Jang-hoon, Son Joo-yeon',
  },
  credit: 'Blossom Pictures · Lotte Entertainment', // production · distribution

  // ---------- Characters ----------
  // Descriptions contain only facts stated by the source.
  characters: [
    {
      name: 'Jung Joon-kyeong',
      actor: 'Park Jeong-min',
      description: 'A high school maths prodigy from a village with train tracks but no station.',
      image: 'characters/park-jeong-min.jpg',
    },
    {
      name: 'Song Ra-hee',
      actor: 'Lim Yoona',
      description: "Joon-kyeong's girlfriend.",
      image: 'characters/lim-yoona.jpg',
    },
    {
      name: 'Jung Tae-yoon',
      actor: 'Lee Sung-min',
      description: "Joon-kyeong's father, an engineer.",
      image: 'characters/lee-sung-min.jpg',
    },
    {
      name: 'Jung Bo-kyeong',
      actor: 'Lee Soo-kyung',
      description: "Joon-kyeong's older sister.",
      image: 'characters/lee-soo-kyung.jpg',
    },
    {
      name: 'Young Joon-kyeong',
      actor: 'Kim Kang-hoon',
      description: 'Joon-kyeong as a child.',
      image: 'characters/kim-kang-hoon.jpg',
    },
  ],

  // ---------- Scenes & Moments (movies) ----------
  // TODO: add the moments YOU choose, e.g.
  // { title: '...', description: '...', image: 'scenes/scene-1.jpg' }
  scenes: [],

  // ---------- Episodes (TV shows only) ----------
  // { number: 1, title: '...', description: '...', image: 'episodes/ep-01.jpg' }
  episodes: [],

  // ---------- Extras (Phase 3) ----------
  trailerYoutubeId: '', // the part after "v=" in a YouTube link
  soundtrack: [],       // { title: '...', artist: '...', url: '...' }
  gallery: [],          // file names, e.g. 'gallery/still-1.jpg'

  // ---------- My diary (yours to fill in) ----------
  diary: {
    watchedOn: '',          // e.g. '2024-03-15' (year-month-day sorts correctly)
    rewatchCount: null,     // e.g. 2
    whereWatched: '',       // e.g. 'Netflix', 'Cinema'
    favouriteQuote: '',
    favouriteCharacter: '',
    moodTags: [],           // e.g. ['comforting', 'made me cry']
    recommendFor: '',       // e.g. 'Anyone who loves slow-burn family stories'
  },

  // ---------- My rating (yours to fill in) ----------
  // Out of 5, half stars allowed (e.g. 4.5). Leave as null until decided.
  // `overall` is your own score, not an average of the others.
  rating: {
    story: null,
    characters: null,
    acting: null,
    emotions: null,
    rewatchability: null,
    overall: null,
  },

  // Does review.md contain spoilers? If true, it's hidden behind a button.
  reviewHasSpoilers: false,
}
