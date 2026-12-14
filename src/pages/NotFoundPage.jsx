// NotFoundPage.jsx: shown for any address that doesn't exist.

import { Link } from 'react-router'
import PageTransition from '../components/ui/PageTransition.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'

export default function NotFoundPage() {
  return (
    <PageTransition>
      <title>Page not found · REEL DIARY</title>
      <PageHeader
        eyebrow="Error 404"
        title="Scene missing"
        intro="This page isn't in the diary. It may have been cut in the edit."
      />
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Link
          to="/browse"
          className="inline-flex rounded-full bg-gold px-7 py-3 font-semibold text-ink transition hover:bg-gold-light"
        >
          Browse all titles
        </Link>
      </div>
    </PageTransition>
  )
}
