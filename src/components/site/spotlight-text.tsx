import { useRef, type CSSProperties, type PointerEvent, type ReactNode } from 'react'

import { cn } from '@/lib/utils'

type SpotlightTextProps = {
  children: ReactNode
  className?: string
  /** Radius of the revealed area, in pixels. */
  radius?: number
}

/**
 * Reveals a multi-colour gradient in text under the cursor.
 *
 * The children are rendered twice: the base layer in its normal colour, and an
 * identical gradient-filled copy stacked on top, masked to a soft circle that
 * follows the pointer. Because the copy inherits every font style from the
 * parent, the two layers align exactly without duplicating any typography.
 *
 * Pointer reads are coalesced into one rAF so a fast sweep can't queue up a
 * layout read per event.
 */
export function SpotlightText({ children, className, radius = 180 }: SpotlightTextProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const frame = useRef(0)
  const pos = useRef({ x: -9999, y: -9999 })

  const apply = () => {
    frame.current = 0
    const el = ref.current
    if (!el) return
    el.style.setProperty('--sx', `${pos.current.x}px`)
    el.style.setProperty('--sy', `${pos.current.y}px`)
  }

  const schedule = () => {
    if (!frame.current) frame.current = requestAnimationFrame(apply)
  }

  const handleMove = (e: PointerEvent<HTMLSpanElement>) => {
    if (e.pointerType !== 'mouse') return
    const rect = e.currentTarget.getBoundingClientRect()
    pos.current = { x: e.clientX - rect.left, y: e.clientY - rect.top }
    schedule()
  }

  const handleLeave = () => {
    pos.current = { x: -9999, y: -9999 }
    schedule()
  }

  return (
    <span
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={cn('relative inline-block', className)}
      style={
        {
          '--sx': '-9999px',
          '--sy': '-9999px',
          '--sr': `${radius}px`,
        } as CSSProperties
      }
    >
      <span className="relative">{children}</span>
      <span aria-hidden className="spotlight-text absolute inset-0">
        {children}
      </span>
    </span>
  )
}
