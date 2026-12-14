// GallerySection.jsx: a wall of stills; click one to see it full screen.
//
// LIBRARY: yet-another-react-lightbox
// A "lightbox" shows an image full screen over the page. This library
// handles swiping, keyboard arrows, Escape to close, zooming and captions,
// and keeps keyboard focus inside the lightbox while it's open (a key
// accessibility need for anything that covers the page).
//
// Gallery items in data.js look like:
//   { image: 'gallery/still-1.jpg', alt: 'What the image shows', caption: 'Optional caption' }

import { useState } from 'react'
import Lightbox from 'yet-another-react-lightbox'
import Captions from 'yet-another-react-lightbox/plugins/captions'
import Counter from 'yet-another-react-lightbox/plugins/counter'
import Zoom from 'yet-another-react-lightbox/plugins/zoom'
import 'yet-another-react-lightbox/styles.css'
import 'yet-another-react-lightbox/plugins/captions.css'
import 'yet-another-react-lightbox/plugins/counter.css'
import ShowImage from '../ui/ShowImage.jsx'
import Reveal from '../ui/Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'
import DevNote from './DevNote.jsx'

export default function GallerySection({ show }) {
  // Which image is open: its position in the list, or -1 for "closed"
  const [openIndex, setOpenIndex] = useState(-1)

  // Only images that actually exist can open in the lightbox
  const items = show.gallery.map((item) => ({ ...item, url: show.image(item.image) }))
  const slides = items
    .filter((item) => item.url)
    .map((item) => ({ src: item.url, alt: item.alt, description: item.caption || undefined }))

  return (
    <section aria-labelledby="gallery-title" id="gallery" className="scroll-mt-32 bg-(image:--t-gradient-page) py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading id="gallery-title" eyebrow="Frames worth keeping" title="Gallery" />

        {items.length === 0 && (
          <DevNote className="mt-8 text-t-heading">
            add stills to the `gallery` list in data.js, with the images in images/gallery/.
          </DevNote>
        )}

        {/* CSS columns make a "masonry" wall: images of different heights
            stack neatly without gaps. break-inside-avoid keeps each in one piece. */}
        <ul className="mt-12 columns-2 gap-4 md:columns-3 md:gap-6">
          {items.map((item, i) => {
            const slideIndex = slides.findIndex((slide) => slide.src === item.url)
            return (
              <Reveal as="li" key={i} delay={(i % 3) * 0.08} className="mb-4 break-inside-avoid md:mb-6">
                {item.url ? (
                  <button
                    type="button"
                    onClick={() => setOpenIndex(slideIndex)}
                    aria-label={`Open full screen: ${item.alt || `image ${i + 1}`}`}
                    className="group relative block w-full overflow-hidden rounded-[1.25rem] ring-1 ring-t-border transition duration-500 ease-cinematic hover:-translate-y-1 hover:shadow-[0_24px_50px_-20px_var(--t-heading)]"
                  >
                    <img
                      src={item.url}
                      alt=""
                      loading="lazy"
                      className="w-full transition duration-700 ease-cinematic group-hover:scale-105"
                    />
                    {/* Zoom icon appears on hover */}
                    <span
                      aria-hidden="true"
                      className="absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-black/50 text-white opacity-0 backdrop-blur transition group-hover:opacity-100 group-focus-visible:opacity-100"
                    >
                      <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                        <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                      </svg>
                    </span>
                  </button>
                ) : (
                  <ShowImage
                    show={show}
                    file={item.image}
                    alt={item.alt}
                    className={`w-full rounded-[1.25rem] ${i % 3 === 1 ? 'aspect-[3/4]' : 'aspect-[4/3]'}`}
                  />
                )}
                {item.caption && <p className="mt-2 px-1 text-sm text-t-muted">{item.caption}</p>}
              </Reveal>
            )
          })}
        </ul>
      </div>

      <Lightbox
        open={openIndex >= 0}
        index={openIndex}
        close={() => setOpenIndex(-1)}
        slides={slides}
        plugins={[Captions, Counter, Zoom]}
        captions={{ descriptionTextAlign: 'center' }}
        // Hide prev/next arrows when there's only one image
        render={slides.length <= 1 ? { buttonPrev: () => null, buttonNext: () => null } : undefined}
        styles={{ container: { backgroundColor: 'rgb(12 10 9 / 0.96)' } }}
      />
    </section>
  )
}
