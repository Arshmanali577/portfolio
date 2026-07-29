import { useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'motion/react'
import type { LucideIcon } from 'lucide-react'

import { useActiveSection } from '@/hooks/use-active-section'
import { cn } from '@/lib/utils'

export interface NavItem {
  name: string
  /** In-page anchor, e.g. `#about`. Must match a `<section id>`. */
  url: string
  icon: LucideIcon
}

interface NavBarProps {
  items: NavItem[]
  className?: string
}

/** How long a click's optimistic highlight holds before scroll position wins. */
const CLICK_HOLD_MS = 900

export function NavBar({ items, className }: NavBarProps) {
  const activeSection = useActiveSection()
  const [pending, setPending] = useState<string | null>(null)
  const timerRef = useRef<number | undefined>(undefined)

  // Smooth-scrolling means the section under the nav lags a click by a few
  // hundred ms. Hold the clicked tab until scrolling catches up, then hand
  // control back to the scroll position.
  useEffect(() => () => window.clearTimeout(timerRef.current), [])

  const scrollActive = useMemo(
    () => items.find((item) => item.url === `#${activeSection}`)?.name,
    [items, activeSection],
  )

  useEffect(() => {
    if (pending && scrollActive === pending) setPending(null)
  }, [scrollActive, pending])

  const activeName = pending ?? scrollActive ?? items[0]?.name

  const handleClick = (name: string) => {
    setPending(name)
    window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => setPending(null), CLICK_HOLD_MS)
  }

  if (items.length === 0) return null

  return (
    <nav
      aria-label="Primary"
      className={cn(
        'fixed bottom-0 left-1/2 z-150 mb-6 -translate-x-1/2 pb-[env(safe-area-inset-bottom)] sm:top-0 sm:bottom-auto sm:mb-0 sm:pt-6',
        className,
      )}
    >
      {/* Tighter spacing on small screens so five icon-only tabs still fit
          inside a 320px viewport without the pill overflowing. */}
      <div className="flex items-center gap-1 rounded-full border border-border bg-background/5 px-1 py-1 shadow-lg backdrop-blur-lg sm:gap-3">
        {items.map((item) => {
          const Icon = item.icon
          const isActive = activeName === item.name

          return (
            <a
              key={item.name}
              href={item.url}
              aria-label={item.name}
              aria-current={isActive ? 'page' : undefined}
              onClick={() => handleClick(item.name)}
              className={cn(
                'relative cursor-pointer rounded-full px-4 py-2 text-sm font-semibold text-foreground/80 transition-colors hover:text-primary sm:px-6',
                isActive && 'bg-muted text-primary',
              )}
            >
              <span className="hidden md:inline">{item.name}</span>
              <span className="md:hidden">
                <Icon size={18} strokeWidth={2.5} aria-hidden />
              </span>

              {isActive && (
                <motion.div
                  layoutId="tubelight"
                  className="absolute inset-0 -z-10 w-full rounded-full bg-primary/5"
                  initial={false}
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                >
                  {/* The "tube" — sits above the pill on desktop, below on mobile. */}
                  <div className="absolute -top-2 left-1/2 h-1 w-8 -translate-x-1/2 rounded-t-full bg-primary max-sm:-bottom-2 max-sm:top-auto max-sm:rounded-t-none max-sm:rounded-b-full">
                    <div className="absolute -top-2 -left-2 h-6 w-12 rounded-full bg-primary/20 blur-md" />
                    <div className="absolute -top-1 h-6 w-8 rounded-full bg-primary/20 blur-md" />
                    <div className="absolute top-0 left-2 h-4 w-4 rounded-full bg-primary/20 blur-sm" />
                  </div>
                </motion.div>
              )}
            </a>
          )
        })}
      </div>
    </nav>
  )
}
