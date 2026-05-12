'use client'

import { useEffect, useLayoutEffect, useRef, useState } from 'react'

// Typewriter sequence — just the ending phrase
const SEQUENCE = [
  { text: 'build things.', deleteBackTo: null }, // final
]

const TYPE_SPEED = 72
const DELETE_SPEED = 32
const PAUSE_AFTER = 1100

export default function HeroStatement() {
  // Reveal phases: 0 = nothing, 1 = "Hi I'm Trinab", 2 = "and I", 3 = typewriter running
  const [phase, setPhase] = useState(0)
  const [typed, setTyped] = useState('')
  const skipIntro = useRef(false)

  // Typewriter refs
  const seqIndex = useRef(0)
  const charIndex = useRef(0)
  const isDeleting = useRef(false)
  const isPaused = useRef(false)
  const typeTimeout = useRef<ReturnType<typeof setTimeout> | null>(null)

  // Skip to final state before paint — no visible flash
  useLayoutEffect(() => {
    if (document.documentElement.classList.contains('intro-skip')) {
      skipIntro.current = true
      setPhase(3)
      setTyped('build things.')
    }
  }, [])

  // Orchestrate phases — only runs on launch (when not skipping)
  useEffect(() => {
    if (skipIntro.current) return
    const t1 = setTimeout(() => setPhase(1), 3500)
    const t2 = setTimeout(() => setPhase(2), 4300)
    const t3 = setTimeout(() => setPhase(3), 4900)
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3) }
  }, [])

  // Typewriter engine — only runs once phase 3 is active
  useEffect(() => {
    if (phase < 3) return
    if (skipIntro.current) return

    const tick = () => {
      const current = SEQUENCE[seqIndex.current]

      if (isPaused.current) {
        isPaused.current = false
        isDeleting.current = true
        typeTimeout.current = setTimeout(tick, DELETE_SPEED)
        return
      }

      if (isDeleting.current) {
        if (charIndex.current > (current.deleteBackTo ?? 0)) {
          charIndex.current--
          setTyped(current.text.substring(0, charIndex.current))
          typeTimeout.current = setTimeout(tick, DELETE_SPEED)
        } else {
          isDeleting.current = false
          seqIndex.current++
          charIndex.current = 0
          typeTimeout.current = setTimeout(tick, TYPE_SPEED * 2)
        }
        return
      }

      if (charIndex.current < current.text.length) {
        charIndex.current++
        setTyped(current.text.substring(0, charIndex.current))
        typeTimeout.current = setTimeout(tick, TYPE_SPEED + Math.random() * 30)
      } else {
        if (current.deleteBackTo !== null) {
          isPaused.current = true
          typeTimeout.current = setTimeout(tick, PAUSE_AFTER)
        }
        // final phrase — stop
      }
    }

    typeTimeout.current = setTimeout(tick, 100)
    return () => { if (typeTimeout.current) clearTimeout(typeTimeout.current) }
  }, [phase])

  return (
    <h1 className="hero-statement">
      {/* Phase 1: "Hi, I'm Trinab" */}
      <span className={`hero-line hero-greeting ${phase >= 1 ? 'visible' : ''}`}>
        <span className="hero-greeting-plain">Hi, I&apos;m&nbsp;</span>
        <span className="hero-greeting-name">Trinab</span>
      </span>

      {/* Phase 2: "and I" */}
      <span className={`hero-line hero-conjunction ${phase >= 2 ? 'visible' : ''}`}>
        and I
      </span>

      {/* Phase 3: typewriter */}
      <span className={`hero-line hero-typed ${phase >= 3 ? 'visible' : ''}`}>
        {typed}
        <span className="cursor-blink" />
      </span>
    </h1>
  )
}
