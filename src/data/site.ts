/**
 * Single source of truth for site content.
 * Edit copy here rather than inside components.
 */

export const site = {
  name: 'Arshman Ali',
  role: 'Full-Stack Developer',
  email: 'ArshmanAli08@gmail.com',
  url: 'https://arshman.site',
  github: 'https://github.com/arshmanali577',
  githubHandle: 'arshmanali577',
  linkedin: 'https://www.linkedin.com/in/arshman-ali-814702386',
  linkedinHandle: 'arshman-ali',
  available: true,
  // Inferred from UET Lahore / Punjab Group of Colleges — correct if wrong.
  location: 'Lahore, PK',
} as const

export const roles = [
  'Full-Stack Developer',
  'Problem Solver',
  'C++ Enthusiast',
  'Creative Coder',
] as const

export const technologies = [
  'C++',
  'C#',
  'Python',
  'JavaScript',
  'HTML',
  'CSS',
  'Tailwind',
  'Git',
  'GitHub',
] as const

export const stats = [
  { target: '10+', label: 'Projects Built' },
  { target: '3+', label: 'Years Coding' },
  { target: '6', label: 'Technologies' },
  { target: '100%', label: 'Commitment' },
] as const

/**
 * `status: 'current'` gives the timeline node a live pulsing marker.
 * `period` is optional — omitted entries simply render without dates.
 */
export type EducationEntry = {
  institution: string
  programme: string
  /** Compact form for the hero credibility strip. */
  short?: string
  shortInstitution?: string
  period?: string
  detail?: string
  highlight?: string
  status: 'complete' | 'current'
}

export const education: readonly EducationEntry[] = [
  {
    institution: 'University of Engineering and Technology, Lahore',
    programme: "Bachelor's degree — Computer Science",
    short: 'BSc Computer Science',
    shortInstitution: 'UET Lahore',
    period: '2025 – 2029',
    status: 'current',
  },
  {
    institution: 'Punjab Group of Colleges',
    programme: 'ICS — Intermediate in Computer Science',
    short: 'ICS — 1136/1200',
    shortInstitution: 'Punjab Group of Colleges',
    // No dates on the LinkedIn entry, so none are asserted here.
    detail: 'Scored 1136/1200, graduating with an A grade.',
    highlight: '1st position in the district',
    status: 'complete',
  },
]

/**
 * Qualitative levels instead of invented percentages — a self-assigned
 * "82%" reads as filler, and nobody can verify it.
 */
export type SkillLevel = 'Advanced' | 'Proficient'

export const skills: readonly {
  name: string
  category: string
  level: SkillLevel
}[] = [
  { name: 'C#', category: 'Languages', level: 'Advanced' },
  { name: 'C++', category: 'Languages', level: 'Advanced' },
  { name: 'Python', category: 'Languages', level: 'Proficient' },
  { name: 'HTML', category: 'Web', level: 'Advanced' },
  { name: 'CSS / Tailwind', category: 'Web', level: 'Advanced' },
  { name: 'JavaScript', category: 'Web', level: 'Proficient' },
]
