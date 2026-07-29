import { motion, useScroll, useSpring } from 'motion/react'

/** Top-of-viewport reading progress bar. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 40,
    restDelta: 0.001,
  })

  return (
    <motion.div
      aria-hidden
      style={{ scaleX, background: 'var(--gradient-tri)' }}
      className="fixed top-0 left-0 z-200 h-[3px] w-full origin-left shadow-[0_0_12px_rgba(124,92,255,0.7)]"
    />
  )
}
