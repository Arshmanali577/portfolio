import { CountUp } from '@/components/site/count-up'
import { Reveal } from '@/components/site/reveal'
import { SectionHeader } from '@/components/site/section-header'
import { stats } from '@/data/site'

export function About() {
  return (
    <section id="about" className="relative z-3 px-[5%] py-32">
      <SectionHeader
        tag="ABOUT ME"
        title="Who I Am"
        description="Passionate developer with a love for clean code and thoughtful design."
      />

      <div className="mx-auto grid max-w-[1200px] items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
        <Reveal className="space-y-5 text-[1.08rem] text-muted-foreground">
          <p>
            I&apos;m a <strong className="font-semibold text-foreground">full-stack developer</strong>{' '}
            with a passion for creating exceptional digital experiences. With expertise across
            modern languages and web technologies, I transform ideas into elegant, efficient
            solutions.
          </p>
          <p>
            My approach blends{' '}
            <strong className="font-semibold text-foreground">technical excellence</strong> with
            creative problem-solving — ensuring every project not only meets requirements but
            exceeds expectations.
          </p>
          <p>
            When I&apos;m not coding, you&apos;ll find me exploring new technologies, contributing
            to open source, and constantly sharpening my craft.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="grid grid-cols-2 gap-5">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-border bg-white/[0.03] p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-white/15 hover:bg-white/[0.06]"
            >
              <div className="text-gradient mb-2 font-display text-[2.6rem] leading-none font-extrabold tracking-[-1px]">
                <CountUp target={stat.target} />
              </div>
              <div className="text-[0.92rem] text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
