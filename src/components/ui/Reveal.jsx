// Reveal.jsx: fades and lifts its contents in when they scroll into view.
// Usage: <Reveal delay={0.1}>…</Reveal>
// `as` lets you choose the HTML element, e.g. <Reveal as="li">.

import { motion } from 'motion/react'

export default function Reveal({ children, delay = 0, as = 'div', className = '' }) {
  // motion.div, motion.li … picked by name. (motion[as] is "motion dot as")
  const MotionTag = motion[as]

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }} // start a little before it's fully visible
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </MotionTag>
  )
}
