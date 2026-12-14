// SiteFooter.jsx: the footer at the bottom of every page.

import { Link } from 'react-router'
import { site } from '../../config/site.js'
import Logo from './Logo.jsx'

// Turn the links object from site.js into a list, skipping empty ones.
// Object.entries({ github: "url" }) gives [["github", "url"]].
const linkLabels = { portfolio: 'Portfolio', github: 'GitHub', linkedin: 'LinkedIn' }
const externalLinks = Object.entries(site.links)
  .filter(([, url]) => url !== '')
  .map(([key, url]) => ({ label: linkLabels[key], url }))

// Worked out once when the site loads. Components should give the same
// result every time they're drawn, so "what time is it?" lives out here.
const year = new Date().getFullYear()

export default function SiteFooter() {
  return (
    <footer className="relative mt-24 border-t border-gold/15 bg-ink">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-[2fr_1fr_1fr] md:px-8">
        <div>
          <Logo size="lg" />
          <p className="mt-4 max-w-sm text-muted">{site.description}</p>
        </div>

        <nav aria-label="Footer">
          <h2 className="font-display text-xl tracking-widest text-gold">Explore</h2>
          <ul className="mt-3 space-y-2">
            <li><Link to="/" className="text-cream/80 hover:text-gold-light">Home</Link></li>
            <li><Link to="/browse" className="text-cream/80 hover:text-gold-light">Browse</Link></li>
            <li><Link to="/about" className="text-cream/80 hover:text-gold-light">About</Link></li>
          </ul>
        </nav>

        {/* Only shown once at least one link is filled in, in site.js */}
        {externalLinks.length > 0 && (
          <div>
            <h2 className="font-display text-xl tracking-widest text-gold">Elsewhere</h2>
            <ul className="mt-3 space-y-2">
              {externalLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.url} className="text-cream/80 hover:text-gold-light">
                    {link.label} <span aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="border-t border-gold/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 text-sm text-muted md:flex-row md:items-center md:justify-between md:px-8">
          <p>
            © {year} {site.ownerName}. A personal, non-commercial project. Film and TV images belong to their respective owners.
          </p>
          <a href="#top" className="font-semibold text-gold hover:text-gold-light">
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  )
}
