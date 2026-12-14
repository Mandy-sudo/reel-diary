// ShowFooterBand.jsx: Section 7. A closing band at the end of the show
// page, in the theme's dark gradient, with links to the previous and
// next titles. The site-wide footer follows it.

import { Link } from 'react-router'
import Reveal from '../ui/Reveal.jsx'
import PrevNextTitles from './PrevNextTitles.jsx'

export default function ShowFooterBand({ show }) {
  return (
    <section aria-label="End of page" className="on-dark bg-(image:--t-gradient-dark) py-20 text-center text-t-on-dark md:py-24">
      <Reveal className="mx-auto max-w-3xl px-5">
        <p className="font-t-hand text-3xl text-t-on-dark-muted">fin.</p>
        <p className="mt-3 font-t-heading text-4xl leading-tight md:text-5xl">{show.title}</p>
        <p className="mt-4 text-t-on-dark/80">Thank you for stopping by.</p>
        {show.credit && (
          <p className="mt-6 text-sm text-t-on-dark/70">
            Images and title © {show.credit}. Used here for a personal, non-commercial diary.
          </p>
        )}

        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <a
            href="#top"
            className="rounded-full bg-t-on-dark px-6 py-3 font-semibold text-t-dark transition hover:-translate-y-0.5"
          >
            Back to top <span aria-hidden="true">↑</span>
          </a>
          <Link
            to="/browse"
            className="rounded-full border border-t-on-dark/40 px-6 py-3 font-semibold text-t-on-dark transition hover:border-t-on-dark"
          >
            All titles
          </Link>
        </div>
      </Reveal>

      <PrevNextTitles show={show} />
    </section>
  )
}
