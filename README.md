# REEL DIARY

A personal diary of the movies and TV shows I've watched: a dark, cinematic
site with gold accents, where every title gets its own themed page with
facts, characters, scenes or episodes, my ratings and my review.

Built with **React + Vite**, **Tailwind CSS**, **React Router** and **Motion**.

## Getting started

```bash
npm install     # first time only: downloads the libraries into node_modules/
npm run dev     # starts the site at http://localhost:5173 (auto-reloads on save)
npm run build   # builds the finished website into dist/
npm run lint    # checks the code for common mistakes
```

## Project structure

```text
src/
├── main.jsx               ← starting point: loads fonts/styles, draws <App />
├── App.jsx                ← which page shows for which URL
├── index.css              ← design tokens (colours, fonts, effects)
├── config/site.js         ← site name, your name, your portfolio links
├── components/
│   ├── layout/            ← Layout, SiteHeader, SiteFooter, Logo
│   ├── home/              ← FeaturedBanner, TopRatedRow
│   ├── browse/            ← Browse page pieces (toolbar, results, list rows)
│   ├── shows/             ← ShowCard (poster card used across the site)
│   ├── show/              ← the show page's sections (ShowHero, AboutSection, ReviewSection…)
│   └── ui/                ← small reusable pieces (ShowImage, StarRating, Reveal…)
├── themes/
│   ├── themes.js          ← list of themes: class name, card colours, style choices, fonts
│   ├── theme-tokens.css   ← connects --t- theme variables to Tailwind classes + default theme
│   └── miracle.css        ← Miracle's colours, gradients and fonts
├── utils/                 ← small helpers (formatDate, env)
├── pages/                 ← one file per page: Home, Browse, About, Show, NotFound
└── content/
    ├── about/             ← your About page text (hello.md, why.md, ratings.md) + photo
    ├── loadAbout.js       ← loads the About page text
    ├── loadShows.js       ← finds every title folder automatically
    ├── browse.js          ← Browse filtering + sorting rules
    └── shows/
        ├── _template/     ← copy this to add a new title
        └── miracle/
            ├── data.js    ← facts + diary fields + rating
            ├── review.md  ← your review, written as normal text
            └── images/    ← poster.jpg, hero.jpg, characters/, scenes/
```

## Adding a new title

1. Copy `src/content/shows/_template` and rename the copy, e.g. `crash-landing-on-you`.
   The folder name becomes the page address: `/shows/crash-landing-on-you`.
2. Fill in `data.js`. Only add facts you can verify.
3. Add images to its `images/` folder and write their file names in `data.js`.
4. Write your review in `review.md`.

It appears on the site automatically. Folders starting with `_` are ignored.

### What controls the Home page

- **Featured banner:** titles with `featured: true` in `data.js` (if none are marked, all titles rotate).
- **Top rated:** finished titles (`status: 'watched'`) with a `rating.overall` score, highest first.
  Until at least one title is rated, the row shows "Ratings are on their way".
- **Theme colours** on cards and placeholders come from `src/themes/themes.js`.

### What controls the Browse page

- The **Genre** and **Country** menus list every genre/country used in your titles' `data.js`
  files automatically, so keep spellings consistent (`'Drama'`, not sometimes `'drama'`).
- **Recently watched** sorting uses `diary.watchedOn`; titles without a date go last.
  **Highest rated** uses `rating.overall`; unrated titles go last.
- Your search and filters are saved in the address bar (e.g. `/browse?genre=Drama&view=list`),
  so a filtered view can be bookmarked, and Back restores it.

### What controls a show page

- Sections with nothing filled in (characters, scenes/episodes, rating) are **hidden on the live
  site**, but during `npm run dev` they show a dashed **"To fill in"** note so you can see what's left.
- `status: 'watching'` shows a "Currently watching" badge and hides My Rating and My Review.
- Your signature on the review letter comes from `ownerName` in `src/config/site.js`.
- **Watch & Listen:** `trailerYoutubeId` (the part after `v=` in a YouTube link) and the
  `soundtrack` list. The trailer only loads from YouTube when a visitor presses play.
- **Gallery:** the `gallery` list, with images in `images/gallery/`. Write what each image
  shows in `alt`. Clicking an image opens it full screen.
- **Spoilers:** `reviewHasSpoilers: true` blurs the review until the reader presses "Show spoilers".
- **Previous / next title** links at the bottom follow the Browse page's "Recently watched" order.

### Adding a theme for a new title

1. Copy `src/themes/miracle.css` to `src/themes/<name>.css`, rename the class, set the colours.
2. `@import` it in `src/index.css`.
3. Add an entry in `src/themes/themes.js` (and import any new fonts there).
4. Set `theme: '<name>'` in the title's `data.js`.

Titles without a theme use the dark-and-gold default.

## To fill in

- [ ] Your name and links in `src/config/site.js`
- [ ] About page, written as normal text in `src/content/about/`:
  - `hello.md`: about you
  - `why.md`: why you keep this diary
  - `ratings.md`: optional extra notes on how you rate
  - `images/photo.jpg`: optional photo (shown in a film-strip frame)
- [ ] Miracle images (see below)
- [ ] Miracle diary fields, rating, scenes and review
- [ ] Miracle extras (optional): trailer id, soundtrack links, gallery stills

### Miracle images needed (`src/content/shows/miracle/images/`)

| File | What it is |
|---|---|
| `poster.jpg` | Official poster, portrait (about 2:3) |
| `hero.jpg` | Wide landscape still, at least 1920px wide |
| `characters/park-jeong-min.jpg` | Jung Joon-kyeong |
| `characters/lim-yoona.jpg` | Song Ra-hee |
| `characters/lee-sung-min.jpg` | Jung Tae-yoon |
| `characters/lee-soo-kyung.jpg` | Jung Bo-kyeong |
| `characters/kim-kang-hoon.jpg` | Young Joon-kyeong |
| `scenes/…` | Stills for the moments you choose |

Any format works (.jpg, .webp, .png, .avif). Just match the file name in `data.js`.
Images belong to their rights holders. This is a personal, non-commercial project.

## Build progress

**Phase 1**
- [x] Project setup, design system, site shell (header, footer, routing, content system)
- [x] Home: rotating featured banner + Top rated row
- [x] Miracle show page + theme
- [x] About page

**Phase 2**
- [x] Browse: filters, search, sorting, grid/list view

**Phase 3**
- [x] Trailer, gallery + lightbox, spoiler toggle, soundtrack links, previous/next
- [x] Hosting set up (GitHub Pages). See "Publishing the site" below
- [ ] First deploy (needs Git + a GitHub repository)

## Publishing the site (GitHub Pages)

The site is set up to publish itself to **GitHub Pages** (free hosting from GitHub).
Every push to the `main` branch rebuilds and republishes it, using
`.github/workflows/deploy.yml`. Your address will be:

`https://<your-github-username>.github.io/<repository-name>/`

One-time setup:

1. Create a new **public** repository on GitHub (e.g. `reel-diary`), without a README.
2. Push this project to it (Claude can walk you through the Git commands).
3. On GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Open the **Actions** tab to watch the first deploy (about a minute).

How it works:

- `base` in `vite.config.js` and `basename` in `src/main.jsx` make links work from the
  `/<repository-name>/` sub-folder.
- The build also creates `dist/404.html` (a copy of `index.html`), so opening or
  refreshing a page like `/shows/miracle` directly still works.
- "To fill in" notes and empty sections never appear on the published site.
