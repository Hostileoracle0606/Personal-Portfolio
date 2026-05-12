export type ExperienceKind = 'ROLE' | 'EDUCATION' | 'PUBLICATION' | 'TEACH' | 'WIN' | 'BUILD'

export type ExperienceStatus = 'ACTIVE' | 'COMPLETED' | 'PUBLISHED' | 'ONGOING' | 'INCOMING'

export interface ExperienceEntry {
  slug: string
  kind: ExperienceKind
  title: string
  org: string
  location?: string
  start: string
  end: string
  status: ExperienceStatus
  bullets: string[]
  tags: string[]
  testimonial?: { quote: string; source: string }
  link?: string
}
