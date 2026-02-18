export type ProjectStatus = 'RESEARCH' | 'BUILD' | 'SHIPPED' | 'ONGOING'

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
}
