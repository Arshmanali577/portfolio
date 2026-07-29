import { AnimatePresence, motion } from 'motion/react'
import { ArrowUp } from 'lucide-react'

import { useScrolledPast } from '@/hooks/use-active-section'

export function BackToTop() {
  const visible = useScrolledPast(500)

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          whileHover={{ y: -4 }}
          transition={{ duration: 0.3 }}
          // Sits above the mobile nav bar, drops back down once it moves to the top.
          className="bg-gradient-brand fixed right-7 bottom-24 z-180 flex size-12 items-center justify-center rounded-xl text-brand-foreground shadow-[0_10px_30px_-8px_rgba(124,92,255,0.6)] sm:bottom-7"
        >
          <ArrowUp className="size-5" />
        </motion.button>
      )}
    </AnimatePresence>
  )
}
