export type PostType = 'note' | 'log'

export interface BlogPost {
  slug: string
  type: PostType
  title: string
  date: string
  excerpt: string
  tags: string[]
  iteration?: number
  status?: 'ongoing' | 'shipped' | 'paused'
  readTime?: number
  content?: string
}
