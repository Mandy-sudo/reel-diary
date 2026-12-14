// HomePage.jsx: the landing page ("/").
// 1. Rotating featured banner   2. Top rated row

import PageTransition from '../components/ui/PageTransition.jsx'
import FeaturedBanner from '../components/home/FeaturedBanner.jsx'
import TopRatedRow from '../components/home/TopRatedRow.jsx'
import { getFeaturedShows, getTopRatedShows } from '../content/loadShows.js'

// Worked out once: the content doesn't change while the site is open.
const featuredShows = getFeaturedShows()
const topRatedShows = getTopRatedShows()

export default function HomePage() {
  return (
    <PageTransition>
      {/* React 19 moves a <title> written anywhere into the page's <head>,
          so each page sets its own browser-tab title. */}
      <title>REEL DIARY · A personal film diary</title>

      {/* Every page needs one main <h1> heading. The banner's titles are <h2>s,
          so this one is visually hidden but read by screen readers. */}
      <h1 className="sr-only">REEL DIARY: a personal diary of the movies and TV shows I've watched</h1>

      {featuredShows.length > 0 && <FeaturedBanner shows={featuredShows} />}
      <TopRatedRow shows={topRatedShows} />
    </PageTransition>
  )
}
