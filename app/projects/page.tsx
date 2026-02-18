import { projects } from '@/lib/projects'
import Link from 'next/link'
import '@/styles/projects.css'

export default function ProjectsPage() {
  return (
    <main style={{ paddingTop: '80px' }}>
      <div className="grid-12">
        <div className="projects-header">
          <span className="meta">02 // Work</span>
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(3rem, 6vw, 6rem)',
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '-0.04em',
            lineHeight: 0.9,
            marginTop: '16px',
          }}>
            Projects_
          </h1>
        </div>
        <div className="projects-grid">
          {projects.map(project => (
            <Link key={project.slug} href={`/projects/${project.slug}`} className="project-card">
              <div>
                <span className={`project-stamp stamp-${project.status}`}>
                  {project.status}
                </span>
                <h2 className="project-title">{project.title}</h2>
                <p className="project-sub">{project.subtitle} — {project.year}</p>
                <p className="project-desc">{project.description}</p>
                <div style={{ marginTop: '16px' }}>
                  {project.redactedLines.map((line, i) => (
                    <span key={i} className="redacted-line">{line}</span>
                  ))}
                </div>
              </div>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '16px' }}>
                {project.tags.map(tag => (
                  <span key={tag} className="tag">{tag}</span>
                ))}
              </div>
              <span className="project-arrow">↘</span>
            </Link>
          ))}
        </div>
      </div>
    </main>
  )
}
