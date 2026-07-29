import { useRef } from 'react'
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'motion/react'

import { technologies } from '@/data/site'

/** Keeps a value inside [min, max), wrapping around instead of clamping. */
function wrap(min: number, max: number, value: number) {
  const range = max - min
  return ((((value - min) % range) + range) % range) + min
}

/** Baseline drift in percent per second when the page is still. */
const BASE_VELOCITY = 3

export function Marquee() {
  const baseX = useMotionValue(0)
  const directionRef = useRef(1)

  const { scrollY } = useScroll()
  const scrollVelocity = useVelocity(scrollY)
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
    mass: 0.3,
  })
  // Scrolling accelerates the track; scrolling up reverses it.
  const velocityFactor = useTransform(smoothVelocity, [-1200, 1200], [-4, 4], {
    clamp: false,
  })
  // A touch of skew makes fast scrolling feel like the row has weight.
  const skew = useTransform(smoothVelocity, [-2500, 2500], [3, -3], { clamp: true })

  const reduce =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // The track holds two copies of the list, so wrapping over 50% is seamless.
  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`)

  useAnimationFrame((_, delta) => {
    if (reduce) return

    let moveBy = directionRef.current * BASE_VELOCITY * (delta / 1000)

    const factor = velocityFactor.get()
    if (factor < 0) directionRef.current = -1
    else if (factor > 0) directionRef.current = 1

    moveBy += directionRef.current * moveBy * Math.abs(factor)
    baseX.set(baseX.get() + moveBy)
  })

  return (
    <div
      aria-hidden
      className="relative z-3 overflow-hidden border-y border-border bg-white/[0.01] py-10 whitespace-nowrap [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]"
    >
      <motion.div className="inline-flex gap-14" style={{ x, skewX: skew }}>
        {[...technologies, ...technologies].map((tech, i) => (
          <span
            key={`${tech}-${i}`}
            className="font-mono text-xl font-bold text-muted-foreground transition-colors hover:text-foreground"
          >
            {tech}
            <span className="ml-14 align-middle text-[0.9rem] text-brand">✦</span>
          </span>
        ))}
      </motion.div>
    </div>
  )
}
