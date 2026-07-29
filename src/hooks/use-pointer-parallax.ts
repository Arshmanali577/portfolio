import { useEffect } from 'react'
import { useMotionValue, useSpring } from 'motion/react'

/**
 * Normalised pointer position (-1..1 on both axes), spring-smoothed.
 * Inert on touch devices and when reduced motion is requested, so the
 * values simply stay at 0 and every derived transform resolves to none.
 */
export function usePointerParallax() {
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const springConfig = { stiffness: 60, damping: 20, mass: 0.6 }
  const smoothX = useSpring(x, springConfig)
  const smoothY = useSpring(y, springConfig)

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduce) return

    const onMove = (e: MouseEvent) => {
      x.set((e.clientX / window.innerWidth) * 2 - 1)
      y.set((e.clientY / window.innerHeight) * 2 - 1)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [x, y])

  return { x: smoothX, y: smoothY }
}
