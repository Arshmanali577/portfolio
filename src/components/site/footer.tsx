import { Mail } from 'lucide-react'

import { GithubIcon, LinkedinIcon } from '@/components/site/brand-icons'
import { site } from '@/data/site'

const socials = [
  { icon: GithubIcon, href: site.github, label: 'GitHub', external: true },
  { icon: LinkedinIcon, href: site.linkedin, label: 'LinkedIn', external: true },
  { icon: Mail, href: `mailto:${site.email}`, label: 'Email', external: false },
]

export function Footer() {
  return (
    <footer className="relative z-3 border-t border-border px-[5%] pt-12 pb-28 text-center sm:pb-10">
      <div className="mb-6 flex justify-center gap-4">
        {socials.map(({ icon: Icon, href, label, external }) => (
          <a
            key={label}
            href={href}
            aria-label={label}
            {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className="flex size-10.5 items-center justify-center rounded-xl border border-border bg-white/[0.03] text-muted-foreground transition-all duration-300 hover:-translate-y-1 hover:border-brand hover:text-foreground"
          >
            <Icon className="size-5" />
          </a>
        ))}
      </div>
      <p className="text-[0.88rem] text-muted-foreground">
        © {new Date().getFullYear()} {site.name}. Built with passion &amp; code.
      </p>
    </footer>
  )
}
