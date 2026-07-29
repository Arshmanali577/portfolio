import { Award, GraduationCap } from 'lucide-react'

import { Reveal } from '@/components/site/reveal'
import { SectionHeader } from '@/components/site/section-header'
import { education } from '@/data/site'
import { cn } from '@/lib/utils'

export function Education() {
  if (education.length === 0) return null

  return (
    <section id="education" className="relative z-3 px-[5%] py-32">
      <SectionHeader
        tag="EDUCATION"
        title="Where I Studied"
        description="The academic path behind the code."
      />

      <div className="mx-auto max-w-[760px]">
        <ol className="relative">
          {/* Spine — fades out at the bottom so it doesn't end abruptly. */}
          <span
            aria-hidden
            className="absolute top-2 bottom-2 left-[15px] w-px bg-gradient-to-b from-brand via-brand-2/50 to-transparent"
          />

          {education.map((item, i) => (
            <li key={`${item.institution}-${i}`} className="relative pb-10 pl-12 last:pb-0">
              {/* Node */}
              <span
                aria-hidden
                className={cn(
                  'absolute top-1 left-0 flex size-8 items-center justify-center rounded-full border',
                  item.status === 'current'
                    ? 'border-brand-2/60 bg-brand-2/10 text-brand-2'
                    : 'border-border bg-secondary text-muted-foreground',
                )}
              >
                <GraduationCap className="size-4" />
                {item.status === 'current' && (
                  <span className="absolute inset-0 animate-ping rounded-full bg-brand-2/30" />
                )}
              </span>

              <Reveal delay={i * 0.08}>
                <div className="rounded-2xl border border-border bg-white/[0.03] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/20">
                  <div className="mb-1 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="font-display text-xl font-semibold tracking-tight">
                      {item.institution}
                    </h3>
                    <span className="flex items-center gap-2 font-mono text-xs whitespace-nowrap text-muted-foreground">
                      {item.status === 'current' && (
                        <span className="text-brand-2">In progress</span>
                      )}
                      {item.period}
                    </span>
                  </div>

                  <p className="text-[0.95rem] text-brand-2">{item.programme}</p>

                  {item.detail && (
                    <p className="mt-3 text-[0.95rem] leading-relaxed text-muted-foreground">
                      {item.detail}
                    </p>
                  )}

                  {item.highlight && (
                    <span className="mt-4 inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1.5 text-[0.8rem] font-medium text-amber-300">
                      <Award className="size-3.5" />
                      {item.highlight}
                    </span>
                  )}
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
