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
