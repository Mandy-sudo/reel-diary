# REEL DIARY

A personal diary of the movies and TV shows I've watched: a dark, cinematic
site with gold accents, where every title gets its own themed page with
facts, characters, scenes or episodes, my ratings and my review.

Built with **React + Vite**, **Tailwind CSS**, **React Router** and **Motion**.

**Live site:** https://mandy-sudo.github.io/reel-diary/

---

## Contents

1. [Everyday commands](#everyday-commands)
2. [Add a new title, step by step](#add-a-new-title-step-by-step)
3. [Give a title its own theme, step by step](#give-a-title-its-own-theme-step-by-step)
4. [Check it shows properly](#check-it-shows-properly)
5. [Publish it](#publish-it)
6. [Reference: what controls what](#reference-what-controls-what)
7. [Project structure](#project-structure)
8. [Troubleshooting](#troubleshooting)

---

## Everyday commands

Run these in a terminal opened in this project folder.

```powershell
npm install       # first time only: downloads the libraries into node_modules/
npm run dev       # starts the site at http://localhost:5173 (reloads when you save)
npm run lint      # checks the code for common mistakes
npm run build     # builds the finished website into dist/
npm run preview   # shows the built site, exactly as visitors will see it
```

Press `Ctrl + C` in the terminal to stop `npm run dev`.

---

## Add a new title, step by step

The example below adds a title called **Crash Landing on You**. Swap in your own.

### Step 1: Copy the template folder

Every title lives in its own folder inside `src/content/shows/`. Copy the
`_template` folder and give the copy a new name:

```powershell
Copy-Item -Recurse src/content/shows/_template src/content/shows/crash-landing-on-you
```

(Or copy and paste it in File Explorer, then rename it.)

**The folder name rules:**

- The folder name becomes the page's address: `/shows/crash-landing-on-you`.
- Use **lowercase letters, numbers and dashes only**. No spaces, no capitals.
  A space would turn into `%20` in the address (`/shows/100days%20of%20deception`).
- Folders starting with `_` are ignored by the site. To hide a title you're
  still working on, rename its folder to start with `_`.

Your new folder looks like this:

```text
src/content/shows/crash-landing-on-you/
├── data.js        ← facts, diary fields and rating
├── review.md      ← your review
└── images/
    ├── characters/
    ├── episodes/  ← TV shows
    ├── scenes/    ← movies
    └── gallery/
```

### Step 2: Fill in the basics in `data.js`

Open `data.js`. Start with the top section:

```js
title: 'Crash Landing on You',
originalTitle: '사랑의 불시착',   // optional
year: 2019,
type: 'tv',                // 'movie' or 'tv'
status: 'watched',         // 'watched' or 'watching'
featured: true,            // show it in the Home page's rotating banner?
theme: '',                 // leave empty for now (see "Give a title its own theme")
tagline: '',
```

- `type: 'tv'` makes the page show **Episodes**. `type: 'movie'` shows **Scenes & Moments**.
- `status: 'watching'` adds a "Currently watching" badge and hides My Rating and My Review.
- Text goes inside quotes. If the text itself has an apostrophe, use double quotes:
  `title: "It's Okay, That's Love"`.
- Every line ends with a comma.

### Step 3: Fill in the facts

Fill in `synopsis`, `details` and `credit`. **Only add facts you can check**
(Wikipedia, the network's or studio's site). Write the synopsis in your own words,
don't copy and paste it.

```js
synopsis: [
  'First paragraph, in your own words.',
  'Second paragraph.',
],
details: {
  releaseDate: '14 December 2019',
  country: 'South Korea',
  language: 'Korean',
  genres: ['Romance', 'Comedy'],
  runtime: '',                 // movies: '117 minutes'
  episodeCount: '16 episodes', // TV shows
  director: 'Lee Jeong-hyo',
  writers: 'Park Ji-eun',
},
credit: 'tvN · Studio Dragon',  // who owns the images, shown as a credit
```

**Spell genres and countries the same way every time** (`'Romance'`, not
sometimes `'romance'`). The Browse page builds its Genre and Country menus from
these, so different spellings would show up as two separate options.

Leave a field empty (`''`) if you don't know it. Empty fields are hidden.

### Step 4: Add characters, and episodes or scenes

Each item is one `{ ... }` block, separated by commas:

```js
characters: [
  { name: 'Yoon Se-ri', actor: 'Son Ye-jin', description: 'One or two lines.', image: 'characters/son-ye-jin.jpg' },
  { name: 'Ri Jeong-hyeok', actor: 'Hyun Bin', description: 'One or two lines.', image: 'characters/hyun-bin.jpg' },
],

// TV shows
episodes: [
  { number: 1, title: '', description: '', image: 'episodes/ep-01.jpg' },
],

// Movies
scenes: [
  { title: '', description: '', image: 'scenes/scene-1.jpg' },
],
```

Episodes and scenes are **your** favourite moments, so pick the ones you want.
Keep character descriptions spoiler-free.

### Step 5: Add images

Put image files inside the title's `images/` folder and write their names in
`data.js`. The name in `data.js` is the path **inside** `images/`.

| What | Where it goes | Written in `data.js` as | Size tips |
|---|---|---|---|
| Poster | `images/poster.jpg` | `images: { poster: 'poster.jpg' }` | Portrait, about 2:3 (e.g. 1000×1500) |
| Hero backdrop | `images/hero.jpg` | `images: { hero: 'hero.jpg' }` | Wide landscape, at least 1920px wide |
| Character | `images/characters/hyun-bin.jpg` | `image: 'characters/hyun-bin.jpg'` | Portrait, about 3:4 |
| Episode | `images/episodes/ep-01.jpg` | `image: 'episodes/ep-01.jpg'` | Landscape, 16:9 |
| Scene | `images/scenes/scene-1.jpg` | `image: 'scenes/scene-1.jpg'` | Landscape, 16:9 |
| Gallery | `images/gallery/still-1.jpg` | `{ image: 'gallery/still-1.jpg', alt: '...' }` | Any shape |

- Formats: `.jpg`, `.jpeg`, `.png`, `.webp` or `.avif`. The name must match **exactly**,
  including capitals and the ending (`Poster.JPG` is not `poster.jpg`).
- A missing image shows a labelled placeholder, so you can add images later.
- Use official images only (posters, press stills). Never use an unrelated image
  as a stand-in. Images belong to their rights holders, so fill in `credit`.
- Keep files small: under about 500 KB each. Big images make the site slow.
  [Squoosh](https://squoosh.app) can shrink them (save as WebP or JPG at about 80% quality).
- For gallery images, write what the image shows in `alt`. Screen readers read it out.

### Step 6: Extras (optional)

```js
// The part after "v=" in https://www.youtube.com/watch?v=XXXXXXXXXXX
trailerYoutubeId: 'XXXXXXXXXXX',

soundtrack: [
  { title: 'Song title', artist: 'Singer', url: 'https://open.spotify.com/track/...' },
],

gallery: [
  { image: 'gallery/still-1.jpg', alt: 'What the image shows', caption: 'Optional' },
],
```

Spotify, Apple Music, YouTube Music, YouTube and Melon links get their own label.

### Step 7: Your diary and rating

```js
diary: {
  watchedOn: '2025-03-15',        // YYYY-MM-DD: used for "Recently watched" sorting
  rewatchCount: 1,                // a number, or null
  whereWatched: 'Netflix',
  favouriteQuote: '',
  favouriteCharacter: '',
  moodTags: ['Comforting', 'Funny'],
  recommendFor: '',
},

rating: {
  story: 4.5,          // out of 5, halves allowed (4.5), null = not rated yet
  characters: 5,
  acting: 4.5,
  emotions: 5,
  rewatchability: 4,
  overall: 4.5,        // your own score, not an average
},
```

- Numbers have **no quotes**: `4.5`, not `'4.5'`.
- `watchedOn` must be written `YYYY-MM-DD`, or sorting won't work.
- A title appears in the Home page's **Top rated** row once `overall` has a number
  and `status` is `'watched'`.

### Step 8: Write your review

Open `review.md`. Write **below** the note between `<!--` and `-->` (the note never
shows on the site; you can delete it).

```md
This is my first paragraph.

This is my second paragraph, with **bold** and *italics*.

> A line I loved.
```

- Leave an empty line between paragraphs.
- If the review talks about the ending, set `reviewHasSpoilers: true` in `data.js`.
  Visitors then have to press "Show spoilers" to read it.
- Your signature comes from `ownerName` in `src/config/site.js`.

**That's it: the title now appears on Home, Browse and its own page.** You never
need to edit any other file to add a title. `src/content/loadShows.js` finds every
folder automatically.

---

## Give a title its own theme, step by step

A theme is the title's own colours, fonts and decorations. It has **four parts
that must all use the same name**. The example theme is called `landing`:

| # | File | What you write |
|---|---|---|
| 1 | `src/themes/landing.css` | `.theme-landing { ... }` |
| 2 | `src/index.css` | `@import "./themes/landing.css";` |
| 3 | `src/themes/themes.js` | a `landing: { className: 'theme-landing', ... }` entry |
| 4 | the title's `data.js` | `theme: 'landing',` |

A title with an empty or misspelled `theme` uses the default dark-and-gold look.
That's a good way to check the title works before you start its theme.

### Step 1: Plan the theme

Look at the poster and think about the mood. Write down:

- **5 to 8 colours:** a light or dark background, a card colour, a heading colour,
  body text, an accent, and a button colour.
- **3 fonts:** headings, body text and a "handwriting" accent font.
  Browse free fonts at [Fontsource](https://fontsource.org).
- **3 style choices** from this menu (or ask Claude to make a new one):

| Setting | Options | What it does |
|---|---|---|
| `titleStyle` | `'plain'` | The title in one piece, in the heading font |
| | `'split-hand'` | Splits at a **colon**: big first part + handwritten second part (Miracle) |
| | `'heart-line'` | Splits at a **comma** onto two lines, with a heartbeat line drawn under it (It's Okay) |
| `heroEffect` | `'none'` | No animation over the hero image |
| | `'fireflies'` | Drifting golden lights (Miracle) |
| | `'dandelions'` | Floating dandelion seeds (It's Okay) |
| `reviewStyle` | `'plain'` | A plain card |
| | `'letter'` | Lined letter paper with a postage stamp (Miracle) |
| | `'notes'` | A dotted notebook page with an "it's okay" stamp (It's Okay) |

### Step 2: Check the colours are readable (WCAG AA)

Before you use a colour for **text**, check it with the
[WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/).
Normal text needs **4.5:1** or more. Check each of these pairs:

| Text colour | On background |
|---|---|
| `--t-text` (body text) | `--t-bg` and `--t-surface` |
| `--t-heading` | `--t-bg` and `--t-surface` |
| `--t-muted` | `--t-bg` and `--t-surface` |
| `--t-accent-text` | `--t-bg` and `--t-surface` |
| `--t-on-button` | `--t-button` |
| `--t-on-dark` and `--t-on-dark-muted` | `--t-dark` |

`--t-accent` is used for **decoration only** (stars, borders, glows), so it can be
lighter. If your accent colour fails as text, use a darker shade of it for
`--t-accent-text`. It's Okay does this: coral `#E59A88` for decoration and
`#96463A` for text.

Write the results in a comment at the top of the CSS file, like `its-okay.css` does.

### Step 3: Install the fonts

Find each font on [Fontsource](https://fontsource.org) and install it. Use the
**variable** version when there is one:

```powershell
npm install @fontsource-variable/playfair-display
npm install @fontsource/gaegu
```

Then import them at the top of `src/themes/themes.js`, next to the others:

```js
import '@fontsource-variable/playfair-display'   // Landing: headings
import '@fontsource/gaegu'                       // Landing: handwriting
```

The font's name for CSS is on its Fontsource page. Variable fonts end in
`Variable`, e.g. `"Playfair Display Variable"`.

### Step 4: Create the theme's CSS file

Copy an existing theme and rename it:

```powershell
Copy-Item src/themes/its-okay.css src/themes/landing.css
```

In `landing.css`:

1. Rename the class everywhere: `.theme-its-okay` → `.theme-landing`
   (use Find and Replace, `Ctrl + H` in VS Code).
2. Replace the palette colours with yours.
3. Set every `--t-` variable. **Keep them all**, because the show page uses every one:

```css
.theme-landing {
  /* Backgrounds */
  --t-bg: #F7F4EF;          /* page background */
  --t-surface: #FFFFFF;     /* cards */
  --t-dark: #1E2A38;        /* dark sections and the hero overlay */

  /* Text */
  --t-text: #26303A;        /* body text */
  --t-heading: #1E2A38;     /* headings */
  --t-muted: #4E5A66;       /* labels, small print */
  --t-on-dark: #F7F4EF;     /* text on --t-dark */
  --t-on-dark-muted: #C9D3DC;

  /* Accents */
  --t-accent: #D9534F;      /* decoration only */
  --t-accent-text: #A33430; /* accent colour safe for text */
  --t-button: #1E2A38;      /* button background */
  --t-on-button: #F7F4EF;   /* button text */
  --t-border: rgb(30 42 56 / 0.2);

  /* Fonts (with a fallback after the comma) */
  --t-font-heading: "Playfair Display Variable", Georgia, serif;
  --t-font-body: "Inter Variable", system-ui, sans-serif;
  --t-font-hand: "Gaegu", cursive;

  /* Gradients */
  --t-gradient-page: linear-gradient(135deg, #F7F4EF, #EDE7DE);
  --t-gradient-soft: linear-gradient(160deg, #FFFFFF, #EDE7DE);
  --t-gradient-accent: linear-gradient(135deg, #F2C1BF, #D9534F);
  --t-gradient-dark: linear-gradient(135deg, #1E2A38, #34475C);
  /* The hero overlay: keep the bottom dark so the white title stays readable */
  --t-gradient-hero: linear-gradient(to top, #1E2A38 0%, rgb(30 42 56 / 0.75) 40%, rgb(30 42 56 / 0.25) 100%);

  color-scheme: light;      /* 'dark' if the theme's background is dark */
}

/* Highlighted text and keyboard focus rings */
.theme-landing ::selection { background: #F2C1BF; color: #1E2A38; }
.theme-landing :focus-visible { outline-color: #1E2A38; }
.theme-landing .on-dark :focus-visible { outline-color: #F2C1BF; }
```

(These colours are only an example. Use your own, and check them in Step 2.)

### Step 5: Load the CSS file

Open `src/index.css` and add your file under the other themes:

```css
@import "./themes/miracle.css";
@import "./themes/its-okay.css";
@import "./themes/landing.css";
```

### Step 6: Add the theme to `themes.js`

Open `src/themes/themes.js` and add an entry inside `themes = { ... }`:

```js
landing: {
  label: 'Paragliding blue & red',
  className: 'theme-landing',          // must match the class in landing.css

  // Used for this title's cards on the dark Home and Browse pages
  accent: '#D9534F',                   // card glow and highlights
  accentStrong: '#A33430',
  gradient: 'linear-gradient(135deg, #1E2A38 0%, #34475C 55%, #D9534F 100%)', // image placeholders

  // Show page style choices (see the menu in Step 1)
  titleStyle: 'plain',
  heroEffect: 'none',
  reviewStyle: 'notes',
},
```

If the theme name has a dash, put quotes around it: `'crash-landing': { ... }`.

### Step 7: Switch the title to the theme

In the title's `data.js`:

```js
theme: 'landing',
```

Save, and the show page, its card glow and its placeholders all change.

---

## Check it shows properly

Do these checks every time you add or change a title, before you publish.

### 1. Start the site

```powershell
npm run dev
```

Open http://localhost:5173 in your browser.

### 2. Check every page the title appears on

- [ ] **Home:** in the rotating banner (if `featured: true`) and in **Top rated** (if it has an overall rating).
- [ ] **Browse** (`/browse`): it's in the list, the Type, Genre and Country filters find it,
      and the search box finds it by name.
- [ ] **Its own page** (`/shows/crash-landing-on-you`): title, facts, characters, episodes or scenes,
      rating and review all look right.
- [ ] **Previous / Next** links at the bottom of the page lead to the other titles.

### 3. Read the "To fill in" notes

While `npm run dev` is running, empty sections show a dashed **"To fill in"** box,
so you can see what's left. On the published site, empty sections are hidden.

### 4. Check it on a phone screen

In Chrome or Edge, press `F12`, then click the phone/tablet icon (or `Ctrl + Shift + M`)
and pick a phone size such as iPhone SE. Check:

- [ ] Nothing is cut off and the page doesn't scroll sideways.
- [ ] Long titles wrap nicely.

### 5. Check it with the keyboard

Press `Tab` to move through the page. Every link and button should get a visible
outline (the focus ring). Check it shows on both light and dark sections of your theme.

### 6. Check for errors

- [ ] Press `F12` → **Console**. There should be no red errors.
- [ ] In the terminal, stop the dev server (`Ctrl + C`) and run:

```powershell
npm run lint
npm run build
```

`npm run build` should end with **"built in ..."**. If it shows an error, the message
names the file and line. A missing comma or quote in `data.js` is the usual cause.

---

## Publish it

Every push to GitHub's `main` branch rebuilds and republishes the site automatically.

```powershell
git pull
git status
git add .
git commit -m "Add Crash Landing on You"
git push
```

What each step does:

- **`git pull`:** downloads any changes made on GitHub (for example, a file you edited
  on the GitHub website). Doing this first stops your push being rejected.
- **`git status`:** lists what you changed, so you can check before saving.
- **`git add .`:** picks every change to go into the next save point.
- **`git commit -m "..."`:** makes the save point, with a short message about it.
- **`git push`:** sends it to GitHub.

Then open the **Actions** tab on GitHub to watch it publish (about a minute). A green
tick means it's live at https://mandy-sudo.github.io/reel-diary/.

If a push is rejected with "non-fast-forward", run `git pull --rebase`, then `git push`.

---

## Reference: what controls what

### Home page

- **Featured banner:** titles with `featured: true` (if none are marked, all titles rotate).
- **Top rated:** finished titles (`status: 'watched'`) with a `rating.overall` score, highest first.
  Until one title is rated, the row says "Ratings are on their way".
- **Card colours:** `accent`, `accentStrong` and `gradient` in `src/themes/themes.js`.

### Browse page

- **Genre and Country menus** list every genre and country used in your `data.js` files.
- **Recently watched** sorting uses `diary.watchedOn`; titles without a date go last.
- **Highest rated** uses `rating.overall`; unrated titles go last.
- Search and filters are saved in the address bar (e.g. `/browse?genre=Drama&view=list`).

### Show page

Sections, in order: Hero → About → Characters → Episodes or Scenes → Watch & Listen →
Gallery → My Rating → My Review → Previous / Next.

| Section | Shows when |
|---|---|
| About | always |
| Characters | `characters` has at least one entry |
| Episodes / Scenes | `episodes` (TV) or `scenes` (movie) has at least one entry |
| Watch & Listen | `trailerYoutubeId` or `soundtrack` is filled in |
| Gallery | `gallery` has at least one entry |
| My Rating | `status: 'watched'` and `rating.overall` has a number |
| My Review | `status: 'watched'` and there's a review or diary details |

- The trailer only loads from YouTube when a visitor presses play.
- Previous / next follow the Browse page's "Recently watched" order.

### Site settings

`src/config/site.js` holds the site name, `ownerName` (your review signature) and your
portfolio, GitHub and LinkedIn links. Empty links are hidden.

### About page

Written as normal text in `src/content/about/`: `hello.md`, `why.md`, `ratings.md`,
plus an optional `images/photo.jpg`.

---

## Project structure

```text
src/
├── main.jsx               ← starting point: loads fonts/styles, draws <App />
├── App.jsx                ← which page shows for which URL
├── index.css              ← design tokens, and @imports for every theme
├── config/site.js         ← site name, your name, your links
├── components/
│   ├── layout/            ← Layout, SiteHeader, SiteFooter, Logo
│   ├── home/              ← FeaturedBanner, TopRatedRow
│   ├── browse/            ← Browse page pieces (toolbar, results, list rows)
│   ├── shows/             ← ShowCard (poster card used across the site)
│   ├── show/              ← show page sections (ShowHero, ShowTitle, ReviewSection, Fireflies, Dandelions…)
│   └── ui/                ← small reusable pieces (ShowImage, StarRating, Reveal…)
├── themes/
│   ├── themes.js          ← every theme's class, card colours, style choices and font imports
│   ├── theme-tokens.css   ← turns --t- variables into Tailwind classes + the default theme
│   ├── miracle.css        ← Miracle: dreamy rose & plum
│   └── its-okay.css       ← It's Okay, That's Love: Healing Notes
├── utils/                 ← small helpers (formatDate, env)
├── pages/                 ← one file per page: Home, Browse, About, Show, NotFound
└── content/
    ├── about/             ← your About page text + photo
    ├── loadAbout.js       ← loads the About page text
    ├── loadShows.js       ← finds every title folder automatically
    ├── browse.js          ← Browse filtering and sorting rules
    └── shows/
        ├── _template/     ← copy this to add a new title
        ├── miracle/
        └── its-okay-thats-love/
```

Publishing setup: `.github/workflows/deploy.yml` (the GitHub Actions steps),
`vite.config.js` (the `/reel-diary/` base path, and the `404.html` copy that makes
direct links like `/shows/miracle` work).

---

## Troubleshooting

| Problem | Likely cause and fix |
|---|---|
| The whole page is blank or shows an error | A typo in `data.js`: a missing comma, quote or bracket. The error names the file and line. |
| My title doesn't appear | The folder starts with `_`, or `data.js` has an error. Check the terminal running `npm run dev`. |
| An image shows a placeholder | The file name in `data.js` doesn't exactly match the file (capitals, `.jpg` vs `.jpeg`, wrong folder). |
| The page uses the dark-and-gold look | `theme` in `data.js` doesn't match the theme's name in `themes.js`. |
| The theme's colours don't change | The CSS file isn't `@import`ed in `src/index.css`, or the class name doesn't match `className` in `themes.js`. |
| The font looks like Georgia or Arial | The font isn't installed or imported in `themes.js`, or the name in `--t-font-...` is spelled differently. |
| Genre shows twice in the Browse menu | Two titles spell it differently (`'Rom-Com'` and `'Romantic Comedy'`). |
| Sorting by "Recently watched" is wrong | `watchedOn` isn't written as `YYYY-MM-DD`. |
| A folder name has spaces | Rename it with Git so history follows it: `git mv "src/content/shows/old name" src/content/shows/new-name` |
| `git push` is rejected | Run `git pull --rebase`, then `git push`. |

---

Images belong to their rights holders. This is a personal, non-commercial project.
