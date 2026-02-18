import { BlogPost, PostType } from './types/blog'

export const posts: BlogPost[] = [
  {
    slug: 'why-i-ask-questions',
    type: 'note',
    title: 'Why I ask questions instead of giving answers',
    date: '2025-02-18',
    excerpt: 'The most useful thing a builder can do is resist the urge to answer too fast.',
    tags: ['thinking', 'process'],
    readTime: 3,
  },
  {
    slug: 'entropy-garden-build-log-1',
    type: 'log',
    title: 'Building this site: week one',
    date: '2025-02-15',
    excerpt: 'Chladni patterns, mechanical CSS, and why I banned smooth transitions.',
    tags: ['dev', 'design', 'portfolio'],
    iteration: 1,
    status: 'ongoing',
    readTime: 8,
  },
  {
    slug: 'industry-patterns-in-chaos',
    type: 'note',
    title: 'Patterns I keep seeing across industries',
    date: '2025-02-10',
    excerpt: "Same problems, different vocabulary. A builder's observation log.",
    tags: ['research', 'industry'],
    readTime: 4,
  },
]

export function getPostsByType(type?: PostType) {
  if (!type) return posts
  return posts.filter(p => p.type === type)
}
