import { Reveal } from '@/components/site/reveal'
import { SectionHeader } from '@/components/site/section-header'
import { TiltCard } from '@/components/site/tilt-card'
import { skills } from '@/data/site'

const levelStyle: Record<string, string> = {
  Advanced: 'text-brand-2 before:bg-brand-2',
  Proficient: 'text-brand before:bg-brand',
}

export function Skills() {
  return (
    <section id="skills" className="relative z-3 px-[5%] py-32">
      <SectionHeader
        tag="EXPERTISE"
        title="Technical Skills"
        description="Technologies and tools I work with to bring ideas to life."
      />

      <div className="mx-auto grid max-w-[1080px] gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((skill, i) => (
          <Reveal key={skill.name} delay={(i % 3) * 0.07} className="h-full">
            <TiltCard>
              <div className="flex h-full flex-col justify-between p-6">
                <div className="mb-10 flex items-start justify-between">
                  <span className="font-mono text-[0.7rem] tracking-[0.18em] text-muted-foreground uppercase">
                    {skill.category}
                  </span>
                  <span className="font-mono text-[0.7rem] text-white/25">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>

                <div>
                  <h3 className="mb-2 font-display text-2xl font-semibold tracking-tight">
                    {skill.name}
                  </h3>
                  <span
                    className={`inline-flex items-center gap-2 font-mono text-xs before:size-1.5 before:rounded-full before:content-[''] ${levelStyle[skill.level]}`}
                  >
                    {skill.level}
                  </span>
                </div>
              </div>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
