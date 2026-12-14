// SiteHeader.jsx: the navigation bar at the top of every page.
// - Transparent at the top of the page, darkens and blurs once you scroll.
// - On phones, the links collapse into a "Menu" button.

import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router'
import { site } from '../../config/site.js'
import Logo from './Logo.jsx'

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/browse', label: 'Browse' },
  { to: '/about', label: 'About' },
]

// NavLink gives us `isActive`, which is true when the link matches the
// current page, so we can highlight the page you're on in gold.
function navLinkClass({ isActive }) {
  const base = 'relative py-1 font-display text-2xl tracking-wider transition-colors duration-300'
  return isActive ? `${base} text-gold` : `${base} text-cream/80 hover:text-gold-light`
}

export default function SiteHeader() {
  // REACT IDEA: State (useState)
  // State is data that can change while the page is open. When it
  // changes, React redraws the component automatically.
  // useState(false) returns [currentValue, functionToChangeIt].
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  // Watch the scroll position so the header can change style.
  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > 24)
    }
    handleScroll() // check once straight away
    window.addEventListener('scroll', handleScroll, { passive: true })

    // The "cleanup" function: React runs it when the header is removed,
    // so we don't leave an old scroll listener running.
    return () => window.removeEventListener('scroll', handleScroll)
  }, []) // [] = run only once, when the header first appears

  // Close the phone menu with the Escape key (keyboard accessibility).
  useEffect(() => {
    if (!isMenuOpen) return
    function handleKey(event) {
      if (event.key === 'Escape') setIsMenuOpen(false)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [isMenuOpen])

  const closeMenu = () => setIsMenuOpen(false)

  // The header looks "solid" when scrolled OR when the phone menu is open.
  const solid = isScrolled || isMenuOpen

  return (
    <header
      className={`fixed inset-x-0 top-0 z-30 transition-all duration-500 ease-cinematic ${
        solid
          ? 'border-b border-gold/15 bg-ink/85 backdrop-blur-md'
          : 'border-b border-transparent bg-linear-to-b from-ink/80 to-transparent'
      }`}
    >
      <nav aria-label="Main" className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
        <Link to="/" onClick={closeMenu} aria-label={`${site.name}: home`}>
          <Logo />
        </Link>

        {/* ---------- Desktop links (hidden on phones) ---------- */}
        <div className="hidden items-center gap-8 md:flex">
          <ul className="flex items-center gap-8">
            {navItems.map((item) => (
              // REACT IDEA: Lists and keys
              // .map() turns each item into a <li>. React needs a unique
              // `key` on each one to keep track of them efficiently.
              <li key={item.to}>
                {/* `end` on "/" stops Home being "active" on every page */}
                <NavLink to={item.to} end={item.to === '/'} className={navLinkClass}>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Only shown once you've added your portfolio link in site.js */}
          {site.links.portfolio && (
            <a
              href={site.links.portfolio}
              className="rounded-full border border-gold/60 px-5 py-2 text-sm font-semibold text-gold transition hover:bg-gold hover:text-ink"
            >
              Portfolio <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>

        {/* ---------- Phone menu button ----------
            aria-expanded tells screen readers whether the menu is open. */}
        <button
          type="button"
          className="flex items-center gap-2 rounded-full border border-gold/40 px-4 py-2 text-sm font-semibold uppercase tracking-widest text-gold md:hidden"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? 'Close' : 'Menu'}
        </button>
      </nav>

      {/* ---------- Phone menu panel ----------
          `isMenuOpen && (...)` means: only draw this when isMenuOpen is true. */}
      {isMenuOpen && (
        <div id="mobile-menu" className="border-t border-gold/15 px-5 pb-8 pt-4 md:hidden">
          <ul className="flex flex-col gap-3">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `block font-display text-5xl tracking-wide ${isActive ? 'text-gold text-glow' : 'text-cream'}`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
            {site.links.portfolio && (
              <li>
                <a href={site.links.portfolio} className="block font-display text-5xl tracking-wide text-cream">
                  Portfolio <span aria-hidden="true">↗</span>
                </a>
              </li>
            )}
          </ul>
        </div>
      )}
    </header>
  )
}
