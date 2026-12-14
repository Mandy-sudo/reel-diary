// ShowPage.jsx: one page per title ("/shows/:id", e.g. /shows/miracle).
//
// The page is wrapped in the title's theme class (e.g. "theme-miracle"),
// which sets the --t- colour and font variables every section uses.
// Same components for every title, a different world for each one.

import { useParams } from 'react-router'
import PageTransition from '../components/ui/PageTransition.jsx'
import NotFoundPage from './NotFoundPage.jsx'
import ShowHero from '../components/show/ShowHero.jsx'
import SectionNav from '../components/show/SectionNav.jsx'
import AboutSection from '../components/show/AboutSection.jsx'
import CharactersSection from '../components/show/CharactersSection.jsx'
import HighlightsSection from '../components/show/HighlightsSection.jsx'
import WatchListenSection from '../components/show/WatchListenSection.jsx'
import GallerySection from '../components/show/GallerySection.jsx'
import RatingSection from '../components/show/RatingSection.jsx'
import ReviewSection from '../components/show/ReviewSection.jsx'
import ShowFooterBand from '../components/show/ShowFooterBand.jsx'
import { isDev } from '../utils/env.js'
import { getShowById } from '../content/loadShows.js'
import { getTheme } from '../themes/themes.js'

export default function ShowPage() {
  // useParams reads the ":id" part of the URL: /shows/miracle → { id: "miracle" }
  const { id } = useParams()
  const show = getShowById(id)

  // No title with that id? Show the "not found" page instead.
  if (!show) return <NotFoundPage />

  const theme = getTheme(show.theme)
  const isTv = show.type === 'tv'
  const isFinished = show.status === 'watched'
  const highlightItems = isTv ? show.episodes : show.scenes
  const highlightsId = isTv ? 'episodes' : 'scenes'

  // Which sections appear on this page.
  // - Empty sections are hidden on the live site, but shown during
  //   development (isDev) so you can see what's left to fill in.
  // - My Rating and My Review stay hidden while you're still watching.
  // Object.values(...).some(...) asks: "is ANY diary field filled in?"
  const hasDiary = Object.values(show.diary).some((value) =>
    Array.isArray(value) ? value.length > 0 : value !== '' && value != null,
  )

  const visible = {
    characters: show.characters.length > 0 || isDev,
    highlights: highlightItems.length > 0 || isDev,
    watchListen: show.trailerYoutubeId !== '' || show.soundtrack.length > 0 || isDev,
    gallery: show.gallery.length > 0 || isDev,
    rating: isFinished && (show.rating.overall != null || isDev),
    review: isFinished && (show.review !== '' || hasDiary || isDev),
  }

  // Links for the sticky section nav, only for sections that are shown
  const navSections = [
    { id: 'about', label: 'About', visible: true },
    { id: 'characters', label: 'Characters', visible: visible.characters },
    { id: highlightsId, label: isTv ? 'Episodes' : 'Scenes', visible: visible.highlights },
    { id: 'watch-listen', label: 'Watch & Listen', visible: visible.watchListen },
    { id: 'gallery', label: 'Gallery', visible: visible.gallery },
    { id: 'rating', label: 'My Rating', visible: visible.rating },
    { id: 'review', label: 'My Review', visible: visible.review },
  ].filter((section) => section.visible)

  return (
    <PageTransition>
      <title>{`${show.title} (${show.year}) · REEL DIARY`}</title>

      {/* The theme wrapper: colours + fonts for everything inside.
          key={show.id}: when you go from one title to the next, React sees a
          new key and builds the page fresh, so nothing carries over (a
          playing trailer, revealed spoilers, the open gallery image). */}
      <div key={show.id} className={`${theme.className} bg-t-bg font-t-body text-t-text`}>
        <ShowHero show={show} theme={theme} />
        <SectionNav sections={navSections} />
        <AboutSection show={show} />
        {visible.characters && <CharactersSection show={show} />}
        {visible.highlights && <HighlightsSection show={show} id={highlightsId} />}
        {visible.watchListen && <WatchListenSection show={show} />}
        {visible.gallery && <GallerySection show={show} />}
        {visible.rating && <RatingSection show={show} />}
        {visible.review && <ReviewSection show={show} theme={theme} />}
        <ShowFooterBand show={show} />
      </div>
    </PageTransition>
  )
}
