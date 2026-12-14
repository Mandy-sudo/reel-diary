// PageTransition.jsx: fades and lifts each page in when it opens.
//
// LIBRARY: Motion (motion/react)
// Motion makes animations in React easy. A <motion.div> is a normal <div>
// that can animate. You describe the starting look (`initial`) and the
// final look (`animate`), and Motion animates smoothly between them.

import { motion } from 'motion/react'

export default function PageTransition({ children }) {
  // `children` is a special prop: whatever you put between
  // <PageTransition> and </PageTransition> when you use it.
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}     // start invisible, 24px lower
      animate={{ opacity: 1, y: 0 }}      // end fully visible, in place
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} // same curve as --ease-cinematic
    >
      {children}
    </motion.div>
  )
}
