import { Reveal } from '@/components/site/reveal'
import { SpotlightText } from '@/components/site/spotlight-text'

type SectionHeaderProps = {
  tag: string
  title: string
  description?: string
}

export function SectionHeader({ tag, title, description }: SectionHeaderProps) {
  return (
    <Reveal className="mb-18 text-center">
      <div className="mb-3.5 font-mono text-[0.85rem] font-bold tracking-wider text-brand-2">
        // {tag}
      </div>
      <h2 className="mb-4 font-display text-[clamp(2rem,5vw,3.2rem)] font-bold tracking-[-1px]">
        <SpotlightText radius={150}>{title}</SpotlightText>
      </h2>
      {description && (
        <p className="mx-auto max-w-[560px] text-[1.05rem] text-muted-foreground">
          {description}
        </p>
      )}
    </Reveal>
  )
}
