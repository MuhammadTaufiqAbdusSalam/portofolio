import { useState, useEffect, useRef } from 'react'
import ParticleCanvas from './components/ParticleCanvas'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ThemeSwitcher from './components/ThemeSwitcher'
import { getInitialTheme, applyTheme } from './theme'

// ── Preloader singkat dengan huruf yang muncul bergantian ────────────
function Preloader({ hidden }) {
  const letters = 'M TAUFIQ'.split('')
  return (
    <div
      aria-hidden={hidden}
      className="fixed inset-0 z-[2000] flex flex-col items-center justify-center transition-all duration-700"
      style={{
        background: 'rgb(var(--bgc))',
        opacity: hidden ? 0 : 1,
        visibility: hidden ? 'hidden' : 'visible',
        transform: hidden ? 'scale(1.04)' : 'scale(1)',
      }}
    >
      <div className="flex gap-1 text-4xl sm:text-5xl font-display font-bold" style={{ perspective: 600 }}>
        {letters.map((ch, i) => (
          <span
            key={i}
            className="text-gold-gradient inline-block"
            style={{ animation: `loader-letter 0.6s cubic-bezier(0.16,1,0.3,1) ${i * 0.07}s both`, minWidth: ch === ' ' ? 14 : undefined }}
          >
            {ch}
          </span>
        ))}
      </div>
      <div className="mt-6 w-40 h-[2px] rounded-full overflow-hidden bg-white/10">
        <div
          className="h-full origin-left bg-gradient-to-r from-gold-500 via-gold-400 to-gold-300"
          style={{ animation: 'loader-bar 1.1s cubic-bezier(0.65,0,0.35,1) both' }}
        />
      </div>
    </div>
  )
}

// ── Cahaya lembut yang mengikuti kursor (desktop saja) ───────────────
function CursorGlow() {
  const ref = useRef(null)
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    let x = window.innerWidth / 2, y = window.innerHeight / 2
    let cx = x, cy = y, raf
    const onMove = e => { x = e.clientX; y = e.clientY }
    const loop = () => {
      cx += (x - cx) * 0.12
      cy += (y - cy) * 0.12
      if (ref.current) ref.current.style.transform = `translate3d(${cx - 300}px, ${cy - 300}px, 0)`
      raf = requestAnimationFrame(loop)
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    loop()
    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [])
  return (
    <div
      ref={ref}
      aria-hidden
      className="hidden md:block fixed top-0 left-0 w-[600px] h-[600px] rounded-full pointer-events-none z-[1]"
      style={{ background: 'radial-gradient(circle, rgba(var(--a500c),0.07) 0%, transparent 60%)' }}
    />
  )
}

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0)
  const [showBackToTop, setShowBackToTop] = useState(false)
  const [loading, setLoading] = useState(true)
  const [theme, setTheme] = useState(getInitialTheme)

  // Terapkan tema tersimpan sekali saat awal. Pergantian berikutnya dilakukan
  // oleh ThemeSwitcher (di dalam View Transition) agar animasi lingkaran bekerja.
  useEffect(() => { applyTheme(getInitialTheme()) }, [])

  // Preloader
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1300)
    return () => clearTimeout(t)
  }, [])

  // Scroll progress + tombol back-to-top
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight
      if (totalScroll > 0) setScrollProgress((window.scrollY / totalScroll) * 100)
      setShowBackToTop(window.scrollY > 450)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Spotlight pada .glass-card mengikuti posisi kursor
  useEffect(() => {
    const onMove = e => {
      const card = e.target.closest?.('.glass-card')
      if (!card) return
      const r = card.getBoundingClientRect()
      card.style.setProperty('--mx', `${e.clientX - r.left}px`)
      card.style.setProperty('--my', `${e.clientY - r.top}px`)
    }
    document.addEventListener('pointermove', onMove, { passive: true })
    return () => document.removeEventListener('pointermove', onMove)
  }, [])

  // Sistem reveal saat scroll.
  // Konten tetap terlihat jika JS gagal; efek hanya aktif setelah class
  // "reveal-ready" dipasang. Elemen baru (mis. hasil filter) ikut dipantau.
  useEffect(() => {
    if (loading) return
    const root = document.documentElement
    const io = new IntersectionObserver(
      entries => entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.setAttribute('data-revealed', '')
          io.unobserve(entry.target)
        }
      }),
      { threshold: 0, rootMargin: '0px 0px -60px 0px' }
    )
    const scan = () => document.querySelectorAll('.reveal:not([data-revealed])').forEach(el => io.observe(el))
    root.classList.add('reveal-ready')
    scan()
    const mo = new MutationObserver(scan)
    mo.observe(document.body, { childList: true, subtree: true })
    return () => {
      io.disconnect()
      mo.disconnect()
      root.classList.remove('reveal-ready')
    }
  }, [loading])

  return (
    <div className="relative selection:bg-gold-500/30 selection:text-gold-300">
      <Preloader hidden={!loading} />

      {/* Top Scroll Progress Bar */}
      <div
        className="fixed top-0 left-0 h-[3px] z-[1001] bg-gradient-to-r from-gold-500 via-gold-400 to-gold-300 shadow-[0_0_12px_rgba(var(--a400c),0.8)] transition-all duration-150 ease-out"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Floating Back-to-Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Kembali ke atas"
        className={`fixed bottom-8 right-8 z-50 w-12 h-12 rounded-full glass-card flex items-center justify-center text-gold-400 transition-all duration-400 shadow-[0_0_25px_rgba(var(--a500c),0.3)] hover:scale-110 hover:border-gold-400 group cursor-pointer ${
          showBackToTop ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-8 pointer-events-none'
        }`}
      >
        <i className="fas fa-arrow-up text-sm transition-transform duration-300 group-hover:-translate-y-1"></i>
      </button>

      <ThemeSwitcher theme={theme} onChange={setTheme} />

      <CursorGlow />
      <ParticleCanvas />
      <Navbar />
      <main>
        <Hero ready={!loading} />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
