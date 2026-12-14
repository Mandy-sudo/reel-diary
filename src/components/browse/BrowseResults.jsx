// BrowseResults.jsx: the filtered, sorted titles as a grid or a list.
//
// Animation ideas used here (Motion):
// - `layout`: when the order changes (sorting) or items disappear (filtering),
//   the remaining cards GLIDE to their new places instead of jumping.
// - AnimatePresence: lets removed cards fade out before they leave the page.
//   mode="popLayout" takes a leaving card out of the layout straight away,
//   so the others can start moving into its place at the same time.

import { AnimatePresence, motion } from 'motion/react'
import ShowCard from '../shows/ShowCard.jsx'
import ShowListItem from './ShowListItem.jsx'

const itemMotion = {
  initial: { opacity: 0, scale: 0.94, y: 16 },
  animate: { opacity: 1, scale: 1, y: 0 },
  exit: { opacity: 0, scale: 0.94, transition: { duration: 0.2 } },
  transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
}

export default function BrowseResults({ shows, view }) {
  const isGrid = view === 'grid'

  return (
    <ul
      // A different `key` per view makes React build a fresh list when you
      // switch views, so the new layout animates in cleanly.
      key={view}
      className={
        isGrid
          ? 'grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 md:gap-x-6 lg:grid-cols-4 xl:grid-cols-5'
          : 'flex flex-col gap-3'
      }
    >
      <AnimatePresence mode="popLayout" initial={true}>
        {shows.map((show, i) => (
          <motion.li
            key={show.id}
            layout
            {...itemMotion}
            // Stagger only the first appearance (small delay per item, capped)
            transition={{ ...itemMotion.transition, delay: Math.min(i, 10) * 0.04 }}
          >
            {isGrid ? <ShowCard show={show} /> : <ShowListItem show={show} />}
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  )
}
