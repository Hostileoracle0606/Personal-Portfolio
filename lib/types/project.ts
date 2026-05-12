export type ProjectStatus = 'RESEARCH' | 'BUILD' | 'SHIPPED' | 'ONGOING'

export interface ProjectStory {
  inspiration?: string
  whatItDoes?: string
  howBuilt?: string
  challenges?: string
  accomplishments?: string
  learned?: string
  next?: string
}

export interface ProjectLinks {
  github?: string
  devpost?: string
  demo?: string
  paper?: string
  linkedin?: string
}

export interface Project {
  slug: string
  title: string
  subtitle: string
  description: string
  status: ProjectStatus
  tags: string[]
  year: string
  redactedLines: string[]
  link?: string
  event?: string
  role?: string
  team?: string
  featuredImage?: string
  videoUrl?: string
  gallery?: { src: string; caption?: string }[]
  story?: ProjectStory
  links?: ProjectLinks
  metrics?: { label: string; value: string }[]
}
