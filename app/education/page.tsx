import { experience } from '@/lib/experience'
import ExperienceCard from '@/components/sections/ExperienceCard'
import '@/styles/projects.css'
import '@/styles/experience.css'

const education = experience.filter(e => e.kind === 'EDUCATION')

export default function EducationPage() {
  return (
    <main style={{ paddingTop: '5rem' }}>
      <div className="grid-12">
        <div className="projects-header">
          <span className="meta">05 // Academic</span>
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
            Education_
          </h1>
          <div className="exp-header-row">
            <p className="exp-tagline">Receipts. The schooling.</p>
          </div>
        </div>

        <section className="exp-section">
          <div className="exp-stack">
            {education.map(entry => (
              <ExperienceCard key={entry.slug} entry={entry} />
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
