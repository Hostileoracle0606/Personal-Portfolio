'use client'

import { useEffect, useState } from 'react'

export default function CoordsTracker() {
  const [coords, setCoords] = useState({ x: '0000', y: '0000' })

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      setCoords({
        x: String(e.clientX).padStart(4, '0'),
        y: String(e.clientY).padStart(4, '0'),
      })
    }
    window.addEventListener('mousemove', handler)
    return () => window.removeEventListener('mousemove', handler)
  }, [])

  return (
    <div className="hero-coords">
      COORDS: {coords.x},{coords.y}<br />
      SYSTEM: <span className="signal">STABLE</span>
    </div>
  )
}
