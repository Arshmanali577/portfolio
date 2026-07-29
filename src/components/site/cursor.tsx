import { useEffect, useState } from 'react'
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react'

/** Elements that should make the cursor react. */
const INTERACTIVE = 'a, button, [role="button"], input, textarea, select, summary, label'

/**
 * Three-layer custom cursor: a soft glow that trails well behind, a ring that
 * trails slightly, and a dot pinned exactly to the pointer. The staggered
 * spring rates are what make it feel alive rather than glued on.
 *
 * The colour is driven by the same scroll progress that drives the backdrop
 * shader's key light, so cursor and background shift violet -> cyan -> pink
 * together as the page moves.
 *
 * Only mounts on fine-pointer devices with motion enabled — touch users and
 * anyone requesting reduced motion keep their native cursor untouched.
 */
export function Cursor() {
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)
  const [hot, setHot] = useState(false)
  const [pressed, setPressed] = useState(false)

  const x = useMotionValue(-200)
  const y = useMotionValue(-200)

  const ringX = useSpring(x, { stiffness: 380, damping: 32, mass: 0.5 })
  const ringY = useSpring(y, { stiffness: 380, damping: 32, mass: 0.5 })
  const glowX = useSpring(x, { stiffness: 110, damping: 22, mass: 0.9 })
  const glowY = useSpring(y, { stiffness: 110, damping: 22, mass: 0.9 })

  // Same breakpoints as the shader's palette drift.
  const { scrollYProgress } = useScroll()
  const hue = useTransform(scrollYProgress, [0, 0.58, 1], ['#7c5cff', '#00d4ff', '#ff5c9d'])

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduce) return

    setEnabled(true)
    // Scoped to a class so the native cursor returns if this ever unmounts.
    document.documentElement.classList.add('custom-cursor')

    const onMove = (e: MouseEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      setVisible(true)
    }
    const onOver = (e: MouseEvent) => {
      const target = e.target as Element | null
      setHot(Boolean(target?.closest?.(INTERACTIVE)))
    }
    const onLeave = () => setVisible(false)
    const onDown = () => setPressed(true)
    const onUp = () => setPressed(false)

    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mouseover', onOver, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    window.addEventListener('mousedown', onDown, { passive: true })
    window.addEventListener('mouseup', onUp, { passive: true })

    return () => {
      document.documentElement.classList.remove('custom-cursor')
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onOver)
      document.removeEventListener('mouseleave', onLeave)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
    }
  }, [x, y])

  if (!enabled) return null

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      {/* Trailing glow. Negative margins do the centring — Tailwind's
          translate utilities would fight motion for the transform property. */}
      <motion.div
        style={{ x: glowX, y: glowY, backgroundColor: hue }}
        animate={{ opacity: visible ? (hot ? 0.32 : 0.2) : 0, scale: hot ? 1.35 : 1 }}
        transition={{ duration: 0.35 }}
        className="absolute top-0 left-0 -mt-[110px] -ml-[110px] size-[220px] rounded-full mix-blend-screen blur-[60px]"
      />

      {/* Ring */}
      <motion.div
        style={{ x: ringX, y: ringY, borderColor: hue }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: pressed ? 0.8 : hot ? 1.7 : 1,
        }}
        transition={{ duration: 0.22 }}
        className="absolute top-0 left-0 -mt-[18px] -ml-[18px] size-9 rounded-full border-2 mix-blend-screen"
      />

      {/* Precise dot */}
      <motion.div
        style={{ x, y, backgroundColor: hue }}
        animate={{ opacity: visible ? 1 : 0, scale: hot ? 0.4 : 1 }}
        transition={{ duration: 0.18 }}
        className="absolute top-0 left-0 -mt-[3px] -ml-[3px] size-1.5 rounded-full"
      />
    </div>
  )
}
