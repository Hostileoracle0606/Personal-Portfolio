import type { ExperienceEntry } from '@/lib/types/experience'

const statusStamp: Record<string, string> = {
  ACTIVE: 'ONGOING',
  COMPLETED: 'SHIPPED',
  PUBLISHED: 'SHIPPED',
  ONGOING: 'ONGOING',
  INCOMING: 'BUILD',
}

export default function ExperienceCard({
  entry,
  featured = false,
}: {
  entry: ExperienceEntry
  featured?: boolean
}) {
  return (
    <article className={`exp-entry project-card${featured ? ' exp-featured' : ''}`}>
      <div className="exp-entry-head">
        <span className={`project-stamp stamp-${statusStamp[entry.status]}`}>
          {entry.status}
        </span>
        <span className="exp-dates">
          {entry.start} → {entry.end}
        </span>
      </div>
      <div className="exp-title-block">
        <h2 className="project-title exp-title">
          {entry.link ? (
            <a
              href={entry.link}
              target="_blank"
              rel="noopener noreferrer"
              className="exp-title-link"
              aria-label={`${entry.org} on LinkedIn`}
            >
              <span className="exp-title-role">{entry.title}</span>
              <span className="exp-title-sep"> @ </span>
              <span className="exp-title-org">{entry.org}</span>
            </a>
          ) : (
            <>
              <span className="exp-title-role">{entry.title}</span>
              <span className="exp-title-sep"> @ </span>
              <span className="exp-title-org">{entry.org}</span>
            </>
          )}
        </h2>
        {entry.location && <p className="exp-location">{entry.location}</p>}
      </div>
      <ul className="exp-bullets">
        {entry.bullets.map((bullet, i) => (
          <li key={i}>{bullet}</li>
        ))}
      </ul>
      {entry.testimonial && (
        <blockquote className="exp-testimonial">
          <span className="exp-testimonial-mark">&gt;</span>
          <span className="exp-testimonial-quote">{entry.testimonial.quote}</span>
          <span className="exp-testimonial-source">— {entry.testimonial.source}</span>
        </blockquote>
      )}
      <div className="exp-tags">
        {entry.tags.map(tag => (
          <span key={tag} className="tag">
            {tag}
          </span>
        ))}
      </div>
    </article>
  )
}
