'use client'

import { useEffect, useRef, useState } from 'react'

const SEQUENCE = [
  { text: "I build things.", deleteBackTo: 2 },
  { text: "I research things.", deleteBackTo: 2 },
  { text: "I ask questions...", deleteBackTo: null },
]

const TYPE_SPEED = 70
const DELETE_SPEED = 40
const PAUSE_AFTER = 1400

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
          timeout = setTimeout(tick, TYPE_SPEED)
        }
        return
      }

      // Typing forward
      if (charIndex.current < current.text.length) {
        charIndex.current++
        setDisplayed(current.text.substring(0, charIndex.current))
        timeout = setTimeout(tick, TYPE_SPEED + Math.random() * 40)
      } else {
        if (current.deleteBackTo !== null) {
          isPaused.current = true
          timeout = setTimeout(tick, PAUSE_AFTER)
        }
      }
    }

    timeout = setTimeout(tick, 1200)
    return () => clearTimeout(timeout)
  }, [])

  return (
    <span>
      {displayed}
      <span className="cursor-blink" style={{ marginLeft: '2px' }} />
    </span>
  )
}
