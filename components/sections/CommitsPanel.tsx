'use client'

import { useEffect, useState, useCallback } from 'react'
import type { Commit } from '@/lib/github'
import '@/styles/commits.css'

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 1) return 'just now'
  if (mins < 60) return `${mins}m`
  const hours = Math.floor(mins / 60)
  if (hours < 24) return `${hours}h`
  return `${Math.floor(hours / 24)}d`
}

function heatmapLevel(count: number): string {
  if (count === 0) return '0'
  if (count <= 2) return '1'
  if (count <= 5) return '2'
  if (count <= 9) return '3'
  return '4'
}

export default function CommitsPanel() {
  const [commits, setCommits] = useState<Commit[]>([])
  const [contributions, setContributions] = useState<number[]>([])
  const [lastSync, setLastSync] = useState('--')
  const [filter, setFilter] = useState<string>('all')
  const [repos, setRepos] = useState<string[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  const fetchData = useCallback(async () => {
    try {
      const res = await fetch('/api/commits')
      if (!res.ok) throw new Error('API error')
      const data = await res.json()
      setCommits(data.commits || [])
      setContributions(data.contributions || [])
      setLastSync(new Date().toLocaleTimeString())
      const uniqueRepos = [...new Set((data.commits || []).map((c: Commit) => c.repo))] as string[]
      setRepos(uniqueRepos)
      setError(false)
    } catch {
      setError(true)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchData()
    const interval = setInterval(fetchData, 60000)
    return () => clearInterval(interval)
  }, [fetchData])

  const filtered = filter === 'all' ? commits : commits.filter(c => c.repo === filter)

  return (
    <div className="commits-page">
      <div className="commits-header">
        <div className="commits-title">
          <div className="live-dot" />
          <span className="signal">TRINAB/COMMITS</span>
          <span style={{ color: 'var(--text-dim)' }}>●LIVE</span>
        </div>
        <span className="meta">LAST SYNC: {lastSync}</span>
      </div>

      {/* Repo filter */}
      <div style={{ padding: '16px 32px', display: 'flex', gap: '8px', flexWrap: 'wrap', borderBottom: '1px solid var(--grid-line)' }}>
        {['all', ...repos].map(repo => (
          <button
            key={repo}
            onClick={() => setFilter(repo)}
            style={{
              padding: '4px 12px',
              background: filter === repo ? 'var(--signal)' : 'none',
              color: filter === repo ? 'var(--bg)' : 'var(--text-dim)',
              border: '1px solid var(--grid-line)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.7rem',
              textTransform: 'uppercase',
              cursor: 'crosshair',
            }}
          >
            {repo}
          </button>
        ))}
      </div>

      {loading && (
        <div className="commits-empty">
          <span className="signal">{'>'}</span> FETCHING COMMITS...
        </div>
      )}

      {error && !loading && (
        <div className="commits-empty">
          <span style={{ color: 'var(--secondary)' }}>⚠ NO GITHUB TOKEN SET.</span>{' '}
          Add GITHUB_TOKEN to .env.local to enable live commits.
        </div>
      )}

      {/* Commits feed */}
      {!loading && !error && (
        <ul className="commits-feed">
          {filtered.map(commit => (
            <li key={`${commit.sha}-${commit.repo}`}>
              <a href={commit.url} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
                <div className="commit-row">
                  <span className="commit-repo">{commit.repo}</span>
                  <span className="commit-msg">
                    {commit.message}
                    <span className="commit-sha">{commit.sha}</span>
                  </span>
                  <span className="commit-time">{timeAgo(commit.date)}</span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      )}

      {/* Contribution heatmap */}
      {contributions.length > 0 && (
        <div className="heatmap-section">
          <span className="meta" style={{ display: 'block', marginBottom: '12px' }}>
            Contribution Heatmap — Past Year
          </span>
          <div className="heatmap-grid">
            {contributions.map((count, i) => (
              <div
                key={i}
                className="heatmap-cell"
                data-level={heatmapLevel(count)}
                title={`${count} contributions`}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
