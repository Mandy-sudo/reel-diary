// Layout.jsx: the frame around every page: header, page content, footer.

import { Suspense, useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import SiteHeader from './SiteHeader.jsx'
import SiteFooter from './SiteFooter.jsx'

export default function Layout() {
  const { pathname } = useLocation() // the current URL path, e.g. "/browse"

  // REACT IDEA: useEffect
  // useEffect runs code AFTER React has drawn the page, which is the place
  // for things outside React, like scrolling the browser window.
  // The [pathname] array means: run this again whenever the path changes.
  // Result: opening a new page starts at the top, like a normal website.
  // behavior: 'instant' overrides the smooth scrolling set in index.css,
  // which is for #anchor links. A new page should simply start at the top,
  // not slowly scroll up from the bottom of the old one.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  return (
    <div id="top" className="relative flex min-h-screen flex-col">
      {/* "Skip to content" link: hidden until a keyboard user presses Tab.
          sr-only hides it visually; focus:not-sr-only shows it on focus. */}
      <a
        href="#main"
        className="sr-only z-50 rounded-full bg-gold px-4 py-2 font-semibold text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>

      <SiteHeader />

      {/* <Outlet /> is where React Router puts the current page.
          <Suspense> shows the fallback while a lazy page's code downloads
          (see App.jsx). */}
      <main id="main" className="flex-1">
        <Suspense fallback={<PageLoading />}>
          <Outlet />
        </Suspense>
      </main>

      <SiteFooter />

      {/* Film grain over everything. aria-hidden: screen readers ignore it. */}
      <div aria-hidden="true" className="film-grain fixed inset-0 z-40" />
    </div>
  )
}

// Shown for a moment while a page's code downloads
function PageLoading() {
  return (
    <div role="status" className="grid min-h-screen place-items-center">
      <span className="flex items-center gap-3 text-sm uppercase tracking-[0.3em] text-muted">
        <span aria-hidden="true" className="size-2 animate-ping rounded-full bg-gold" />
        Loading
      </span>
    </div>
  )
}
