import { Project } from './types/project'

export const projects: Project[] = [
  {
    slug: 'entropy-garden',
    title: 'The Entropy Garden',
    subtitle: 'Portfolio / This site',
    description: 'A brutalist terminal-aesthetic portfolio built with controlled chaos. Chladni patterns, mechanical snap animations, live GitHub commits.',
    status: 'ONGOING',
    tags: ['next.js', 'canvas', 'design'],
    year: '2025',
    redactedLines: ['Built in public.', 'Zero UI libraries.'],
  },
  {
    slug: 'null-pointer',
    title: 'Nullpointer Exceptions',
    subtitle: 'Data visualization',
    description: 'Visualizing memory leak patterns as generative art. Each leak becomes a unique visual signature.',
    status: 'SHIPPED',
    tags: ['generative', 'data', 'creative code'],
    year: '2024',
    redactedLines: ['3,000 memory states mapped.', 'Used in production monitoring.'],
  },
]
