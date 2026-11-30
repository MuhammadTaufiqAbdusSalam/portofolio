import { useEffect, useState } from 'react'
import profileImg from '../assets/profile.jpeg'

function useCounter(target, isDecimal = false) {
  const [count, setCount] = useState(isDecimal ? target : 0)
  useEffect(() => {
    if (isDecimal) return
    let current = 0
    const inc = target / 35
    const timer = setInterval(() => {
      current += inc
      if (current >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, 40)
    return () => clearInterval(timer)
  }, [target, isDecimal])
  return count
}

const stats = [
  { icon: 'fas fa-laptop-code', label: 'Proyek Selesai', count: 6, suffix: '+' },
  { icon: 'fas fa-graduation-cap', label: 'IPK Polinema', count: 3.65, isDecimal: true, suffix: '' },
  { icon: 'fas fa-layer-group', label: 'Keahlian Teknis', count: 16, suffix: '+' },
  { icon: 'fas fa-certificate', label: 'Sertifikasi', count: 4, suffix: '+' },
]

function StatCard({ icon, label, count, suffix = '', isDecimal = false, index = 0 }) {
  const n = useCounter(count, isDecimal)
  const displayVal = isDecimal ? count : n
  return (
    <div className="glass-card reveal p-6 text-center group hover:border-gold-400/60" style={{ transitionDelay: `${index * 0.1}s` }}>
      <div className="w-12 h-12 mx-auto mb-3 rounded-xl flex items-center justify-center bg-gold-400/10 border border-gold-400/20 text-gold-400 text-lg transition-transform duration-300 group-hover:scale-110 group-hover:bg-gold-400/20">
        <i className={icon}></i>
      </div>
      <p className="stat-number group-hover:scale-105 transition-transform duration-300">{displayVal}{suffix}</p>
      <p className="text-gray-400 mt-2 text-sm font-medium">{label}</p>
    </div>
  )
}

export default function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="deco-circle" style={{ width: 500, height: 500, top: -100, left: -100, opacity: 0.05 }} />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Heading */}
        <div className="text-center mb-16 reveal">
          <p className="text-gold-400 font-semibold tracking-widest text-sm uppercase mb-3">Get To Know</p>
          <h2 className="text-4xl lg:text-5xl font-display font-bold section-title inline-block">About Me</h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Image */}
          <div className="relative reveal">
            <div className="relative w-full max-w-md mx-auto group">
              {/* Outer Glowing Backdrop Aura */}
              <div
                className="absolute inset-0 translate-x-3 translate-y-3 rounded-2xl transition-transform duration-500 group-hover:translate-x-5 group-hover:translate-y-5"
                style={{
                  background: 'linear-gradient(135deg, rgba(var(--a500c),0.3), rgba(var(--a600c),0.15))',
                  border: '1px solid rgba(var(--a500c),0.3)',
                  boxShadow: '0 0 40px rgba(var(--a500c),0.15)',
                }}
              />
              <img
                src={profileImg}
                alt="Muhammad Taufiq Abdus Salam"
                className="relative rounded-2xl w-full object-cover shadow-2xl transition-transform duration-500 group-hover:scale-[1.01]"
                style={{ height: 480 }}
              />

              {/* Floating Badge on Image */}
              <div className="glass-card absolute -bottom-5 -right-5 p-4 px-6 text-center shadow-[0_10px_30px_rgba(0,0,0,0.5)] border-gold-400/30 animate-float">
                <div className="flex items-center gap-2 justify-center mb-0.5">
                  <span className="w-2 h-2 rounded-full bg-gold-400 animate-pulse"></span>
                  <p className="text-lg font-bold text-gold-gradient">Full Stack</p>
                </div>
                <p className="text-gray-400 text-xs font-medium">Web Developer</p>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="reveal" style={{ transitionDelay: '0.15s' }}>
            <h3 className="text-3xl sm:text-4xl font-bold mb-6">
              Full Stack Developer & <span className="text-gold-gradient">Problem Solver</span>
            </h3>
            <p className="text-gray-300 text-base sm:text-lg leading-relaxed mb-6">
              Saya merupakan lulusan D-IV Sistem Informasi Bisnis Politeknik Negeri Malang dengan IPK 3,65. Memiliki ketertarikan mendalam di bidang
              pengembangan perangkat lunak, khususnya arsitektur aplikasi berbasis web dan pengelolaan sistem informasi. Memiliki
              pengalaman nyata dalam membangun aplikasi menggunakan PHP (Laravel), Python, Java, JavaScript, MySQL, PostgreSQL, Tailwind CSS, dan Bootstrap.
              Serta terampil dalam perancangan database (Database Design), integrasi REST API, AI Integration, web scraping, dan pengolahan data.
            </p>
            <p className="text-gray-400 text-base sm:text-lg leading-relaxed mb-8">
              Selama perkuliahan dan magang, saya terbiasa mengerjakan proyek end-to-end, mulai dari analisis kebutuhan, perancangan antarmuka,
              pengembangan backend, hingga optimasi database. Saya memiliki etos kerja disiplin, teliti, adaptif, berkomitmen pada kerja sama tim,
              serta bertanggung jawab penuh dalam menyelesaikan setiap tantangan teknis.
            </p>

            <div className="grid grid-cols-2 gap-6 mb-8 p-5 rounded-2xl bg-white/[0.02] border border-white/5">
              {[
                { label: 'Name', value: 'Muhammad Taufiq Abdus Salam', className: 'text-white font-semibold' },
                { label: 'Location', value: 'Indonesia', className: 'text-white font-semibold' },
              ].map((item, i) => (
                <div key={i}>
                  <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">{item.label}</p>
                  <p className={item.className}>{item.value}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 mb-8">
              {[
                'PHP / Laravel', 'Python', 'Java', 'JavaScript', 'MySQL', 'PostgreSQL',
                'Tailwind CSS', 'Bootstrap', 'Database Design', 'REST API', 'AI Integration',
                'Web Scraping', 'Data Processing'
              ].map(tag => (
                <span key={tag} className="badge cursor-default">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-20">
          {stats.map((s, i) => <StatCard key={s.label} {...s} index={i} />)}
        </div>
      </div>
    </section>
  )
}
