const statusLeft = [
  { key: 'STATUS', value: 'AVAILABLE — FALL 2026 CO-OP', signal: true },
  { key: 'LOCATION', value: 'WATERLOO, ON' },
]

const statusRight = [
  { key: 'CURRENT', value: '2A · CS · UWATERLOO' },
  { key: 'STACK', value: 'PYTHON · TS · GO · RUST' },
]

type Row = { key: string; value: string; signal?: boolean }

function StatusColumn({ rows }: { rows: Row[] }) {
  return (
    <div className="hero-status-col">
      {rows.map(row => (
        <div key={row.key} className="hero-status-row">
          <span className="hero-status-prefix">&gt;</span>
          <span className="hero-status-key">{row.key}</span>
          <span className="hero-status-sep">//</span>
          <span className={`hero-status-value${row.signal ? ' signal' : ''}`}>{row.value}</span>
        </div>
      ))}
    </div>
  )
}

export default function HeroBand() {
  return (
    <div className="hero-band">
      <div className="hero-status">
        <StatusColumn rows={statusLeft} />
        <StatusColumn rows={statusRight} />
      </div>
    </div>
  )
}
