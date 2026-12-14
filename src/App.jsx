// App.jsx: decides which page to show for each URL.
//
// REACT IDEA: Components
// A component is a JavaScript function that returns some HTML-like
// code (called JSX). You use it like a custom HTML tag: <HomePage />.
// Websites are built by putting small components inside bigger ones.

import { lazy } from 'react'
import { Routes, Route } from 'react-router'
import { MotionConfig } from 'motion/react'

import Layout from './components/layout/Layout.jsx'
import HomePage from './pages/HomePage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'

// REACT IDEA: lazy loading ("code splitting")
// lazy() loads a page's code only when someone first visits it, instead of
// downloading every page up front. The Home page loads normally, since it's
// where most visitors arrive. While a lazy page downloads (a split second),
// the <Suspense> in Layout.jsx shows a small loading state.
const BrowsePage = lazy(() => import('./pages/BrowsePage.jsx'))
const AboutPage = lazy(() => import('./pages/AboutPage.jsx'))
const ShowPage = lazy(() => import('./pages/ShowPage.jsx'))

export default function App() {
  return (
    // MotionConfig reducedMotion="user": if the visitor has turned on
    // "reduce motion" in their device settings, Motion automatically
    // removes movement from all our animations (fades still work).
    <MotionConfig reducedMotion="user">
      {/* <Routes> looks at the current URL and shows the matching <Route>. */}
      <Routes>
        {/* Every page inside this Route shares the Layout (header + footer). */}
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />                  {/* /              */}
          <Route path="browse" element={<BrowsePage />} />        {/* /browse        */}
          <Route path="about" element={<AboutPage />} />          {/* /about         */}
          <Route path="shows/:id" element={<ShowPage />} />       {/* /shows/miracle */}
          <Route path="*" element={<NotFoundPage />} />           {/* anything else  */}
        </Route>
      </Routes>
    </MotionConfig>
  )
}
