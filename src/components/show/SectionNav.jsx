// SectionNav.jsx: a sticky row of links to each section of the show page.
// The section you're currently reading is highlighted ("scroll spy").
//
// BROWSER FEATURE: IntersectionObserver
// It tells us when an element enters or leaves an area of the screen,
// without checking the scroll position constantly. Here the "area" is a
// thin band across the middle of the screen: whichever section crosses
// it is the one you're reading.

import { useEffect, useState } from 'react'

export default function SectionNav({ sections }) {
  const [activeId, setActiveId] = useState(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id)
        })
      },
      // Shrink the "watch area" to a band 45%–50% down the screen
      { rootMargin: '-45% 0px -50% 0px' },
    )

    sections.forEach((section) => {
      const element = document.getElementById(section.id)
      if (element) observer.observe(element)
    })

    return () => observer.disconnect() // stop watching when the page closes
  }, [sections])

  return (
    // top-16 = sits just under the site header (64px)
    <nav aria-label="On this page" className="sticky top-16 z-20 border-b border-t-border bg-t-bg/85 backdrop-blur-md">
      <ul className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-5 py-3 md:px-8 [scrollbar-width:none]">
        {sections.map((section) => {
          const isActive = section.id === activeId
          return (
            <li key={section.id} className="shrink-0">
              <a
                href={`#${section.id}`}
                aria-current={isActive ? 'location' : undefined}
                className={`block rounded-full px-4 py-2 text-sm font-medium transition duration-300 ${
                  isActive
                    ? 'bg-t-button text-t-on-button'
                    : 'text-t-muted hover:bg-t-accent/20'
                }`}
              >
                {section.label}
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
