import { projects } from '@/lib/projects'
import MediaViewer from '@/components/sections/MediaViewer'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import '@/styles/projects.css'
import '@/styles/project-detail.css'

export function generateStaticParams() {
  return projects.map(p => ({ slug: p.slug }))
}

const sectionMeta: { key: keyof NonNullable<(typeof projects)[number]['story']>; label: string; idx: string }[] = [
  { key: 'inspiration', label: 'Inspiration', idx: '01' },
  { key: 'whatItDoes', label: 'What It Does', idx: '02' },
  { key: 'howBuilt', label: 'How It Was Built', idx: '03' },
  { key: 'challenges', label: 'Challenges', idx: '04' },
  { key: 'accomplishments', label: 'Accomplishments', idx: '05' },
  { key: 'learned', label: 'What I Learned', idx: '06' },
  { key: 'next', label: "What's Next", idx: '07' },
]

export default async function ProjectDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = projects.find(p => p.slug === slug)
  if (!project) notFound()

  const hasStory = project.story && Object.values(project.story).some(Boolean)
  const hasLinks = project.links && Object.values(project.links).some(Boolean)

  return (
    <main className="project-detail">
      <Link href="/projects" className="project-detail-back">
        ← BACK TO PROJECTS
      </Link>

      <header className="project-detail-header">
        <span className="meta">02 // Work / {project.slug}</span>
          <h1 className="project-detail-title">{project.title}</h1>
        <p className="project-detail-sub">
          {project.subtitle}
          {project.event ? ` · ${project.event}` : ''} · {project.year}
        </p>
        <div className="project-detail-tags">
          {project.tags.map(tag => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>
      </header>

      <div className="project-detail-split">
        <aside className="project-detail-media">
          <MediaViewer
            videoUrl={project.videoUrl}
            gallery={project.gallery}
            featuredImage={project.featuredImage}
            title={project.title}
          />
          {project.metrics && project.metrics.length > 0 && (
            <div className="project-detail-metrics">
              {project.metrics.map(m => (
                <div key={m.label} className="metric">
                  <span className="metric-label">{m.label}</span>
                  <span className="metric-value">{m.value}</span>
                </div>
              ))}
            </div>
          )}
          {hasLinks && (
            <div className="project-detail-links">
              {project.links?.demo && (
                <a href={project.links.demo} target="_blank" rel="noopener noreferrer" className="detail-link">
                  TRY IT ↗
                </a>
              )}
              {project.links?.github && (
                <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="detail-link">
                  GITHUB ↗
                </a>
              )}
              {project.links?.devpost && (
                <a href={project.links.devpost} target="_blank" rel="noopener noreferrer" className="detail-link">
                  DEVPOST ↗
                </a>
              )}
              {project.links?.paper && (
                <a href={project.links.paper} target="_blank" rel="noopener noreferrer" className="detail-link">
                  PAPER ↗
                </a>
              )}
              {project.links?.linkedin && (
                <a href={project.links.linkedin} target="_blank" rel="noopener noreferrer" className="detail-link">
                  LINKEDIN ↗
                </a>
              )}
            </div>
          )}
        </aside>

        <article className="project-detail-story">
          <p className="project-detail-lede">{project.description}</p>

          {hasStory ? (
            sectionMeta.map(s => {
              const text = project.story?.[s.key]
              if (!text) return null
              return (
                <section key={s.key} className="story-section">
                  <h2 className="story-heading">
                    <span className="story-idx">{s.idx} //</span>
                    <span>{s.label}</span>
                  </h2>
                  <p className="story-body">{text}</p>
                </section>
              )
            })
          ) : (
            <section className="story-section">
              <h2 className="story-heading">
                <span className="story-idx">01 //</span>
                <span>Notes</span>
              </h2>
              <div className="story-redacted-stack">
                {project.redactedLines.map((line, i) => (
                  <span key={i} className="redacted-line">
                    {line}
                  </span>
                ))}
              </div>
            </section>
          )}
        </article>
      </div>
    </main>
  )
}
