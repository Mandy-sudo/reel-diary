# CLAUDE.md

# REEL DIARY

A personal diary of the movies and TV shows I've watched, built to showcase my frontend skills.

## 1. Purpose and Audience

- **Purpose:** a personal diary of titles I've watched.
- **Main audience:** employers viewing my developer portfolio.
- **What it must show off:** strong **visual design** skills and polished **interactivity**.
- **Scale:** about 15–50 titles in the first year.
- **Only titles I've watched or am currently watching.** No "want to watch" and no "dropped" titles.

## 2. Tech Stack (agreed)

| Area | Choice |
|---|---|
| Framework | React + Vite |
| Language | JavaScript (no TypeScript) |
| Styling | Tailwind CSS (v4). Per-title themes use CSS variables |
| Routing | React Router (`/`, `/browse`, `/about`, `/shows/:id`) |
| Animation | Motion (`motion/react`) |
| Carousels | Embla Carousel |
| Gallery | yet-another-react-lightbox |
| Hosting | GitHub Pages, deployed by GitHub Actions (`.github/workflows/deploy.yml`) |
| Markdown | Reviews are written in Markdown and rendered with react-markdown |

- Use libraries where they clearly help, and **explain each new library when it's first added**.
- No TMDB or other external data APIs. I fill in all facts and images myself.

## 3. Learning Goal

I'm learning. Keep the code **beginner-friendly** with helpful comments.
**Explain each React idea the first time it's used** (components, props, state, hooks, effects, routing and so on), and briefly explain Git steps, since I'm only a little familiar with Git.
Don't hide everything in clever abstractions.

## 4. Visual Design

### Site shell (Home, Browse, About, nav, footer)
- **Dark and cinematic**, with **warm gold/amber accents**: like a cinema marquee or awards night.
- **Headings:** tall, condensed, **all-caps** (Bebas Neue). **Body:** a clean, readable sans-serif (Inter).
- Draw from my references:
  - Cinenet: immersive backdrop detail pages, poster on top of the backdrop.
  - The editorial movie gallery: condensed type, sideways titles, thin outlined cards.
  - LAILA and Nifter: soft glow and personality.
  - The panda site: energy, tickers and sparkles.
  - The plant shop: rounded corners, pill buttons, generous spacing.
- It must not look like a generic template.

### Per-title themes
- **Every title is its own world**, with its own colours, fonts and style, applied on its show page and its Browse/Home cards where suitable.
- **For new titles, Claude suggests a theme** based on the poster and mood, and **I approve** it before it's built.
- **How themes work:**
  - Each theme sets `--t-` CSS variables inside a class, e.g. `.theme-miracle` in `src/themes/miracle.css`.
  - `src/themes/theme-tokens.css` maps those variables to Tailwind classes such as `bg-t-bg`, `text-t-heading` and `font-t-heading`.
  - `src/themes/themes.js` lists each theme's class, card colours, fonts and style options: `titleStyle`, `heroEffect`, `reviewStyle`.
- **Check every theme's text colours for WCAG AA contrast** before using them.

### Motion
- **Rich and cinematic:** fades, staggered reveals, parallax, glowing hovers, page transitions.
- Always respect `prefers-reduced-motion` with a calm alternative.

### Theme: Miracle: Letters to the President
Light, dreamy, soft, romantic, nostalgic, cute but sophisticated: a deliberate contrast to the dark site. The review can look like a personal letter.

| Colour | Hex | Use |
|---|---|---|
| Main cream | `#FFF7F3` | Main backgrounds |
| White cream | `#FFFDF9` | Cards and content areas |
| Soft pink | `#E8B4B8` | Soft gradients and accents |
| Dusty rose | `#C9828B` | Buttons and highlights |
| Plum | `#68445F` | Headings and darker sections |
| Deep plum | `#38283A` | Hero overlays and dark backgrounds |
| Main text | `#302630` | Body text |

Gradients are a big part of this theme: `linear-gradient(135deg, #FFF7F3, #F8E6E3)`, `linear-gradient(135deg, #E8B4B8, #C9828B)`, `linear-gradient(135deg, #38283A, #68445F)`, `linear-gradient(135deg, #FFFDF9, #E8B4B8)`.
Elegant serif headings, clean sans-serif body.

### Theme: It's Okay, That's Love: "Healing Notes" (`its-okay`)
Calm, gentle, hopeful: a counselling room with the window open.

| Colour | Hex | Use |
|---|---|---|
| Cream | `#FAF6EE` | Main backgrounds |
| Paper | `#FFFDF8` | Cards |
| Light sage | `#DDE8D8` | Soft gradients |
| Deep sage | `#3D6650` | Buttons (cream text) |
| Forest | `#2F4A3A` | Headings |
| Deep green | `#22352A` | Dark sections, hero overlay |
| Muted coral | `#E59A88` | Decoration only (2.1:1 on cream) |
| Coral text | `#96463A` | Accent text |
| Main text | `#2A322D` | Body text |

Fonts: Fraunces (soft) headings, Nunito body, Nanum Pen Script handwriting.
Title style `heart-line` (heartbeat line drawn under the title), hero effect `dandelions`, review style `notes` (dotted notebook + "it's okay" stamp).

## 5. Pages

**Nav:** Home · Browse · About, plus my portfolio links.

- **Home:**
  1. An auto-rotating **featured banner** (with pause and previous/next controls).
  2. A **Top rated** row.
- **Browse:** every title, with:
  - type, genre and country filters
  - live search
  - sort by rating / year / date watched / A–Z
  - a grid/list view toggle
- **About:** layout with placeholders. **I write the text.**
  - The text lives in `src/content/about/hello.md`, `why.md` and `ratings.md`, with an optional `images/photo.jpg`.
  - Empty parts show a dev-only "To fill in" note and are hidden on the live site.
- **Show page** (`/shows/:id`), in this order:
  1. Hero
  2. About (facts)
  3. Characters
  4. Episodes (TV) or Scenes & Moments (movies)
  5. My Rating
  6. My Review
  7. Footer

  Extras on each show page:
  - trailer (loads on click)
  - spoiler toggle on the review
  - gallery with full-screen lightbox
  - soundtrack links
  - previous/next title links

## 6. Diary Fields (per title)

- **Date watched**
- **Rewatch count**
- **Where I watched it**
- **Status:** `watched` or `watching`
  - `watching` → just a "Currently watching" badge.
  - My Rating and My Review sections are **hidden** until I've finished it.
- **Favourite quote**
- **Favourite character**
- **Mood tags**
- **Who I'd recommend it to**
- **Rating:** 5 stars, **half stars allowed**. Categories:
  - Story, Characters, Acting, Emotions, Rewatchability
  - **Overall**: my own score, NOT an average.
- **Review:** written in Markdown, can be marked as containing spoilers.

## 7. Content Structure

Each title has its own folder:

```text
src/content/shows/<id>/
├── data.js      ← facts + short personal fields
├── review.md    ← my review, written as normal text
└── images/      ← poster, hero, characters, scenes
```

- `src/content/shows/_template/` is the copy-and-fill starting point for a new title.
- `src/content/loadShows.js` finds every title folder automatically (Vite's `import.meta.glob`).
- **Never invent** facts, characters, episodes, scenes, ratings, opinions or personal info. Personal fields stay empty until I fill them.
- Missing images show clearly labelled placeholders. Never use unrelated stand-in images.
- Images belong to their rights holders. Credit them and keep the site non-commercial.

## 8. Quality

- **Mobile first**, then tablet, then the full cinematic desktop. No horizontal scrolling.
- **WCAG AA:**
  - contrast
  - full keyboard use
  - visible focus
  - screen-reader labels
  - pause controls on anything that auto-rotates
  - reduced motion
- Semantic HTML and meaningful alt text.

## 9. Build Phases

No deadline. Build in phases and explain what was built after each step.

1. **Phase 1:**
   - project setup
   - site design system and shell
   - Home (rotating banner + Top rated)
   - Miracle show page and theme
   - About
2. **Phase 2:** Browse with filters, search, sorting and view toggle.
3. **Phase 3:**
   - trailer
   - gallery and lightbox
   - spoiler toggle
   - soundtrack links
   - previous/next links
   - hosting: GitHub Pages (set up; the first deploy needs Git and a GitHub repository)

## 10. Commands

```bash
npm install     # install dependencies (first time only)
npm run dev     # start the dev server at http://localhost:5173
npm run build   # build the production site into dist/
```

To preview inside the Claude app, use the `dev` server in `.claude/launch.json`.
