import { useEffect, useRef, useState } from 'react'
import { useInView } from 'motion/react'

/**
 * Eases a numeric target into view. Preserves any non-numeric suffix,
 * so "10+" and "100%" animate their digits and keep the symbol.
 */
export function CountUp({ target, duration = 1500 }: { target: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })
  const [display, setDisplay] = useState('0')

  useEffect(() => {
    if (!inView) return

    const value = Number.parseInt(target, 10) || 0
    const suffix = target.replace(/[\d.]/g, '')

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(target)
      return
    }

    let raf = 0
    let start: number | null = null

    const step = (ts: number) => {
      if (start === null) start = ts
      const progress = Math.min((ts - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(Math.round(value * eased) + suffix)
      if (progress < 1) raf = requestAnimationFrame(step)
    }

    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [inView, target, duration])

  return <span ref={ref}>{display}</span>
}
