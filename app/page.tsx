import MatrixCanvas from '@/components/canvas/MatrixCanvas'
import HeroStatement from '@/components/ui/HeroStatement'
import IntroController from '@/components/ui/IntroController'
import Ticker from '@/components/layout/Ticker'
import Link from 'next/link'
import '@/styles/home.css'

export default function HomePage() {
  return (
    <main>
      <IntroController />
      <section className="hero">
        <MatrixCanvas />
        <div className="hero-top">
          <HeroStatement />
        </div>

        <div className="hero-bottom">
          <Ticker />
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
            <Link href="/experience" className="nav-card">
              <span className="meta">03 // Track Record</span>
              <span className="nav-card-title">Experience_</span>
              <span className="nav-card-desc">Companies. Roles. Receipts.</span>
            </Link>
          </nav>
        </div>
      </section>
    </main>
  )
}
