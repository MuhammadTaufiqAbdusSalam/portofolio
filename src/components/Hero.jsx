import { useState, useEffect } from 'react'

const typingTexts = [
  'Full Stack Developer',
  'Laravel Specialist',
  'GIS & Data Visualizer',
  'AI & REST API Integration',
  'Problem Solver',
]

function useTyping() {
  const [text, setText] = useState('')
  const [textIndex, setTextIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const current = typingTexts[textIndex]
    let delay = isDeleting ? 50 : 90

    if (!isDeleting && charIndex === current.length) {
      delay = 2000
    } else if (isDeleting && charIndex === 0) {
      delay = 400
    }

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setText(current.substring(0, charIndex + 1))
        setCharIndex(c => c + 1)
        if (charIndex + 1 === current.length) {
          setTimeout(() => setIsDeleting(true), 2000)
        }
      } else {
        setText(current.substring(0, charIndex - 1))
        setCharIndex(c => c - 1)
        if (charIndex - 1 === 0) {
          setIsDeleting(false)
          setTextIndex(i => (i + 1) % typingTexts.length)
        }
      }
    }, delay)

    return () => clearTimeout(timer)
  }, [charIndex, isDeleting, textIndex])

  return text
}

// Pembungkus animasi masuk bertahap. Didefinisikan di luar Hero agar tidak
// di-mount ulang setiap kali teks typing berubah.
function Intro({ ready, i, children }) {
  return (
    <div
      className={`w-full flex flex-col items-center ${ready ? 'animate-hero-in' : 'opacity-0'}`}
      style={{ animationDelay: `${0.1 + i * 0.12}s` }}
    >
      {children}
    </div>
  )
}

export default function Hero({ ready = true }) {
  const typedText = useTyping()
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-24 pb-20 relative overflow-hidden"
      style={{
        background: `radial-gradient(ellipse at 50% 35%, rgba(var(--a500c),0.13) 0%, transparent 65%),
                     radial-gradient(ellipse at 85% 15%, rgba(var(--a600c),0.07) 0%, transparent 50%),
                     radial-gradient(ellipse at 15% 85%, rgba(var(--a500c),0.06) 0%, transparent 50%),
                     rgb(var(--bgc))`,
      }}
    >
      {/* Aurora blobs bergerak perlahan */}
      <div aria-hidden className="absolute -top-32 -left-32 w-[520px] h-[520px] rounded-full blur-3xl opacity-30 animate-aurora pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(var(--a500c),0.55), transparent 65%)' }} />
      <div aria-hidden className="absolute -bottom-40 -right-24 w-[600px] h-[600px] rounded-full blur-3xl opacity-25 animate-aurora pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(var(--a600c),0.55), transparent 65%)', animationDelay: '-6s' }} />

      {/* Grid halus di latar */}
      <div aria-hidden className="absolute inset-0 pointer-events-none opacity-[0.07]"
        style={{
          backgroundImage: 'linear-gradient(rgba(var(--a400c),0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(var(--a400c),0.6) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
        }} />

      {/* Background Decorative Rings */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full border border-gold-500/10 pointer-events-none animate-spin-slow"
        style={{ borderDasharray: '8 16' }}
      >
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-gold-400 shadow-[0_0_15px_rgb(var(--a400c))]" />
      </div>
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[950px] h-[950px] rounded-full border border-gold-400/5 pointer-events-none animate-reverse-spin"
      >
        <div className="absolute bottom-10 right-1/4 w-2 h-2 rounded-full bg-gold-300 shadow-[0_0_12px_rgb(var(--a300c))]" />
      </div>

      {/* Floating Interactive Tech Chips (visible on desktop) */}
      <div className="hidden xl:block absolute left-[8%] top-[28%] tech-float-chip rounded-2xl p-3 px-4 animate-float pointer-events-none">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-red-500/15 border border-red-500/30 flex items-center justify-center text-red-400">
            <i className="fab fa-laravel text-lg"></i>
          </div>
          <div className="text-left">
            <p className="text-white text-xs font-bold leading-tight">Laravel / PHP</p>
            <p className="text-gray-400 text-[10px]">Backend Architecture</p>
          </div>
        </div>
      </div>

      <div className="hidden xl:block absolute right-[8%] top-[25%] tech-float-chip rounded-2xl p-3 px-4 animate-float-delayed pointer-events-none">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gold-500/15 border border-gold-500/30 flex items-center justify-center text-gold-400">
            <i className="fas fa-brain text-lg"></i>
          </div>
          <div className="text-left">
            <p className="text-white text-xs font-bold leading-tight">AI & REST APIs</p>
            <p className="text-gray-400 text-[10px]">Smart Integrations</p>
          </div>
        </div>
      </div>

      <div className="hidden xl:block absolute left-[10%] bottom-[22%] tech-float-chip rounded-2xl p-3 px-4 animate-float-delayed pointer-events-none">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-sky-500/15 border border-sky-500/30 flex items-center justify-center text-sky-400">
            <i className="fas fa-database text-lg"></i>
          </div>
          <div className="text-left">
            <p className="text-white text-xs font-bold leading-tight">PostgreSQL & MySQL</p>
            <p className="text-gray-400 text-[10px]">Optimized Database</p>
          </div>
        </div>
      </div>

      <div className="hidden xl:block absolute right-[10%] bottom-[25%] tech-float-chip rounded-2xl p-3 px-4 animate-float pointer-events-none">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <i className="fas fa-wind text-lg"></i>
          </div>
          <div className="text-left">
            <p className="text-white text-xs font-bold leading-tight">Tailwind & Modern UI</p>
            <p className="text-gray-400 text-[10px]">Responsive Design</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-6 w-full relative z-10">
        <div className="flex flex-col items-center text-center">

          {/* Status Badge */}
          <Intro ready={ready} i={0}>
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 mb-6 shadow-[0_0_20px_rgba(16,185,129,0.12)] transition-transform hover:scale-105 cursor-default">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-xs font-semibold tracking-wide">Available for Work & Collaboration</span>
          </div>
          </Intro>

          {/* Subtitle */}
          <Intro ready={ready} i={1}>
          <p className="text-gold-400 font-semibold tracking-widest text-sm uppercase mb-4 flex items-center gap-2">
            <span className="w-6 h-[1px] bg-gold-400 inline-block"></span>
            Hello, I'm
            <span className="w-6 h-[1px] bg-gold-400 inline-block"></span>
          </p>
          </Intro>

          {/* Main Title */}
          <Intro ready={ready} i={2}>
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display font-bold leading-tight mb-6">
            <span className="text-gold-gradient animate-gradient-text drop-shadow-[0_2px_20px_rgba(var(--a500c),0.3)]">
              Muhammad Taufiq Abdus Salam
            </span>
          </h1>
          </Intro>

          {/* Typing Animation Box */}
          <Intro ready={ready} i={3}>
          <div className="text-xl sm:text-2xl text-gray-200 mb-6 flex items-center justify-center h-10 px-4 py-1 rounded-xl bg-white/[0.03] border border-white/5 backdrop-blur-sm">
            <span className="font-medium">{typedText}</span>
            <span className="typing-cursor"></span>
          </div>
          </Intro>

          {/* Description */}
          <Intro ready={ready} i={4}>
          <p className="text-gray-400 text-base sm:text-lg leading-relaxed mb-10 max-w-2xl">
            Passionate Full Stack Developer yang berfokus membangun aplikasi web modern,
            scalable, aman, dan user-friendly menggunakan arsitektur teknologi terkini.
          </p>
          </Intro>

          {/* CTA Buttons */}
          <Intro ready={ready} i={5}>
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <button
              onClick={() => scrollTo('projects')}
              className="btn-gold group"
            >
              <i className="fas fa-briefcase mr-2 transition-transform group-hover:scale-110"></i>
              View My Work
            </button>
            <button
              onClick={() => scrollTo('contact')}
              className="btn-outline group"
            >
              <i className="fas fa-paper-plane mr-2 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"></i>
              Get In Touch
            </button>
          </div>
          </Intro>

          {/* Social Links */}
          <Intro ready={ready} i={6}>
          <div className="flex gap-4 justify-center">
            {[
              { href: 'https://github.com/MuhammadTaufiqAbdusSalam', icon: 'fab fa-github', label: 'GitHub' },
              { href: 'https://linkedin.com/in/muhammad-taufiq-319340361/', icon: 'fab fa-linkedin-in', label: 'LinkedIn' },
              { href: 'mailto:muhammadtaufiqabdussalam12@gmail.com', icon: 'fas fa-envelope', label: 'Email' },
            ].map(s => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="social-link"
                aria-label={s.label}
              >
                <i className={s.icon}></i>
              </a>
            ))}
          </div>
          </Intro>

          {/* Quick Metrics Bar */}
          <Intro ready={ready} i={7}>
          <div
            className="flex flex-wrap justify-center gap-6 sm:gap-10 mt-14 pt-8 w-full max-w-3xl"
            style={{ borderTop: '1px solid rgba(var(--a500c),0.15)' }}
          >
            {[
              { icon: 'fas fa-laptop-code', value: '16+ Skills', label: 'Tech Stack' },
              { icon: 'fas fa-folder-check', value: '6+ Projects', label: 'Showcase' },
              { icon: 'fas fa-graduation-cap', value: '3.65 IPK', label: 'Polinema' },
              { icon: 'fas fa-certificate', value: 'BNSP', label: 'Certified' },
            ].map(stat => (
              <div key={stat.label} className="flex items-center gap-3 group cursor-default">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:border-gold-400"
                  style={{ background: 'rgba(var(--a500c),0.12)', border: '1px solid rgba(var(--a500c),0.25)' }}
                >
                  <i className={`${stat.icon} text-gold-400 text-sm`}></i>
                </div>
                <div className="text-left">
                  <p className="text-white font-bold text-sm leading-tight">{stat.value}</p>
                  <p className="text-gray-500 text-xs">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
          </Intro>

        </div>
      </div>

      {/* Animated Scroll Down Indicator */}
      <div
        onClick={() => scrollTo('about')}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer text-gray-500 hover:text-gold-400 transition-colors group z-10"
      >
        <span className="text-[11px] font-semibold tracking-widest uppercase">Explore</span>
        <div className="w-5 h-8 rounded-full border border-gray-600 group-hover:border-gold-400 transition-colors flex items-start justify-center p-1">
          <div className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-scroll-dot"></div>
        </div>
      </div>
    </section>
  )
}
