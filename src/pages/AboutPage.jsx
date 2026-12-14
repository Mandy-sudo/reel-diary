// AboutPage.jsx: about you and the diary ("/about").
//
// Your words come from Markdown files in src/content/about/ (see loadAbout.js).
// Empty parts show a "To fill in" note during development and are hidden on
// the live site, the same as the show pages.

import { Link } from 'react-router'
import PageTransition from '../components/ui/PageTransition.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import MarkdownText from '../components/ui/MarkdownText.jsx'
import StarRating from '../components/ui/StarRating.jsx'
import DevNote from '../components/show/DevNote.jsx'
import Chapter from '../components/about/Chapter.jsx'
import FilmFramePhoto from '../components/about/FilmFramePhoto.jsx'
import ScrollTicker from '../components/about/ScrollTicker.jsx'
import { about } from '../content/loadAbout.js'
import { site } from '../config/site.js'
import { isDev } from '../utils/env.js'

// The rating categories (the same five used on every show page)
const ratingCategories = ['Story', 'Characters', 'Acting', 'Emotions', 'Rewatchability']

// The tools this site is built with, and what each one does here
const builtWith = [
  { name: 'React', role: 'Builds the pages out of reusable components' },
  { name: 'Vite', role: 'Runs the dev server and bundles the finished site' },
  { name: 'Tailwind CSS', role: 'Styling, plus a CSS-variable theme system for each title' },
  { name: 'React Router', role: 'Moves between pages without reloading' },
  { name: 'Motion', role: 'Page transitions, parallax and scroll reveals' },
  { name: 'Embla Carousel', role: 'The swipeable Top rated row' },
  { name: 'react-markdown', role: 'Turns written reviews into formatted text' },
  { name: 'Fontsource', role: 'Self-hosted fonts: Bebas Neue, Inter, Cormorant, Caveat' },
]

const linkLabels = { portfolio: 'Portfolio', github: 'GitHub', linkedin: 'LinkedIn' }
const externalLinks = Object.entries(site.links)
  .filter(([, url]) => url !== '')
  .map(([key, url]) => ({ label: linkLabels[key], url }))

export default function AboutPage() {
  const showPhoto = about.photo || isDev

  return (
    <PageTransition>
      <title>About · REEL DIARY</title>

      {/* ---------- Header ---------- */}
      <header className="mx-auto grid max-w-7xl items-end gap-12 px-5 pb-8 pt-32 md:grid-cols-[minmax(0,1fr)_20rem] md:px-8 md:pt-44">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-gold">Behind the reel</p>
          <h1 className="mt-3 font-display text-[clamp(6rem,22vw,15rem)] leading-[0.8] tracking-wide">
            Ab<span className="text-gold text-glow">out</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted">{site.description}</p>
        </div>

        {showPhoto && (
          <Reveal delay={0.2} className="mx-auto w-64 md:w-full">
            <FilmFramePhoto src={about.photo} alt={`Photo of ${site.ownerName}`} />
          </Reveal>
        )}
      </header>

      {/* ---------- 01: About you ---------- */}
      <Chapter number="01" label="Hello" title="The person behind the reel" id="hello-title">
        {about.hello ? (
          <MarkdownText>{about.hello}</MarkdownText>
        ) : (
          <DevNote className="text-muted">write about yourself in src/content/about/hello.md.</DevNote>
        )}
      </Chapter>

      {/* ---------- 02: Why a diary ---------- */}
      <Chapter number="02" label="Why" title="Why a film diary?" id="why-title">
        {about.why ? (
          <MarkdownText>{about.why}</MarkdownText>
        ) : (
          <DevNote className="text-muted">write why you keep this diary in src/content/about/why.md.</DevNote>
        )}
      </Chapter>

      <ScrollTicker />

      {/* ---------- 03: How ratings work ---------- */}
      <Chapter number="03" label="Ratings" title="How I rate" id="ratings-title">
        <div className="grid gap-6 lg:grid-cols-2">
          {/* The scale */}
          <div className="rounded-3xl border border-gold/20 bg-surface p-7">
            <h3 className="font-display text-3xl tracking-wide text-gold">The scale</h3>
            <p className="mt-3 text-cream/85">
              Every title is scored out of five stars. Half stars are allowed.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <StarRating value={3.5} size="lg" />
              <span className="text-sm text-muted">e.g. 3.5 stars</span>
            </div>
          </div>

          {/* The categories */}
          <div className="rounded-3xl border border-gold/20 bg-surface p-7">
            <h3 className="font-display text-3xl tracking-wide text-gold">Five categories + overall</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {ratingCategories.map((category) => (
                <li key={category} className="rounded-full border border-cream/20 px-4 py-1.5 text-sm text-cream">
                  {category}
                </li>
              ))}
              <li className="rounded-full bg-gold px-4 py-1.5 text-sm font-semibold text-ink">Overall</li>
            </ul>
            <p className="mt-4 text-cream/85">
              <strong className="text-gold-light">Overall</strong> is my own score, not an average of the other five.
            </p>
          </div>
        </div>

        {/* Your own extra notes about rating (optional) */}
        {about.ratings ? (
          <div className="mt-8">
            <MarkdownText>{about.ratings}</MarkdownText>
          </div>
        ) : (
          <DevNote className="mt-8 text-muted">
            optional: anything else about how you rate, in src/content/about/ratings.md.
          </DevNote>
        )}
      </Chapter>

      {/* ---------- 04: How the site is built ---------- */}
      <Chapter number="04" label="Build" title="Behind the build" id="build-title">
        <p className="max-w-2xl text-lg text-cream/85">
          REEL DIARY is a hand-built React site. Every title&apos;s page shares the same components but gets its own
          colours, fonts and style through a theme system.
        </p>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {builtWith.map((tool, i) => (
            <Reveal as="li" key={tool.name} delay={(i % 4) * 0.06}>
              <div className="h-full rounded-2xl border border-cream/10 bg-surface p-5 transition duration-300 hover:-translate-y-1 hover:border-gold/50 hover:glow-gold">
                <p className="font-display text-2xl tracking-wide text-cream">{tool.name}</p>
                <p className="mt-1 text-sm text-muted">{tool.role}</p>
              </div>
            </Reveal>
          ))}
        </ul>
        {site.links.github && (
          <a
            href={site.links.github}
            className="mt-8 inline-flex rounded-full border border-gold/60 px-6 py-3 font-semibold text-gold transition hover:bg-gold hover:text-ink"
          >
            See the code on GitHub <span aria-hidden="true">&nbsp;↗</span>
          </a>
        )}
      </Chapter>

      {/* ---------- Closing: where to go next ---------- */}
      <section aria-labelledby="next-title" className="mx-auto max-w-7xl px-5 pb-8 pt-8 md:px-8">
        <Reveal className="rounded-[2rem] border border-gold/25 bg-linear-to-br from-surface to-surface-raised p-8 text-center md:p-14">
          <h2 id="next-title" className="font-display text-5xl tracking-wide md:text-7xl">
            Roll the <span className="text-gold text-glow">reel</span>
          </h2>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/browse"
              className="rounded-full bg-gold px-7 py-3 font-semibold text-ink transition duration-300 hover:-translate-y-0.5 hover:bg-gold-light hover:glow-gold"
            >
              Browse the diary
            </Link>
            {externalLinks.map((link) => (
              <a
                key={link.label}
                href={link.url}
                className="rounded-full border border-cream/30 px-7 py-3 font-semibold text-cream transition hover:border-gold hover:text-gold"
              >
                {link.label} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
          {externalLinks.length === 0 && (
            <DevNote className="mx-auto mt-6 max-w-lg text-muted">your portfolio, GitHub and LinkedIn links in src/config/site.js.</DevNote>
          )}
        </Reveal>
      </section>
    </PageTransition>
  )
}
