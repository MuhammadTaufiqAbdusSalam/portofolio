import { useEffect, useRef, useState } from 'react'

function useReveal() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const rect = el.getBoundingClientRect()
    if (rect.top < window.innerHeight + 150 && rect.bottom > -100) {
      setVisible(true)
      return
    }

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry && entry.isIntersecting) {
          setVisible(true)
          obs.disconnect()
        }
      },
      { threshold: 0, rootMargin: '150px 0px 50px 0px' }
    )

    obs.observe(el)

    const timer = setTimeout(() => {
      setVisible(true)
      obs.disconnect()
    }, 800)

    return () => {
      obs.disconnect()
      clearTimeout(timer)
    }
  }, [])

  return [ref, visible]
}

// ── Data Keahlian Teknis (Kategori) ──────────────────────────────────
const technicalCategories = [
  {
    category: 'Bahasa Pemrograman',
    icon: 'fas fa-code',
    skills: [
      { name: 'PHP', icon: 'fab fa-php' },
      { name: 'Python', icon: 'fab fa-python' },
      { name: 'Java', icon: 'fab fa-java' },
      { name: 'JavaScript', icon: 'fab fa-js' },
      { name: 'HTML', icon: 'fab fa-html5' },
      { name: 'CSS', icon: 'fab fa-css3-alt' },
    ],
  },
  {
    category: 'Framework & Styling',
    icon: 'fas fa-layer-group',
    skills: [
      { name: 'Laravel', icon: 'fab fa-laravel' },
      { name: 'Tailwind CSS', icon: 'fas fa-wind' },
      { name: 'Bootstrap', icon: 'fab fa-bootstrap' },
    ],
  },
  {
    category: 'Database & Arsitektur',
    icon: 'fas fa-database',
    skills: [
      { name: 'MySQL', icon: 'fas fa-database' },
      { name: 'PostgreSQL', icon: 'fas fa-server' },
      { name: 'Database Design', icon: 'fas fa-sitemap' },
    ],
  },
  {
    category: 'Integrasi & Pemrosesan Data',
    icon: 'fas fa-microchip',
    skills: [
      { name: 'REST API Integration', icon: 'fas fa-network-wired' },
      { name: 'AI Integration', icon: 'fas fa-robot' },
      { name: 'Web Scraping', icon: 'fas fa-spider' },
      { name: 'Data Processing', icon: 'fas fa-chart-line' },
    ],
  },
]

// ── Data Soft Skills ──────────────────────────────────────────────────
const softSkills = [
  {
    title: 'Kerja Sama Tim',
    icon: 'fas fa-users-gear',
    desc: 'Mampu berkolaborasi secara produktif dalam tim multidisiplin, komunikatif, dan aktif berkontribusi demi mencapai target proyek bersama.',
  },
  {
    title: 'Disiplin',
    icon: 'fas fa-clipboard-check',
    desc: 'Menjunjung standar kualitas kode, konsisten terhadap alur kerja git/project management, serta memiliki dedikasi kerja yang tinggi.',
  },
  {
    title: 'Pemecahan Masalah',
    icon: 'fas fa-puzzle-piece',
    desc: 'Berpikir analitis dan solutif dalam menganalisis akar masalah, men-debug kendala teknis, serta merancang arsitektur sistem yang efisien.',
  },
  {
    title: 'Manajemen Waktu dan Tanggung Jawab',
    icon: 'fas fa-business-time',
    desc: 'Mampu mengelola prioritas tugas secara terstruktur, memenuhi tenggat waktu proyek, dan bertanggung jawab penuh terhadap setiap hasil kerja.',
  },
]

export default function Skills() {
  const [ref1, v1] = useReveal()
  const [ref2, v2] = useReveal()
  const [ref3, v3] = useReveal()

  return (
    <section
      id="skills"
      className="py-24 relative overflow-hidden"
      style={{
        background: 'radial-gradient(ellipse at 50% 50%, rgba(var(--a500c),0.06) 0%, transparent 70%), rgb(var(--bgc))',
      }}
    >
      <div className="deco-circle" style={{ width: 500, height: 500, top: -150, right: -150, opacity: 0.05 }} />
      <div className="deco-circle" style={{ width: 450, height: 450, bottom: -100, left: -100, opacity: 0.04 }} />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Section Heading */}
        <div ref={ref1} className={`text-center mb-16 reveal ${v1 ? 'visible' : ''}`}>
          <p className="text-gold-400 font-semibold tracking-widest text-sm uppercase mb-3">Capabilities & Expertise</p>
          <h2 className="text-4xl lg:text-5xl font-display font-bold section-title inline-block">Skills & Competencies</h2>
          <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
            Kombinasi keahlian teknis dalam rekayasa perangkat lunak modern dan soft skills profesional untuk menghasilkan solusi digital yang berkualitas, andal, dan efisien.
          </p>
        </div>

        {/* ── 1. KEAHLIAN TEKNIS ────────────────────────────────────────── */}
        <div ref={ref2} className={`mb-20 reveal ${v2 ? 'visible' : ''}`}>
          <div className="flex items-center gap-3 mb-8">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: 'rgba(var(--a500c),0.15)', border: '1px solid rgba(var(--a500c),0.3)' }}
            >
              <i className="fas fa-laptop-code text-gold-400 text-lg"></i>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-white">Keahlian Teknis</h3>
              <p className="text-gray-400 text-sm">Bahasa pemrograman, framework, database, dan teknologi integrasi</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {technicalCategories.map((cat, i) => (
              <div
                key={cat.category}
                className="glass-card p-6 flex flex-col justify-between group hover:border-gold-400/50 transition-all duration-300"
                style={{ transitionDelay: `${i * 0.1}s` }}
              >
                <div>
                  <div className="flex items-center gap-3 mb-5 pb-3 border-b border-gold-400/15">
                    <div
                      className="w-9 h-9 rounded-lg flex items-center justify-center text-gold-400 transition-transform duration-300 group-hover:scale-110"
                      style={{ background: 'rgba(var(--a500c),0.12)' }}
                    >
                      <i className={cat.icon}></i>
                    </div>
                    <h4 className="font-semibold text-white text-base group-hover:text-gold-300 transition-colors">{cat.category}</h4>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    {cat.skills.map(s => (
                      <div
                        key={s.name}
                        className="group/chip flex items-center gap-2 px-3.5 py-2 rounded-xl transition-all duration-300 cursor-default hover:scale-105 hover:border-gold-400/80 hover:shadow-[0_0_15px_rgba(var(--a500c),0.25)]"
                        style={{
                          background: 'rgba(17, 17, 24, 0.85)',
                          border: '1px solid rgba(var(--a500c),0.2)',
                        }}
                      >
                        <i className={`${s.icon} text-gold-400 text-sm transition-transform duration-300 group-hover/chip:scale-125`}></i>
                        <span className="text-sm font-medium text-gray-200 group-hover/chip:text-gold-300 transition-colors">
                          {s.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── 2. SOFT SKILLS ───────────────────────────────────────────── */}
        <div ref={ref3} className={`reveal ${v3 ? 'visible' : ''}`}>
          <div className="flex items-center gap-3 mb-8">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: 'rgba(var(--a500c),0.15)', border: '1px solid rgba(var(--a500c),0.3)' }}
            >
              <i className="fas fa-handshake-simple text-gold-400 text-lg"></i>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-white">Soft Skills</h3>
              <p className="text-gray-400 text-sm">Etos kerja, kemampuan interpersonal, dan pemecahan masalah</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {softSkills.map((item, index) => (
              <div
                key={item.title}
                className="glass-card p-6 flex flex-col justify-between group hover:border-gold-400/60 transition-all duration-400 hover:-translate-y-2 relative overflow-hidden"
                style={{ transitionDelay: `${index * 0.1}s` }}
              >
                {/* Top Glowing Accent Line */}
                <div className="absolute top-0 left-0 h-[2px] w-0 bg-gradient-to-r from-gold-500 via-gold-400 to-gold-300 group-hover:w-full transition-all duration-500" />

                <div>
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 group-hover:bg-gold-400/20"
                    style={{ background: 'rgba(var(--a500c),0.15)', border: '1px solid rgba(var(--a500c),0.3)' }}
                  >
                    <i className={`${item.icon} text-xl text-gold-400`}></i>
                  </div>
                  <h4 className="text-lg font-bold text-white mb-2 group-hover:text-gold-300 transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
