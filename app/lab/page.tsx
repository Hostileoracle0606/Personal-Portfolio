import '@/styles/lab.css'

const entries = [
  {
    date: '2025-02-18',
    content: 'What if the grid is not a structure but a question? What are we organizing toward?',
  },
  {
    date: '2025-02-12',
    content: 'Every industry I look at has the same problem with different vocabulary. Is taxonomy the real product?',
  },
  {
    date: '2025-02-01',
    content: 'Half-built: a tool that maps the "question graph" behind any research paper. Might be useless. Might be everything.',
  },
]

export default function LabPage() {
  return (
    <main className="lab-page">
      <div className="lab-warning">
        ⚠ RESTRICTED ACCESS — YOU FOUND THE LAB
      </div>
      <h1 className="lab-title">
        The<br />
        <span className="signal">Lab_</span>
      </h1>
      <p className="meta" style={{ marginBottom: '3rem' }}>
        Half-finished thoughts. Unresolved questions. Public notebook.
      </p>
      <div className="lab-entries">
        {entries.map((entry, i) => (
          <div key={i} className="lab-entry">
            <span className="lab-entry-date">{entry.date}</span>
            <p className="lab-entry-content">{entry.content}</p>
          </div>
        ))}
      </div>
    </main>
  )
}
