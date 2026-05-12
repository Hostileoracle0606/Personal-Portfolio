'use client'

import { useEffect, useRef, useState } from 'react'

// The sentence reads: "Hi, I'm Trinab — and I [typed part]"
// Sequence types the ending, corrects, lands on final phrase
const SEQUENCE = [
  { text: "build things.", deleteBackTo: 0 },
  { text: "research things.", deleteBackTo: 0 },
  { text: "have questions...", deleteBackTo: null }, // final — stays
]

const TYPE_SPEED = 75
const DELETE_SPEED = 35
const PAUSE_AFTER = 1200

export default function Typewriter() {
  const [displayed, setDisplayed] = useState('')
  const phase = useRef(0)
  const charIndex = useRef(0)
  const isDeleting = useRef(false)
  const isPaused = useRef(false)

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>

    const tick = () => {
      const current = SEQUENCE[phase.current]

      if (isPaused.current) {
        isPaused.current = false
        isDeleting.current = true
        timeout = setTimeout(tick, DELETE_SPEED)
        return
      }

      if (isDeleting.current) {
        if (charIndex.current > (current.deleteBackTo ?? 0)) {
          charIndex.current--
          setDisplayed(current.text.substring(0, charIndex.current))
          timeout = setTimeout(tick, DELETE_SPEED)
        } else {
          isDeleting.current = false
          phase.current++
          charIndex.current = 0
          timeout = setTimeout(tick, TYPE_SPEED * 2)
        }
        return
      }

      if (charIndex.current < current.text.length) {
        charIndex.current++
        setDisplayed(current.text.substring(0, charIndex.current))
        timeout = setTimeout(tick, TYPE_SPEED + Math.random() * 35)
      } else {
        if (current.deleteBackTo !== null) {
          isPaused.current = true
          timeout = setTimeout(tick, PAUSE_AFTER)
        }
      }
    }

    timeout = setTimeout(tick, 900)
    return () => clearTimeout(timeout)
  }, [])

  return (
    <span className="typewriter-ending">
      {displayed}
      <span className="cursor-blink" />
    </span>
  )
}
