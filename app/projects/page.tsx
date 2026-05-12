import { projects } from '@/lib/projects'
import Link from 'next/link'
import ProjectThumb from '@/components/sections/ProjectThumb'
import '@/styles/projects.css'

export default function ProjectsPage() {
  return (
    <main style={{ paddingTop: '5rem' }}>
      <div className="grid-12">
        <div className="projects-header">
          <span className="meta">02 // Work</span>
          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(3rem, 6vw, 6rem)',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '-0.04em',
              lineHeight: 0.9,
              marginTop: '1rem',
            }}
          >
            Projects_
          </h1>
        </div>
        <div className="projects-grid">
          {projects.map(project => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className={`project-card${project.featuredImage ? ' has-thumb' : ''}`}
            >
              {project.featuredImage && (
                <ProjectThumb
                  videoUrl={project.videoUrl}
                  featuredImage={project.featuredImage}
                  alt={project.title}
                  badge={project.videoUrl ? '▶ DEMO' : `${project.gallery?.length ?? 0} FRAMES`}
                />
              )}
              <div className="project-card-body">
                <div className="project-stamp-row">
                  <span className={`project-stamp stamp-${project.status}`}>{project.status}</span>
                  {project.links?.demo && (
                    <span className="project-stamp stamp-LIVE">LIVE ↗</span>
                  )}
                </div>
                <h2 className="project-title">{project.title}</h2>
                <p className="project-sub">
                  {project.subtitle}
                  {project.event ? ` · ${project.event}` : ''} — {project.year}
                </p>
                <p className="project-desc">{project.description}</p>
                <div style={{ marginTop: '1rem' }}>
                  {project.redactedLines.map((line, i) => (
                    <span key={i} className="redacted-line">
                      {line}
                    </span>
                  ))}
                </div>
              </div>
              <div
                style={{
                  display: 'flex',
                  gap: '0.5rem',
                  flexWrap: 'wrap',
                  marginTop: '1rem',
                }}
              >
                {project.tags.map(tag => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
              <span className="project-arrow">↘</span>
            </Link>
          ))}

          {/* Teaser card — fills the empty grid cell */}
          <div className="project-card teaser-card">
            <div className="teaser-interior">
              <span className="meta">XX // Queued</span>
              <h2 className="teaser-headline">
                More is<br />coming_<span className="cursor-blink" />
              </h2>
              <div className="teaser-body">
                <span className="redacted-line teaser-redacted">████████ ███ ██████████</span>
                <span className="redacted-line teaser-redacted">██████████████ ████ ███</span>
                <span className="redacted-line teaser-redacted">███████ ██████ ███████████</span>
              </div>
              <p className="teaser-footnote">
                Builds in progress. Shipping soon.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
