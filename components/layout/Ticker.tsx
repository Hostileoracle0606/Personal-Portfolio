import '@/styles/ticker.css'

const items: { tag: string; value: string; delta?: string }[] = [
  { tag: 'STATUS', value: 'EXPLORING FALL 2026 INTERNSHIPS' },
  { tag: 'CURRENT ROLE', value: 'SWE INTERN @ TRNDG', delta: 'ACTIVE' },
  { tag: 'BUILDING', value: 'CONTEXTUAL INTELLIGENCE SOLUTIONS', delta: 'WIP' },
]

export default function Ticker() {
  const track = [...items, ...items]
  return (
    <div className="ticker" role="marquee" aria-label="currently">
      <span className="ticker-label">CURRENTLY //</span>
      <div className="ticker-viewport">
        <div className="ticker-track">
          {track.map((item, i) => (
            <span key={i} className="ticker-item">
              <span className="ticker-tag">{item.tag}</span>
              <span className="ticker-value">{item.value}</span>
              {item.delta && <span className="ticker-delta">{item.delta}</span>}
              <span className="ticker-sep">·</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
