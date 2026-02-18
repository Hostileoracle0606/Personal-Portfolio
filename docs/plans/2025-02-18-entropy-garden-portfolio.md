# The Entropy Garden — Portfolio Website Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Build Trinab's portfolio website — "The Entropy Garden" — a brutalist, terminal-aesthetic personal site with a live GitHub commits feed, blog, and projects showcase.

**Architecture:** Next.js 14 App Router with TypeScript, hand-crafted CSS (no UI library), Canvas API for Chladni pattern backgrounds, GSAP for mechanical scroll animations, and GitHub REST API via Next.js API routes for live commit data.

**Tech Stack:** Next.js 14, TypeScript, GSAP, Canvas API, GitHub REST API, Google Fonts (Space Mono + Space Grotesk), Framer Motion (page transitions only)

---

## Design System Reference

```
Background:   #0D0D0D   (near-black)
Surface:      #141414   (card bg)
Grid lines:   #1E1E1E / #333
Accent:       #CFFF04   (acid yellow — THE signature color)
Secondary:    #FF3C00   (orange-red, sparingly)
Text:         #E8E8E0   (warm white)
Monospace:    #7AFF8C   (terminal green, data/code)
Error/Delete: #FF3C00

Fonts:
  Display:    Space Grotesk (variable weight)
  Body/UI:    Space Mono (monospace throughout)
  Data:       Space Mono (commits, timestamps)

Cursor: crosshair sitewide
Motion: mechanical snap (steps(), not ease) — NO smooth transitions except page-level
Grid: 12-col, zero gap, manual borders, intentional violations
```

## Pages

```
/            Home — hero + Chladni canvas + typewriter tagline
/blog        Two-type feed (Notes + Project Logs)
/projects    Case file dossiers with redacted-reveal hover
/commits     Live GitHub mission control screen
/lab         Hidden — triggered by typing "??" anywhere
```

---

## Task 1: Project Scaffold

**Files:**
- Create: `/Users/trinabgoswamy/portfolio_website/` (Next.js root)

**Step 1: Initialize Next.js project**

```bash
cd /Users/trinabgoswamy/portfolio_website
npx create-next-app@latest . --typescript --tailwind=false --eslint --app --src-dir=false --import-alias="@/*" --use-npm
```

Answer prompts:
- TypeScript: Yes
- ESLint: Yes
- Tailwind: **No** (hand-crafted CSS)
- src/ dir: No
- App Router: Yes
- Import alias: `@/*`

**Step 2: Install dependencies**

```bash
npm install gsap @gsap/react framer-motion
npm install --save-dev @types/node
```

**Step 3: Clean default files**

Delete: `app/globals.css` content (replace entirely), `app/page.tsx` content (replace entirely), `public/` SVGs

**Step 4: Create folder structure**

```bash
mkdir -p app/{blog,projects,commits,lab}
mkdir -p components/{canvas,layout,sections,ui}
mkdir -p lib/{github,types,utils}
mkdir -p styles
```

**Step 5: Commit**

```bash
git init
git add .
git commit -m "feat: scaffold Next.js 14 project for Entropy Garden portfolio"
```

---

## Task 2: Design System & Global CSS

**Files:**
- Create: `styles/tokens.css`
- Create: `styles/globals.css`
- Modify: `app/layout.tsx`

**Step 1: Write design tokens**

Create `styles/tokens.css`:

```css
:root {
  /* Colors */
  --bg: #0D0D0D;
  --surface: #141414;
  --grid-line: #1E1E1E;
  --grid-line-dim: #333;
  --signal: #CFFF04;
  --signal-dim: rgba(207, 255, 4, 0.15);
  --signal-glow: rgba(207, 255, 4, 0.08);
  --secondary: #FF3C00;
  --text: #E8E8E0;
  --text-dim: #666;
  --text-dimmer: #333;
  --terminal-green: #7AFF8C;

  /* Typography */
  --font-mono: 'Space Mono', monospace;
  --font-display: 'Space Grotesk', sans-serif;

  /* Spacing (4px base) */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-6: 24px;
  --space-8: 32px;
  --space-12: 48px;
  --space-16: 64px;
  --space-24: 96px;

  /* Grid */
  --grid-cols: 12;
  --grid-gap: 0px;
}
```

**Step 2: Write global styles**

Create `styles/globals.css`:

```css
@import url('https://fonts.googleapis.com/css2?family=Space+Mono:ital,wght@0,400;0,700;1,400&family=Space+Grotesk:wght@300..700&display=swap');
@import './tokens.css';

*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
  cursor: crosshair;
}

html {
  scroll-behavior: auto; /* No smooth scroll — mechanical */
}

body {
  background-color: var(--bg);
  color: var(--text);
  font-family: var(--font-mono);
  overflow-x: hidden;
  -webkit-font-smoothing: antialiased;
}

/* Scanlines overlay */
body::after {
  content: '';
  position: fixed;
  inset: 0;
  background: repeating-linear-gradient(
    0deg,
    transparent,
    transparent 2px,
    rgba(0, 0, 0, 0.15) 2px,
    rgba(0, 0, 0, 0.15) 4px
  );
  pointer-events: none;
  z-index: 9999;
}

/* Grid utility */
.grid-12 {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: var(--grid-gap);
}

/* Border utilities */
.border-r { border-right: 1px solid var(--grid-line); }
.border-l { border-left: 1px solid var(--grid-line); }
.border-b { border-bottom: 1px solid var(--grid-line); }
.border-t { border-top: 1px solid var(--grid-line); }
.border-signal { border-color: var(--signal) !important; }

/* Typography utilities */
.meta { font-size: 0.7rem; color: var(--text-dim); text-transform: uppercase; letter-spacing: 0.1em; }
.signal { color: var(--signal); }
.terminal { color: var(--terminal-green); }

/* Mechanical snap animation */
@keyframes mechanicalIn {
  0%   { opacity: 0; transform: translateY(8px); }
  49%  { opacity: 0; transform: translateY(8px); }
  50%  { opacity: 1; background: var(--signal); color: var(--bg); transform: translateY(0); }
  100% { background: transparent; color: inherit; }
}

.snap-in {
  opacity: 0;
  animation: mechanicalIn 0.15s steps(2, end) forwards;
}

/* Cursor blink */
@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
}

.cursor-blink {
  display: inline-block;
  width: 10px;
  height: 1.2em;
  background: var(--signal);
  vertical-align: middle;
  animation: blink 1s step-end infinite;
}
```

**Step 3: Update app/layout.tsx**

```tsx
import type { Metadata } from 'next'
import '../styles/globals.css'

export const metadata: Metadata = {
  title: 'Trinab — I have questions',
  description: 'Builder. Researcher. Maker. Always asking questions.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
```

**Step 4: Commit**

```bash
git add styles/ app/layout.tsx
git commit -m "feat: add design system tokens and global CSS"
```

---

## Task 3: Chladni Canvas Component

**Files:**
- Create: `components/canvas/ChladniCanvas.tsx`

**Step 1: Write the component**

```tsx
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
```

**Step 2: Commit**

```bash
git add components/canvas/ChladniCanvas.tsx
git commit -m "feat: add Chladni pattern canvas background component"
```

---

## Task 4: Typewriter Component (with correction)

**Files:**
- Create: `components/ui/Typewriter.tsx`

**Step 1: Write the component**

The sequence types "I build things." → backspaces to "I " → types "research things." → backspaces to "I " → types "ask questions..." → stays.

```tsx
'use client'

import { useEffect, useRef, useState } from 'react'

const SEQUENCE = [
  { text: "I build things.", deleteBackTo: 2 },
  { text: "I research things.", deleteBackTo: 2 },
  { text: "I ask questions...", deleteBackTo: null }, // final — stays
]

const TYPE_SPEED = 70
const DELETE_SPEED = 40
const PAUSE_AFTER = 1400

export default function Typewriter() {
  const [displayed, setDisplayed] = useState('')
  const [showCursor, setShowCursor] = useState(true)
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
        // Finished typing this phrase
        if (current.deleteBackTo !== null) {
          isPaused.current = true
          timeout = setTimeout(tick, PAUSE_AFTER)
        }
        // If deleteBackTo is null, we're done — no more ticking
      }
    }

    timeout = setTimeout(tick, 1200) // Initial delay
    return () => clearTimeout(timeout)
  }, [])

  return (
    <span>
      {displayed}
      <span className="cursor-blink" style={{ marginLeft: '2px' }} />
    </span>
  )
}
```

**Step 2: Commit**

```bash
git add components/ui/Typewriter.tsx
git commit -m "feat: add typewriter component with correction animation"
```

---

## Task 5: Navigation — Brutalist Overlay Menu

**Files:**
- Create: `components/layout/Nav.tsx`
- Create: `styles/nav.css`

**Step 1: Write nav styles**

Create `styles/nav.css`:

```css
.nav-trigger {
  position: fixed;
  top: var(--space-6);
  left: var(--space-6);
  z-index: 1000;
  font-family: var(--font-mono);
  font-size: 1.5rem;
  color: var(--signal);
  background: none;
  border: none;
  cursor: crosshair;
  transition: none;
  letter-spacing: -0.05em;
}

.nav-trigger:hover {
  background: var(--signal);
  color: var(--bg);
}

.nav-overlay {
  position: fixed;
  inset: 0;
  background: var(--bg);
  z-index: 999;
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  align-items: center;
  opacity: 0;
  pointer-events: none;
  transition: none;
}

.nav-overlay.open {
  opacity: 1;
  pointer-events: all;
  animation: mechanicalIn 0.1s steps(1, end) forwards;
}

@keyframes navOpen {
  0%   { opacity: 0; }
  1%   { opacity: 1; background: var(--signal); }
  15%  { background: var(--signal); }
  16%  { background: var(--bg); }
  100% { background: var(--bg); opacity: 1; }
}

.nav-overlay.open {
  animation: navOpen 0.2s steps(3, end) forwards;
  pointer-events: all;
}

.nav-links {
  grid-column: 2 / 8;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.nav-links li {
  border-bottom: 1px solid var(--grid-line);
  padding-bottom: var(--space-4);
}

.nav-links a {
  font-family: var(--font-display);
  font-size: clamp(3rem, 6vw, 7rem);
  font-weight: 700;
  color: var(--text);
  text-decoration: none;
  text-transform: uppercase;
  letter-spacing: -0.04em;
  display: block;
  line-height: 1;
}

.nav-links a:hover {
  color: var(--signal);
}

.nav-index {
  grid-column: 9 / 12;
  font-size: 0.7rem;
  color: var(--text-dim);
  text-transform: uppercase;
  align-self: flex-end;
  padding-bottom: var(--space-6);
}

.nav-close {
  position: absolute;
  top: var(--space-6);
  left: var(--space-6);
  font-family: var(--font-mono);
  font-size: 1.5rem;
  color: var(--signal);
  background: none;
  border: none;
  cursor: crosshair;
}
```

**Step 2: Write Nav component**

Create `components/layout/Nav.tsx`:

```tsx
'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import '../styles/nav.css'

const LINKS = [
  { href: '/', label: 'Home', index: '00' },
  { href: '/blog', label: 'Blog', index: '01' },
  { href: '/projects', label: 'Projects', index: '02' },
  { href: '/commits', label: 'Commits', index: '03' },
]

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [labBuffer, setLabBuffer] = useState('')

  // "??" keyboard shortcut for /lab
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
        <div className={`nav-overlay ${open ? 'open' : ''}`} role="dialog">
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
```

**Step 3: Add Nav to layout**

Modify `app/layout.tsx` — add `<Nav />` inside `<body>`:

```tsx
import Nav from '@/components/layout/Nav'

// inside <body>:
<Nav />
{children}
```

**Step 4: Commit**

```bash
git add components/layout/Nav.tsx styles/nav.css app/layout.tsx
git commit -m "feat: add brutalist overlay nav with ?? lab shortcut"
```

---

## Task 6: Home Page — Hero Section

**Files:**
- Create: `app/page.tsx`
- Create: `styles/home.css`

**Step 1: Write home styles**

Create `styles/home.css`:

```css
.hero {
  min-height: 100vh;
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  align-content: center;
  padding: var(--space-8) var(--space-6);
  position: relative;
  border-bottom: 1px solid var(--grid-line);
}

.hero-coords {
  position: absolute;
  top: var(--space-6);
  right: var(--space-6);
  font-size: 0.7rem;
  color: var(--text-dim);
  text-align: right;
  text-transform: uppercase;
  line-height: 1.8;
}

.hero-fig {
  position: absolute;
  bottom: var(--space-6);
  left: var(--space-6);
  border: 1px solid var(--text-dimmer);
  padding: 4px 8px;
  font-size: 0.65rem;
  color: var(--text-dim);
  text-transform: uppercase;
}

.hero-title {
  grid-column: 2 / 12;
  font-family: var(--font-display);
  font-size: clamp(4rem, 10vw, 12rem);
  font-weight: 700;
  line-height: 0.88;
  text-transform: uppercase;
  letter-spacing: -0.04em;
  mix-blend-mode: exclusion;
  word-break: break-word;
  margin-bottom: var(--space-12);
}

.hero-tagline {
  grid-column: 4 / 10;
  border-left: 2px solid var(--signal);
  padding-left: var(--space-6);
  font-size: clamp(1rem, 2vw, 1.4rem);
  line-height: 1.5;
  min-height: 3em;
  display: flex;
  align-items: flex-start;
  flex-direction: column;
  gap: var(--space-2);
}

.hero-tagline .meta {
  margin-bottom: var(--space-3);
}

/* Navigation cards below fold */
.nav-cards {
  grid-column: 1 / -1;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  margin-top: var(--space-24);
  border-top: 1px solid var(--grid-line);
}

.nav-card {
  padding: var(--space-8) var(--space-6);
  border-right: 1px solid var(--grid-line);
  text-decoration: none;
  color: var(--text);
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  transition: none;
  position: relative;
  overflow: hidden;
}

.nav-card:last-child { border-right: none; }

.nav-card::after {
  content: '↘';
  position: absolute;
  bottom: var(--space-6);
  right: var(--space-6);
  font-size: 1.5rem;
  color: var(--text-dim);
}

.nav-card:hover {
  background: var(--signal);
  color: var(--bg);
}

.nav-card:hover .meta { color: rgba(13,13,13,0.6); }
.nav-card:hover::after { color: var(--bg); }

.nav-card-title {
  font-family: var(--font-display);
  font-size: clamp(1.5rem, 3vw, 2.5rem);
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: -0.03em;
  line-height: 1;
}

.nav-card-desc {
  font-size: 0.8rem;
  color: var(--text-dim);
  max-width: 200px;
  line-height: 1.5;
}

.nav-card:hover .nav-card-desc { color: rgba(13,13,13,0.7); }
```

**Step 2: Write home page**

Create `app/page.tsx`:

```tsx
import ChladniCanvas from '@/components/canvas/ChladniCanvas'
import Typewriter from '@/components/ui/Typewriter'
import CoordsTracker from '@/components/ui/CoordsTracker'
import Link from 'next/link'
import '@/styles/home.css'

export default function HomePage() {
  return (
    <>
      <ChladniCanvas />
      <main>
        <section className="hero">
          <CoordsTracker />
          <h1 className="hero-title">
            Trinab<br />
            <span className="signal">_</span>
          </h1>
          <div className="hero-tagline">
            <span className="meta">Input Stream_</span>
            <Typewriter />
          </div>
          <div className="hero-fig">FIG. A</div>
          <nav className="nav-cards">
            <Link href="/blog" className="nav-card">
              <span className="meta">01 // Writing</span>
              <span className="nav-card-title">Blog_</span>
              <span className="nav-card-desc">Notes and project logs from the process.</span>
            </Link>
            <Link href="/projects" className="nav-card">
              <span className="meta">02 // Work</span>
              <span className="nav-card-title">Projects_</span>
              <span className="nav-card-desc">Case files. Things built. Things shipped.</span>
            </Link>
            <Link href="/commits" className="nav-card">
              <span className="meta">03 // Live</span>
              <span className="nav-card-title">Commits_</span>
              <span className="nav-card-desc">Real-time GitHub activity feed.</span>
            </Link>
          </nav>
        </section>
      </main>
    </>
  )
}
```

**Step 3: Write CoordsTracker component**

Create `components/ui/CoordsTracker.tsx`:

```tsx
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
```

**Step 4: Commit**

```bash
git add app/page.tsx styles/home.css components/ui/CoordsTracker.tsx
git commit -m "feat: build home page hero with Chladni bg, typewriter, and nav cards"
```

---

## Task 7: Blog Page — Two-Type Feed

**Files:**
- Create: `lib/types/blog.ts`
- Create: `lib/blog.ts`
- Create: `app/blog/page.tsx`
- Create: `styles/blog.css`

**Step 1: Define blog types**

Create `lib/types/blog.ts`:

```typescript
export type PostType = 'note' | 'log'

export interface BlogPost {
  slug: string
  type: PostType
  title: string
  date: string        // ISO string
  excerpt: string
  tags: string[]
  iteration?: number  // for logs only — e.g. "v.03"
  status?: 'ongoing' | 'shipped' | 'paused'  // for logs
  readTime?: number   // minutes
  content?: string
}
```

**Step 2: Write sample blog data (static for now)**

Create `lib/blog.ts`:

```typescript
import { BlogPost } from './types/blog'

export const posts: BlogPost[] = [
  {
    slug: 'why-i-ask-questions',
    type: 'note',
    title: 'Why I ask questions instead of giving answers',
    date: '2025-02-18',
    excerpt: 'The most useful thing a builder can do is resist the urge to answer too fast.',
    tags: ['thinking', 'process'],
    readTime: 3,
  },
  {
    slug: 'entropy-garden-build-log-1',
    type: 'log',
    title: 'Building this site: week one',
    date: '2025-02-15',
    excerpt: 'Chladni patterns, mechanical CSS, and why I banned smooth transitions.',
    tags: ['dev', 'design', 'portfolio'],
    iteration: 1,
    status: 'ongoing',
    readTime: 8,
  },
  {
    slug: 'industry-patterns-in-chaos',
    type: 'note',
    title: 'Patterns I keep seeing across industries',
    date: '2025-02-10',
    excerpt: 'Same problems, different vocabulary. A builder\'s observation log.',
    tags: ['research', 'industry'],
    readTime: 4,
  },
]

export function getPostsByType(type?: PostType) {
  if (!type) return posts
  return posts.filter(p => p.type === type)
}
```

**Step 3: Write blog styles**

Create `styles/blog.css`:

```css
.blog-header {
  grid-column: 2 / 12;
  padding: var(--space-16) 0 var(--space-8);
  border-bottom: 1px solid var(--grid-line);
}

.blog-filter {
  grid-column: 2 / 12;
  display: flex;
  gap: 0;
  margin: var(--space-8) 0;
  border: 1px solid var(--grid-line);
  width: fit-content;
}

.filter-btn {
  padding: var(--space-3) var(--space-6);
  background: none;
  border: none;
  font-family: var(--font-mono);
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--text-dim);
  cursor: crosshair;
  border-right: 1px solid var(--grid-line);
  transition: none;
}

.filter-btn:last-child { border-right: none; }

.filter-btn.active {
  background: var(--signal);
  color: var(--bg);
}

.blog-feed {
  grid-column: 2 / 10;
  display: flex;
  flex-direction: column;
}

/* NOTE card — receipt style */
.post-note {
  padding: var(--space-8) 0;
  border-bottom: 1px solid var(--grid-line);
  border-left: 2px solid var(--signal);
  padding-left: var(--space-6);
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  text-decoration: none;
  color: var(--text);
}

.post-note:hover .post-title { color: var(--signal); }

/* LOG card — schematic style */
.post-log {
  padding: var(--space-8);
  border: 1px solid var(--grid-line);
  margin: var(--space-6) 0;
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  text-decoration: none;
  color: var(--text);
  position: relative;
}

.post-log:hover {
  border-color: var(--signal);
}

.post-log-status {
  display: inline-block;
  padding: 2px 8px;
  border: 1px solid;
  font-size: 0.65rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
}

.post-log-status.ongoing { border-color: var(--terminal-green); color: var(--terminal-green); }
.post-log-status.shipped { border-color: var(--signal); color: var(--signal); }
.post-log-status.paused  { border-color: var(--text-dim); color: var(--text-dim); }

.post-iteration {
  position: absolute;
  top: var(--space-6);
  right: var(--space-6);
  font-size: 2rem;
  color: var(--text-dimmer);
  font-family: var(--font-display);
  font-weight: 700;
}

.post-title {
  font-family: var(--font-display);
  font-size: clamp(1.1rem, 2vw, 1.6rem);
  font-weight: 600;
  letter-spacing: -0.02em;
  line-height: 1.2;
}

.post-excerpt {
  font-size: 0.85rem;
  color: var(--text-dim);
  line-height: 1.6;
}

.post-tags {
  display: flex;
  gap: var(--space-2);
  flex-wrap: wrap;
}

.tag {
  font-size: 0.65rem;
  padding: 2px 6px;
  border: 1px solid var(--grid-line);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--text-dim);
}
```

**Step 4: Write blog page**

Create `app/blog/page.tsx`:

```tsx
'use client'

import { useState } from 'react'
import Link from 'next/link'
import { posts } from '@/lib/blog'
import type { PostType } from '@/lib/types/blog'
import '@/styles/blog.css'

export default function BlogPage() {
  const [filter, setFilter] = useState<PostType | 'all'>('all')

  const filtered = filter === 'all' ? posts : posts.filter(p => p.type === filter)

  return (
    <main style={{ paddingTop: '80px' }}>
      <div className="grid-12">
        <div className="blog-header">
          <span className="meta">01 // Writing</span>
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(3rem, 6vw, 6rem)',
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '-0.04em',
            lineHeight: 0.9,
            marginTop: '16px',
          }}>
            Blog_
          </h1>
        </div>

        <div className="blog-filter">
          {(['all', 'note', 'log'] as const).map(type => (
            <button
              key={type}
              className={`filter-btn ${filter === type ? 'active' : ''}`}
              onClick={() => setFilter(type)}
            >
              {type === 'all' ? 'All' : type === 'note' ? 'Notes' : 'Project Logs'}
            </button>
          ))}
        </div>

        <div className="blog-feed">
          {filtered.map(post => (
            post.type === 'note' ? (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="post-note">
                <span className="meta">{post.date} · {post.readTime}min read</span>
                <h2 className="post-title">{post.title}</h2>
                <p className="post-excerpt">{post.excerpt}</p>
                <div className="post-tags">
                  {post.tags.map(tag => <span key={tag} className="tag">{tag}</span>)}
                </div>
              </Link>
            ) : (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="post-log">
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  {post.status && (
                    <span className={`post-log-status ${post.status}`}>{post.status}</span>
                  )}
                  <span className="meta">{post.date}</span>
                </div>
                {post.iteration && (
                  <span className="post-iteration">v.{String(post.iteration).padStart(2, '0')}</span>
                )}
                <h2 className="post-title">{post.title}</h2>
                <p className="post-excerpt">{post.excerpt}</p>
                <div className="post-tags">
                  {post.tags.map(tag => <span key={tag} className="tag">{tag}</span>)}
                </div>
              </Link>
            )
          ))}
        </div>
      </div>
    </main>
  )
}
```

**Step 5: Commit**

```bash
git add lib/ app/blog/ styles/blog.css
git commit -m "feat: add blog page with note/log two-type feed"
```

---

## Task 8: Projects Page — Case File Dossiers

**Files:**
- Create: `lib/types/project.ts`
- Create: `lib/projects.ts`
- Create: `app/projects/page.tsx`
- Create: `styles/projects.css`

**Step 1: Define project types**

Create `lib/types/project.ts`:

```typescript
export type ProjectStatus = 'RESEARCH' | 'BUILD' | 'SHIPPED' | 'ONGOING'

export interface Project {
  slug: string
  title: string
  subtitle: string
  description: string
  status: ProjectStatus
  tags: string[]
  year: string
  redactedLines: string[]  // lines shown as redacted until hover
  link?: string
}
```

**Step 2: Write sample projects data**

Create `lib/projects.ts`:

```typescript
import { Project } from './types/project'

export const projects: Project[] = [
  {
    slug: 'entropy-garden',
    title: 'The Entropy Garden',
    subtitle: 'Portfolio / This site',
    description: 'A brutalist terminal-aesthetic portfolio built with controlled chaos. Chladni patterns, mechanical snap animations, live GitHub commits.',
    status: 'ONGOING',
    tags: ['next.js', 'canvas', 'design'],
    year: '2025',
    redactedLines: ['Built in public.', 'Zero UI libraries.'],
  },
  {
    slug: 'null-pointer',
    title: 'Nullpointer Exceptions',
    subtitle: 'Data visualization',
    description: 'Visualizing memory leak patterns as generative art. Each leak becomes a unique visual signature.',
    status: 'SHIPPED',
    tags: ['generative', 'data', 'creative code'],
    year: '2024',
    redactedLines: ['3,000 memory states mapped.', 'Used in production monitoring.'],
  },
]
```

**Step 3: Write projects styles**

Create `styles/projects.css`:

```css
.projects-header {
  grid-column: 2 / 12;
  padding: var(--space-16) 0 var(--space-8);
  border-bottom: 1px solid var(--grid-line);
}

.projects-grid {
  grid-column: 2 / 12;
  display: grid;
  grid-template-columns: 1fr;
  gap: 0;
  margin-top: var(--space-8);
}

@media (min-width: 900px) {
  .projects-grid {
    grid-template-columns: 1fr 1fr;
  }
}

.project-card {
  border: 1px solid var(--grid-line);
  padding: var(--space-8);
  min-height: 400px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  position: relative;
  text-decoration: none;
  color: var(--text);
  overflow: hidden;
}

/* Stagger even cards down */
@media (min-width: 900px) {
  .project-card:nth-child(even) {
    margin-top: var(--space-16);
    margin-left: -1px;
  }
}

.project-stamp {
  display: inline-block;
  padding: 3px 10px;
  border: 1.5px solid;
  font-size: 0.65rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  transform: rotate(-2deg);
  width: fit-content;
}

.stamp-RESEARCH { border-color: var(--text-dim); color: var(--text-dim); }
.stamp-BUILD    { border-color: var(--secondary); color: var(--secondary); }
.stamp-SHIPPED  { border-color: var(--signal); color: var(--signal); }
.stamp-ONGOING  { border-color: var(--terminal-green); color: var(--terminal-green); }

.project-title {
  font-family: var(--font-display);
  font-size: clamp(1.5rem, 3vw, 2.5rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1.1;
  margin: var(--space-6) 0 var(--space-3);
}

.project-sub {
  font-size: 0.75rem;
  color: var(--text-dim);
  margin-bottom: var(--space-6);
}

.project-desc {
  font-size: 0.85rem;
  line-height: 1.7;
  color: var(--text-dim);
  flex: 1;
}

/* Redacted text reveal on hover */
.redacted-line {
  display: block;
  background: var(--text-dimmer);
  color: transparent;
  user-select: none;
  margin: var(--space-2) 0;
  font-size: 0.8rem;
  height: 1.2em;
  transition: none;
}

.project-card:hover .redacted-line {
  background: transparent;
  color: var(--text-dim);
  animation: revealRedact 0.1s steps(1, end) forwards;
}

@keyframes revealRedact {
  0%  { background: var(--signal); color: var(--bg); }
  50% { background: transparent; color: var(--text-dim); }
}

.project-arrow {
  position: absolute;
  bottom: var(--space-6);
  right: var(--space-6);
  font-size: 1.5rem;
  color: var(--text-dimmer);
}

.project-card:hover {
  border-color: var(--signal);
}

.project-card:hover .project-arrow { color: var(--signal); }
```

**Step 4: Write projects page**

Create `app/projects/page.tsx`:

```tsx
import { projects } from '@/lib/projects'
import Link from 'next/link'
import '@/styles/projects.css'

export default function ProjectsPage() {
  return (
    <main style={{ paddingTop: '80px' }}>
      <div className="grid-12">
        <div className="projects-header">
          <span className="meta">02 // Work</span>
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(3rem, 6vw, 6rem)',
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '-0.04em',
            lineHeight: 0.9,
            marginTop: '16px',
          }}>
            Projects_
          </h1>
        </div>
        <div className="projects-grid">
          {projects.map(project => (
            <Link key={project.slug} href={`/projects/${project.slug}`} className="project-card">
              <div>
                <span className={`project-stamp stamp-${project.status}`}>
                  {project.status}
                </span>
                <h2 className="project-title">{project.title}</h2>
                <p className="project-sub">{project.subtitle} — {project.year}</p>
                <p className="project-desc">{project.description}</p>
                <div style={{ marginTop: '16px' }}>
                  {project.redactedLines.map((line, i) => (
                    <span key={i} className="redacted-line">{line}</span>
                  ))}
                </div>
              </div>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '16px' }}>
                {project.tags.map(tag => (
                  <span key={tag} className="tag">{tag}</span>
                ))}
              </div>
              <span className="project-arrow">↘</span>
            </Link>
          ))}
        </div>
      </div>
    </main>
  )
}
```

**Step 5: Commit**

```bash
git add lib/types/project.ts lib/projects.ts app/projects/ styles/projects.css
git commit -m "feat: add projects page with case file dossier design"
```

---

## Task 9: GitHub API Integration

**Files:**
- Create: `lib/github.ts`
- Create: `app/api/commits/route.ts`
- Create: `.env.local` (manually — add GITHUB_TOKEN)

**Step 1: Create GitHub token env**

Create `.env.local` manually (do NOT commit this file):
```
GITHUB_TOKEN=your_github_personal_access_token_here
GITHUB_USERNAME=trinabgoswamy
```

Add `.env.local` to `.gitignore`.

**Step 2: Write GitHub lib**

Create `lib/github.ts`:

```typescript
export interface Commit {
  sha: string
  message: string
  repo: string
  branch: string
  date: string
  url: string
}

export interface RepoStats {
  name: string
  commitCount: number
  url: string
}

const BASE = 'https://api.github.com'
const USERNAME = process.env.GITHUB_USERNAME || 'trinabgoswamy'

async function ghFetch(path: string) {
  const res = await fetch(`${BASE}${path}`, {
    headers: {
      Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
      Accept: 'application/vnd.github.v3+json',
    },
    next: { revalidate: 60 }, // Cache for 60s
  })
  if (!res.ok) throw new Error(`GitHub API error: ${res.status}`)
  return res.json()
}

export async function getRecentCommits(limit = 20): Promise<Commit[]> {
  // Get user's repos
  const repos = await ghFetch(`/users/${USERNAME}/repos?sort=pushed&per_page=10`)

  const commitPromises = repos.slice(0, 5).map(async (repo: { name: string; default_branch: string; html_url: string }) => {
    try {
      const commits = await ghFetch(
        `/repos/${USERNAME}/${repo.name}/commits?per_page=5&author=${USERNAME}`
      )
      return commits.map((c: { sha: string; commit: { message: string; author: { date: string } }; html_url: string }) => ({
        sha: c.sha.slice(0, 7),
        message: c.commit.message.split('\n')[0].slice(0, 80),
        repo: repo.name,
        branch: repo.default_branch,
        date: c.commit.author.date,
        url: c.html_url,
      }))
    } catch {
      return []
    }
  })

  const all = (await Promise.all(commitPromises)).flat() as Commit[]
  return all
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, limit)
}

export async function getContributionData(): Promise<number[]> {
  // GitHub GraphQL for contribution heatmap
  const query = `{
    user(login: "${USERNAME}") {
      contributionsCollection {
        contributionCalendar {
          weeks {
            contributionDays {
              contributionCount
            }
          }
        }
      }
    }
  }`

  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ query }),
    next: { revalidate: 3600 },
  })

  const json = await res.json()
  const weeks = json.data?.user?.contributionsCollection?.contributionCalendar?.weeks ?? []
  return weeks.flatMap((w: { contributionDays: { contributionCount: number }[] }) =>
    w.contributionDays.map((d) => d.contributionCount)
  )
}
```

**Step 3: Write API route**

Create `app/api/commits/route.ts`:

```typescript
import { NextResponse } from 'next/server'
import { getRecentCommits, getContributionData } from '@/lib/github'

export async function GET() {
  try {
    const [commits, contributions] = await Promise.all([
      getRecentCommits(20),
      getContributionData(),
    ])
    return NextResponse.json({ commits, contributions })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch GitHub data' }, { status: 500 })
  }
}
```

**Step 4: Commit (without .env.local)**

```bash
git add lib/github.ts app/api/commits/route.ts
git commit -m "feat: add GitHub API integration with commits and contribution data"
```

---

## Task 10: Commits Page — Mission Control

**Files:**
- Create: `app/commits/page.tsx`
- Create: `components/sections/CommitsPanel.tsx`
- Create: `styles/commits.css`

**Step 1: Write commits styles**

Create `styles/commits.css`:

```css
.commits-page {
  padding-top: 80px;
  min-height: 100vh;
}

.commits-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-6) var(--space-8);
  border-bottom: 1px solid var(--signal);
}

.commits-title {
  font-family: var(--font-mono);
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  display: flex;
  align-items: center;
  gap: var(--space-4);
}

.live-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--signal);
  animation: pulse 2s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50%       { opacity: 0.4; transform: scale(0.8); }
}

.commits-feed {
  margin: 0;
  padding: 0;
  list-style: none;
}

.commit-row {
  display: grid;
  grid-template-columns: 120px 1fr auto;
  gap: var(--space-6);
  padding: var(--space-4) var(--space-8);
  border-bottom: 1px solid var(--grid-line);
  align-items: center;
  animation: commitSlideIn 0.1s steps(1, end) forwards;
}

@keyframes commitSlideIn {
  0%  { background: var(--signal); color: var(--bg); }
  1%  { background: transparent; }
  100%{ background: transparent; }
}

.commit-row:hover { background: var(--surface); }

.commit-repo {
  font-size: 0.7rem;
  color: var(--terminal-green);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.commit-msg {
  font-size: 0.85rem;
  color: var(--text);
  display: flex;
  align-items: center;
  gap: var(--space-3);
}

.commit-msg::before {
  content: '>';
  color: var(--signal);
  flex-shrink: 0;
}

.commit-sha {
  font-size: 0.65rem;
  color: var(--text-dimmer);
  font-family: var(--font-mono);
}

.commit-time {
  font-size: 0.7rem;
  color: var(--text-dim);
  white-space: nowrap;
}

/* Heatmap */
.heatmap-section {
  padding: var(--space-8);
  border-top: 1px solid var(--grid-line);
  margin-top: var(--space-8);
}

.heatmap-grid {
  display: flex;
  gap: 3px;
  flex-wrap: wrap;
  margin-top: var(--space-4);
}

.heatmap-cell {
  width: 10px;
  height: 10px;
  background: var(--grid-line);
  flex-shrink: 0;
}

.heatmap-cell[data-level="1"] { background: rgba(207, 255, 4, 0.3); }
.heatmap-cell[data-level="2"] { background: rgba(207, 255, 4, 0.55); }
.heatmap-cell[data-level="3"] { background: rgba(207, 255, 4, 0.8); }
.heatmap-cell[data-level="4"] { background: var(--signal); }
```

**Step 2: Write CommitsPanel component**

Create `components/sections/CommitsPanel.tsx`:

```tsx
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

  const fetchData = useCallback(async () => {
    try {
      const res = await fetch('/api/commits')
      const data = await res.json()
      setCommits(data.commits || [])
      setContributions(data.contributions || [])
      setLastSync(new Date().toLocaleTimeString())
      const uniqueRepos = [...new Set((data.commits || []).map((c: Commit) => c.repo))] as string[]
      setRepos(uniqueRepos)
    } catch {
      console.error('Failed to fetch commits')
    }
  }, [])

  useEffect(() => {
    fetchData()
    const interval = setInterval(fetchData, 60000) // Poll every 60s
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

      {/* Commits feed */}
      <ul className="commits-feed">
        {filtered.map(commit => (
          <li key={commit.sha}>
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

      {/* Contribution heatmap */}
      {contributions.length > 0 && (
        <div className="heatmap-section">
          <span className="meta" style={{ display: 'block', marginBottom: '12px' }}>Contribution Heatmap — Past Year</span>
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
```

**Step 3: Write commits page**

Create `app/commits/page.tsx`:

```tsx
import CommitsPanel from '@/components/sections/CommitsPanel'

export default function CommitsPage() {
  return <CommitsPanel />
}
```

**Step 4: Commit**

```bash
git add app/commits/ components/sections/CommitsPanel.tsx styles/commits.css
git commit -m "feat: add live GitHub commits mission control page"
```

---

## Task 11: The Lab — Hidden Easter Egg Page

**Files:**
- Create: `app/lab/page.tsx`
- Create: `styles/lab.css`

**Step 1: Write lab styles**

Create `styles/lab.css`:

```css
.lab-page {
  padding: 120px var(--space-8) var(--space-8);
  max-width: 800px;
}

.lab-warning {
  border: 1px solid var(--secondary);
  padding: var(--space-4) var(--space-6);
  margin-bottom: var(--space-12);
  font-size: 0.75rem;
  color: var(--secondary);
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.lab-title {
  font-family: var(--font-display);
  font-size: clamp(2rem, 5vw, 5rem);
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: -0.04em;
  line-height: 0.9;
  margin-bottom: var(--space-8);
}

.lab-entries {
  display: flex;
  flex-direction: column;
  gap: 0;
}

.lab-entry {
  padding: var(--space-6) 0;
  border-bottom: 1px dashed var(--grid-line);
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.lab-entry-date {
  font-size: 0.65rem;
  color: var(--text-dimmer);
}

.lab-entry-content {
  font-size: 0.9rem;
  line-height: 1.7;
  color: var(--text-dim);
}

.lab-entry-content strong {
  color: var(--text);
}
```

**Step 2: Write lab page**

Create `app/lab/page.tsx`:

```tsx
import '@/styles/lab.css'

const entries = [
  {
    date: '2025-02-18',
    content: 'What if the grid is not a structure but a question? What are we organizing toward?',
  },
  {
    date: '2025-02-12',
    content: 'Every industry I look at has the same problem with different vocabulary. Is taxonomy the real product?',
  },
  {
    date: '2025-02-01',
    content: 'Half-built: a tool that maps the "question graph" behind any research paper. Might be useless. Might be everything.',
  },
]

export default function LabPage() {
  return (
    <main className="lab-page">
      <div className="lab-warning">
        ⚠ RESTRICTED ACCESS — YOU FOUND THE LAB
      </div>
      <h1 className="lab-title">
        The<br />
        <span className="signal">Lab_</span>
      </h1>
      <p className="meta" style={{ marginBottom: '48px' }}>
        Half-finished thoughts. Unresolved questions. Public notebook.
      </p>
      <div className="lab-entries">
        {entries.map((entry, i) => (
          <div key={i} className="lab-entry">
            <span className="lab-entry-date">{entry.date}</span>
            <p className="lab-entry-content">{entry.content}</p>
          </div>
        ))}
      </div>
    </main>
  )
}
```

**Step 3: Commit**

```bash
git add app/lab/ styles/lab.css
git commit -m "feat: add hidden /lab easter egg page"
```

---

## Task 12: GSAP Scroll Animations

**Files:**
- Create: `components/ui/ScrollSnap.tsx`
- Modify: `app/layout.tsx`

**Step 1: Write ScrollSnap component**

Create `components/ui/ScrollSnap.tsx`:

```tsx
'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function ScrollSnap({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const elements = ref.current?.querySelectorAll('[data-snap]')
    if (!elements) return

    elements.forEach((el) => {
      gsap.fromTo(el,
        { opacity: 0, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: 0.1,
          ease: 'steps(2)',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none none',
          }
        }
      )
    })

    return () => ScrollTrigger.getAll().forEach(t => t.kill())
  }, [])

  return <div ref={ref}>{children}</div>
}
```

**Step 2: Add `data-snap` attributes to key elements in home page**

In `app/page.tsx`, add `data-snap` to `.nav-cards` and `.hero-tagline`:

```tsx
<div className="hero-tagline" data-snap>
<nav className="nav-cards" data-snap>
```

**Step 3: Commit**

```bash
git add components/ui/ScrollSnap.tsx
git commit -m "feat: add GSAP mechanical scroll snap animations"
```

---

## Task 13: Framer Motion Page Transitions

**Files:**
- Create: `components/layout/PageTransition.tsx`
- Modify: `app/layout.tsx`

**Step 1: Write page transition**

Create `components/layout/PageTransition.tsx`:

```tsx
'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { usePathname } from 'next/navigation'

const variants = {
  initial: { opacity: 0, backgroundColor: 'var(--signal)' },
  animate: { opacity: 1, backgroundColor: 'transparent',
    transition: { duration: 0.15, ease: [1, 0, 0, 1] }
  },
  exit: { opacity: 0,
    transition: { duration: 0.08 }
  },
}

export default function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  return (
    <AnimatePresence mode="wait">
      <motion.div key={pathname} variants={variants} initial="initial" animate="animate" exit="exit">
        {children}
      </motion.div>
    </AnimatePresence>
  )
}
```

**Step 2: Add to layout**

In `app/layout.tsx`, wrap children:

```tsx
import PageTransition from '@/components/layout/PageTransition'

// inside body:
<Nav />
<PageTransition>{children}</PageTransition>
```

**Step 3: Commit**

```bash
git add components/layout/PageTransition.tsx
git commit -m "feat: add mechanical page transition with Framer Motion"
```

---

## Task 14: Final Polish & Design System Rules

**Files:**
- Create: `CLAUDE.md` (design system rules for this project)

**Step 1: Run `npm run dev` and do visual QA**

```bash
npm run dev
```

Check each page:
- [ ] `/` — Chladni canvas, typewriter, nav cards
- [ ] `/blog` — filter works, two card types visible
- [ ] `/projects` — redacted lines reveal on hover, stagger works
- [ ] `/commits` — live data loads, heatmap renders
- [ ] `/lab` — accessible via `??` keyboard shortcut
- [ ] Nav — `_` trigger, overlay opens/closes, mechanical snap

**Step 2: Create design system rules**

See Task 15.

**Step 3: Final commit**

```bash
git add .
git commit -m "feat: complete Entropy Garden portfolio v1"
```

---

## Task 15: Create Design System Rules (CLAUDE.md)

**Files:**
- Create: `CLAUDE.md`

This will be generated by the Figma create-design-system-rules skill after codebase exists.

For now, create a starter `CLAUDE.md`:

```markdown
# Entropy Garden — Design System Rules

## Stack
- Next.js 14, App Router, TypeScript
- No UI component libraries — everything hand-crafted
- CSS Custom Properties for all design tokens (see `styles/tokens.css`)
- GSAP for scroll animations, Framer Motion for page transitions only
- Canvas API for Chladni pattern backgrounds

## Component Locations
- UI atoms: `components/ui/`
- Layout components: `components/layout/`
- Page sections: `components/sections/`
- Canvas effects: `components/canvas/`

## Styling Rules
- IMPORTANT: Never hardcode colors — always use CSS custom properties from `styles/tokens.css`
- IMPORTANT: Never use smooth CSS transitions (transition: none) — mechanical snap only
- IMPORTANT: Never install a UI component library
- All styles in dedicated CSS files in `styles/` — no inline styles except for dynamic values
- Font: Space Mono for all body/UI text, Space Grotesk for display/headlines

## Design Tokens
- Accent: `var(--signal)` (#CFFF04 acid yellow)
- Background: `var(--bg)` (#0D0D0D)
- Text: `var(--text)` (#E8E8E0)
- Terminal green: `var(--terminal-green)` (#7AFF8C) — data/code only

## Motion Rules
- Scroll animations: GSAP with `ease: 'steps(2)'` — never ease-in-out
- Page transitions: Framer Motion AnimatePresence, 0.15s max
- Hover states: No transition duration (immediate)
- Cursor: `crosshair` everywhere — never `pointer` or `default`

## Data
- GitHub: `/api/commits` route, polling every 60s
- Blog posts: `lib/blog.ts` (static, add MDX support later)
- Projects: `lib/projects.ts` (static)

## Asset Rules
- IMPORTANT: No external icon libraries — use Unicode/ASCII symbols (↘ × _ ▓ ░)
- Images: `public/assets/`
```

**Step 2: Commit**

```bash
git add CLAUDE.md
git commit -m "docs: add design system rules for Entropy Garden"
```

---

## Summary

| Task | Description | Est. Time |
|------|-------------|-----------|
| 1 | Project scaffold | 5 min |
| 2 | Design system & global CSS | 10 min |
| 3 | Chladni canvas component | 10 min |
| 4 | Typewriter component | 8 min |
| 5 | Brutalist nav overlay | 12 min |
| 6 | Home page hero | 15 min |
| 7 | Blog page (two-type feed) | 15 min |
| 8 | Projects page (dossiers) | 15 min |
| 9 | GitHub API integration | 10 min |
| 10 | Commits mission control | 15 min |
| 11 | /lab easter egg | 8 min |
| 12 | GSAP scroll animations | 8 min |
| 13 | Framer Motion transitions | 8 min |
| 14 | Visual QA | 10 min |
| 15 | Design system rules (CLAUDE.md) | 5 min |

**Total: ~2.5 hours**
