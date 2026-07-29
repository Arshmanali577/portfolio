import { useRef } from 'react'
import { ArrowRight, MapPin } from 'lucide-react'
import { motion, useScroll, useTransform } from 'motion/react'

import { Reveal } from '@/components/site/reveal'
import { SpotlightText } from '@/components/site/spotlight-text'
import { education, roles, site } from '@/data/site'
import { usePointerParallax } from '@/hooks/use-pointer-parallax'
import { useTypewriter } from '@/hooks/use-typewriter'

/**
 * Credibility strip along the bottom of the hero. Derived from the education
 * data rather than retyped, so editing site.ts updates both places at once.
 */
function useCredentials() {
  const current = education.find((e) => e.status === 'current')
  const awarded = education.find((e) => e.highlight)

  return [
    current && {
      label: 'Studying',
      value: current.short ?? current.programme,
      meta: current.shortInstitution ?? current.institution,
    },
    awarded && {
      label: 'Intermediate',
      value: awarded.short ?? awarded.programme,
      meta: awarded.highlight,
      accent: true,
    },
    {
      label: 'Focus',
      value: 'Full-Stack Development',
      meta: 'C++ · C# · Python · JavaScript',
    },
  ].filter(Boolean) as {
    label: string
    value: string
    meta?: string
    accent?: boolean
  }[]
}

export function Hero() {
  const typed = useTypewriter(roles)
  const { x, y } = usePointerParallax()
  const sectionRef = useRef<HTMLElement>(null)
  const credentials = useCredentials()

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const exitY = useTransform(scrollYProgress, [0, 1], [0, -140])
  const exitOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0])
  const exitScale = useTransform(scrollYProgress, [0, 1], [1, 0.94])
  const frameFade = useTransform(scrollYProgress, [0, 0.9], [1, 0.25])

  const wordX = useTransform(x, (v) => v * -18)
  const wordY = useTransform(y, (v) => v * -10)
  const copyX = useTransform(x, (v) => v * -8)
  const copyY = useTransform(y, (v) => v * -5)
  const tiltY = useTransform(x, (v) => v * 3)
  const tiltX = useTransform(y, (v) => v * -2)

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative z-3 flex min-h-dvh px-[5%] pt-4 pb-28 sm:pb-16"
    >
      <motion.div
        style={{ opacity: frameFade }}
        className="relative flex min-h-[85svh] w-full overflow-hidden rounded-[2rem] border border-white/10"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#05050a]/90 via-[#05050a]/40 to-transparent"
        />

        <motion.div
          className="relative z-10 flex w-full flex-col p-7 sm:p-10 lg:p-14"
          style={{ perspective: 1200, y: exitY, opacity: exitOpacity, scale: exitScale }}
        >
          {/* ---- Meta bar ---- */}
          <Reveal y={-16}>
            <div className="flex flex-wrap items-center justify-between gap-4">
              {site.available && (
                <span className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-medium text-white/80 backdrop-blur-sm">
                  <span className="relative size-2 rounded-full bg-emerald-400">
                    <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400 opacity-75" />
                  </span>
                  Available for freelance
                </span>
              )}
              <span className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.18em] text-white/45 uppercase">
                <MapPin className="size-3.5" />
                {site.location}
              </span>
            </div>
          </Reveal>

          {/* ---- Main ---- */}
          <motion.div
            className="flex flex-1 items-center py-12"
            style={{ rotateX: tiltX, rotateY: tiltY, transformStyle: 'preserve-3d' }}
          >
            <div className="grid w-full items-end gap-10 lg:grid-cols-[1.15fr_0.85fr]">
              <motion.div style={{ x: wordX, y: wordY }}>
                <Reveal delay={0.08}>
                  <h1 className="font-display text-[clamp(3.25rem,13vw,10rem)] leading-[0.85] font-bold tracking-[-0.045em] text-[#f2efe6] [text-shadow:0_18px_60px_rgba(0,0,0,0.55)]">
                    <SpotlightText radius={220}>
                      Arshman
                      <span className="align-super text-[0.26em] text-brand">✳</span>
                    </SpotlightText>
                  </h1>
                </Reveal>

                <Reveal delay={0.16}>
                  <div
                    className="mt-5 font-mono text-sm font-bold text-brand-2 sm:text-base"
                    aria-live="polite"
                  >
                    {typed}
                    <span className="animate-blink ml-0.5 inline-block h-[1.1em] w-[2px] translate-y-[0.15em] bg-brand-2" />
                  </div>
                </Reveal>
              </motion.div>

              <motion.div className="lg:pb-2" style={{ x: copyX, y: copyY }}>
                <Reveal delay={0.22}>
                  <p className="mb-7 max-w-[46ch] text-[1.05rem] leading-relaxed text-white/75">
                    Full-stack developer crafting elegant, performant solutions to complex
                    problems — turning ideas into scalable, beautifully-built products.
                  </p>
                </Reveal>

                <Reveal delay={0.28}>
                  <a
                    href="#contact"
                    className="group inline-flex items-center gap-4 rounded-full bg-[#f2efe6] py-2 pr-2 pl-7 text-[#0a0a12] transition-transform hover:-translate-y-0.5"
                  >
                    <span className="font-semibold">Let&apos;s work together</span>
                    <span className="flex size-11 items-center justify-center rounded-full bg-[#0a0a12] text-[#f2efe6] transition-transform group-hover:translate-x-1">
                      <ArrowRight className="size-5" />
                    </span>
                  </a>
                </Reveal>
              </motion.div>
            </div>
          </motion.div>

          {/* ---- Credibility strip ---- */}
          <Reveal delay={0.34}>
            <dl className="grid gap-6 border-t border-white/10 pt-6 sm:grid-cols-3">
              {credentials.map((item) => (
                <div key={item.label}>
                  <dt className="mb-1.5 font-mono text-[0.65rem] tracking-[0.2em] text-white/35 uppercase">
                    {item.label}
                  </dt>
                  <dd>
                    <span className="block text-[0.95rem] font-semibold text-white/90">
                      {item.value}
                    </span>
                    {item.meta && (
                      <span
                        className={
                          item.accent
                            ? 'block text-[0.82rem] text-amber-300'
                            : 'block text-[0.82rem] text-white/45'
                        }
                      >
                        {item.meta}
                      </span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </motion.div>
      </motion.div>
    </section>
  )
}
