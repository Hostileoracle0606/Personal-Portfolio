'use client'

import { useLayoutEffect } from 'react'

export default function IntroController() {
  useLayoutEffect(() => {
    const el = document.documentElement
    if (el.hasAttribute('data-intro-fresh')) {
      el.removeAttribute('data-intro-fresh')
      sessionStorage.setItem('sv', '1')
    } else {
      el.classList.add('intro-skip')
    }
  }, [])
  return null
}
