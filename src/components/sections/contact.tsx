import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Check, Copy, Mail } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { GithubIcon, LinkedinIcon } from '@/components/site/brand-icons'
import { Reveal } from '@/components/site/reveal'
import { SectionHeader } from '@/components/site/section-header'
import { site } from '@/data/site'

const methods = [
  {
    icon: Mail,
    label: 'Email',
    value: site.email,
    href: `mailto:${site.email}`,
    external: false,
  },
  {
    icon: LinkedinIcon,
    label: 'LinkedIn',
    value: site.linkedinHandle,
    href: site.linkedin,
    external: true,
  },
  {
    icon: GithubIcon,
    label: 'GitHub',
    value: site.githubHandle,
    href: site.github,
    external: true,
  },
]

export function Contact() {
  const [copied, setCopied] = useState(false)
  const timerRef = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timerRef.current), [])

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(site.email)
    } catch {
      // Clipboard API is unavailable on insecure origins — fall back.
      const ta = document.createElement('textarea')
      ta.value = site.email
      ta.setAttribute('readonly', '')
      ta.style.position = 'fixed'
      ta.style.opacity = '0'
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      ta.remove()
    }
    setCopied(true)
    window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => setCopied(false), 2200)
  }, [])

  return (
    <section id="contact" className="relative z-3 px-[5%] py-32">
      <SectionHeader tag="GET IN TOUCH" title="Let's Work Together" />

      <div className="mx-auto max-w-[820px] text-center">
        <Reveal>
          <p className="mb-11 text-lg text-muted-foreground">
            Have a project in mind, or just want to say hi? My inbox is always open — I&apos;ll get
            back to you as soon as I can.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mb-10 grid gap-5 sm:grid-cols-3">
          {methods.map(({ icon: Icon, label, value, href, external }) => (
            <a
              key={label}
              href={href}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="flex flex-col items-center gap-2 rounded-2xl border border-border bg-white/[0.03] px-5 py-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-white/15 hover:bg-white/[0.06]"
            >
              <span className="mb-1 flex size-14 items-center justify-center rounded-xl bg-white/[0.06]">
                <Icon className="size-6 text-brand-2" />
              </span>
              <span className="text-[0.82rem] text-muted-foreground">{label}</span>
              <span className="font-semibold break-words text-foreground">{value}</span>
            </a>
          ))}
        </Reveal>

        <Reveal delay={0.15}>
          <div className="flex flex-col flex-wrap justify-center gap-4 sm:flex-row">
            <Button asChild variant="brand" size="lg">
              <a href={`mailto:${site.email}`}>
                <Mail /> Send a Message
              </a>
            </Button>
            <Button variant="secondary" size="lg" onClick={copyEmail}>
              {copied ? <Check /> : <Copy />}
              {copied ? 'Copied!' : 'Copy Email'}
            </Button>
          </div>
        </Reveal>
      </div>

      <AnimatePresence>
        {copied && (
          <motion.div
            role="status"
            initial={{ opacity: 0, y: 20, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 20, x: '-50%' }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-24 left-1/2 z-300 rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background sm:bottom-8"
          >
            Email copied to clipboard ✓
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
