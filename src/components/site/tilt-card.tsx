import { useRef, type PointerEvent, type ReactNode } from 'react'
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'motion/react'

import { cn } from '@/lib/utils'

type TiltCardProps = {
  children: ReactNode
  className?: string
  /** Maximum tilt in degrees on each axis. */
  max?: number
}

/**
 * Card that tilts toward the cursor in 3D, with a specular glow tracking the
 * pointer. Mouse-only — touch pointers are ignored so tapping a card on a
 * phone doesn't leave it stuck at an angle.
 */
export function TiltCard({ children, className, max = 9 }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null)

  const px = useMotionValue(0)
  const py = useMotionValue(0)

  const config = { stiffness: 150, damping: 18, mass: 0.5 }
  const sx = useSpring(px, config)
  const sy = useSpring(py, config)

  const rotateX = useTransform(sy, (v) => -v * max)
  const rotateY = useTransform(sx, (v) => v * max)

  const glowX = useTransform(sx, (v) => `${50 + v * 60}%`)
  const glowY = useTransform(sy, (v) => `${50 + v * 60}%`)
  const glow = useMotionTemplate`radial-gradient(180px circle at ${glowX} ${glowY}, rgba(124,92,255,0.20), transparent 70%)`

  const handleMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    px.set((e.clientX - rect.left) / rect.width - 0.5)
    py.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const reset = () => {
    px.set(0)
    py.set(0)
  }

  return (
    <div style={{ perspective: 900 }} className="h-full">
      <motion.div
        ref={ref}
        onPointerMove={handleMove}
        onPointerLeave={reset}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className={cn(
          'group relative h-full overflow-hidden rounded-2xl border border-border bg-white/[0.03] transition-colors duration-300 hover:border-white/20',
          className,
        )}
      >
        <motion.div
          aria-hidden
          style={{ background: glow }}
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
        <div className="relative h-full">{children}</div>
      </motion.div>
    </div>
  )
}
