import { MotionConfig } from 'motion/react'
import { Code2, GraduationCap, Home, Mail, User } from 'lucide-react'

import { GenerativeBackdrop } from '@/components/site/generative-backdrop'
import { Cursor } from '@/components/site/cursor'
import { ScrollProgress } from '@/components/site/scroll-progress'
import { Logo } from '@/components/site/logo'
import { Footer } from '@/components/site/footer'
import { BackToTop } from '@/components/site/back-to-top'
import { NavBar, type NavItem } from '@/components/ui/tubelight-navbar'

import { Hero } from '@/components/sections/hero'
import { Marquee } from '@/components/sections/marquee'
import { About } from '@/components/sections/about'
import { Education } from '@/components/sections/education'
import { Skills } from '@/components/sections/skills'
import { Contact } from '@/components/sections/contact'

// `url` must match a `<section id>` for scroll-spy to highlight the tab.
const navItems: NavItem[] = [
  { name: 'Home', url: '#top', icon: Home },
  { name: 'About', url: '#about', icon: User },
  { name: 'Education', url: '#education', icon: GraduationCap },
  { name: 'Skills', url: '#skills', icon: Code2 },
  { name: 'Contact', url: '#contact', icon: Mail },
]

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <GenerativeBackdrop />
      <ScrollProgress />
      <Logo />
      <NavBar items={navItems} />

      <main>
        <Hero />
        <Marquee />
        <About />
        <Education />
        <Skills />
        <Contact />
      </main>

      <Footer />
      <BackToTop />
      <Cursor />
    </MotionConfig>
  )
}
