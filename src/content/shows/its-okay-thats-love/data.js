// It's Okay, That's Love (괜찮아, 사랑이야), SBS, 2014
// Facts from Wikipedia: https://en.wikipedia.org/wiki/It%27s_Okay,_That%27s_Love
// Personal fields (diary, rating, review) are left for you to fill in.

export default {
  // ---------- Basics ----------
  title: "It's Okay, That's Love",
  originalTitle: '괜찮아, 사랑이야 (Gwaenchana, Sarangiya)',
  year: 2014,
  type: 'tv',
  status: 'watched',    // change to 'watching' if you're still watching it
  featured: true,       // show in the Home page's rotating banner
  theme: 'its-okay',    // "Healing Notes": src/themes/its-okay.css
  tagline: '',          // add one if the poster has a tagline

  // ---------- Images (file names inside images/) ----------
  images: {
    poster: 'poster.jpg',
    hero: 'hero.jpg',
  },

  // ---------- About (facts only) ----------
  synopsis: [
    'Jang Jae-yeol is a bestselling mystery novelist and radio DJ: charming, playful and more than a little arrogant, with obsessive-compulsive disorder rooted in a difficult childhood. Ji Hae-soo is a first-year psychiatry fellow, brilliant and caring at work but guarded when it comes to love.',
    'After a string of clashes, their bickering slowly turns into affection, and the two set out to help heal each other’s wounds, surrounded by the quirky housemates and colleagues who share their lives.',
  ],
  details: {
    releaseDate: '23 July 2014',
    country: 'South Korea',
    language: 'Korean',
    genres: ['Romance', 'Melodrama', 'Medical'],
    runtime: '',
    episodeCount: '16 episodes',
    director: 'Kim Kyu-tae',
    writers: 'Noh Hee-kyung',
  },
  credit: 'SBS · GT Entertainment · CJ E&M',

  // ---------- Characters ----------
  characters: [
    {
      name: 'Jang Jae-yeol',
      actor: 'Zo In-sung',
      description: 'A bestselling mystery novelist and radio DJ with OCD and a troubled past.',
      image: 'characters/zo-in-sung.jpg',
    },
    {
      name: 'Ji Hae-soo',
      actor: 'Gong Hyo-jin',
      description: 'A smart, compassionate first-year psychiatry fellow who keeps love at arm’s length.',
      image: 'characters/gong-hyo-jin.jpg',
    },
    {
      name: 'Jo Dong-min',
      actor: 'Sung Dong-il',
      description: 'A psychiatrist, Hae-soo’s senior colleague and one of her housemates.',
      image: 'characters/sung-dong-il.jpg',
    },
    {
      name: 'Park Soo-kwang',
      actor: 'Lee Kwang-soo',
      description: 'A café waiter with Tourette syndrome who shares the house with Hae-soo.',
      image: 'characters/lee-kwang-soo.jpg',
    },
    {
      name: 'Han Kang-woo',
      actor: 'Doh Kyung-soo',
      description: 'A high school student and devoted fan of Jae-yeol who dreams of becoming a writer.',
      image: 'characters/doh-kyung-soo.jpg',
    },
  ],

  // ---------- Scenes & Moments (movies) ----------
  scenes: [],

  // ---------- Episodes (TV shows) ----------
  // Add the episodes you want to highlight, with stills in images/episodes/.
  episodes: [
    // { number: 1, title: '', description: '', image: 'episodes/ep-01.jpg' },
  ],

  // ---------- Extras ----------
  // The official trailer's YouTube id: the part after "v=" in
  // https://www.youtube.com/watch?v=XXXXXXXXXXX
  trailerYoutubeId: '',

  // OST songs listed on Wikipedia include "The Best Luck" (Chen),
  // "It's Okay, That's Love" (Davichi), "Sleepless Night" (Crush feat. Punch)
  // and "I Love You" (Yoon Mi-rae). Add the links you like, e.g. from Spotify.
  soundtrack: [
    // { title: 'The Best Luck', artist: 'Chen', url: 'https://open.spotify.com/track/…' },
  ],

  // Stills for the gallery (images in images/gallery/). Write what each
  // image shows in `alt`, for screen readers. `caption` is optional.
  gallery: [
    // { image: 'gallery/still-1.jpg', alt: '', caption: '' },
  ],

  // ---------- My diary ----------
  diary: {
    watchedOn: '',          // 'YYYY-MM-DD'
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
