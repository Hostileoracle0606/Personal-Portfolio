'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import '@/styles/nav.css'

const LINKS = [
  { href: '/', label: 'Home', index: '00' },
  { href: '/blog', label: 'Blog', index: '01' },
  { href: '/projects', label: 'Projects', index: '02' },
  { href: '/commits', label: 'Commits', index: '03' },
]

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [labBuffer, setLabBuffer] = useState('')

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const next = (labBuffer + e.key).slice(-2)
      setLabBuffer(next)
      if (next === '??') {
        window.location.href = '/lab'
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [labBuffer])

  return (
    <>
      <button className="nav-trigger" onClick={() => setOpen(true)} aria-label="Open menu">
        _
      </button>

      {open && (
        <div className="nav-overlay open" role="dialog" aria-modal="true">
          <button className="nav-close" onClick={() => setOpen(false)} aria-label="Close menu">
            ×
          </button>
          <ul className="nav-links">
            {LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} onClick={() => setOpen(false)}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="nav-index">
            {LINKS.map((link) => (
              <div key={link.href} style={{ marginBottom: '8px' }}>
                {link.index} — {link.label.toUpperCase()}
              </div>
            ))}
            <div style={{ marginTop: '24px', color: 'var(--text-dimmer)' }}>
              TYPE ?? FOR LAB
            </div>
          </div>
        </div>
      )}
    </>
  )
}
