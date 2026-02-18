'use client'

import { useEffect, useRef } from 'react'

interface ChladniConfig {
  n: number
  m: number
  step: number
  opacity: number
  color: string
}

const DEFAULT_CONFIG: ChladniConfig = {
  n: 2,
  m: 5,
  step: 8,
  opacity: 0.4,
  color: 'rgba(207, 255, 4, 0.15)',
}

export default function ChladniCanvas(config: Partial<ChladniConfig> = {}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const rafRef = useRef<number>(0)
  const cfg = { ...DEFAULT_CONFIG, ...config }

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.fillStyle = cfg.color

      const t = Date.now() * 0.0004
      const oscN = cfg.n + Math.sin(t) * 0.6
      const oscM = cfg.m + Math.cos(t * 0.7) * 0.6

      for (let x = 0; x < canvas.width; x += cfg.step) {
        for (let y = 0; y < canvas.height; y += cfg.step) {
          const nx = (x / canvas.width) * 2 - 1
          const ny = (y / canvas.height) * 2 - 1
          const value =
            Math.cos(oscN * Math.PI * nx) * Math.cos(oscM * Math.PI * ny) -
            Math.cos(oscM * Math.PI * nx) * Math.cos(oscN * Math.PI * ny)

          if (Math.abs(value) < 0.15) {
            ctx.fillRect(x, y, 2, 2)
          }
        }
      }

      rafRef.current = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        zIndex: -1,
        opacity: cfg.opacity,
        pointerEvents: 'none',
      }}
    />
  )
}
