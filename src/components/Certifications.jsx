import { useEffect, useRef, useState } from 'react'
import sertifikasiImg from '../assets/sertif.jpeg'
import sertifikasiImg1 from '../assets/pelatihan.png'
import sertifikasiImg2 from '../assets/software.jpg'
import sertifikasiImg3 from '../assets/sql.jpg'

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

const certifications = [
  {
    title: 'Pemrograman Software Komputer',
    issuer: 'LSP POLINEMA | BNSP',
    year: '2026',
    image: sertifikasiImg,
  },
  {
    title: 'SQL-Advanced',
    issuer: 'HackerRank',
    year: '2026',
    image: sertifikasiImg3,
  },
  {
    title: 'Software Engineer',
    issuer: 'HackerRank',
    year: '2026',
    image: sertifikasiImg2,
  },
  {
    title: 'Belajar Prinsip Pemrograman SOLID | Pelatihan',
    issuer: 'Dicoding',
    year: '2026',
    image: sertifikasiImg1,
  },
]


function CertificateCard({ item, index, visible }) {
  return (
    <div
      className={`glass-card overflow-hidden flex flex-col min-w-0 reveal group hover:border-gold-400/60 hover:shadow-[0_0_35px_rgba(var(--a500c),0.22)] hover:-translate-y-2 transition-all duration-400 ${visible ? 'visible' : ''}`}
      style={{ transitionDelay: `${index * 0.15}s` }}
    >
      {/* Bukti sertifikat */}
      {item.image ? (
        <a href={item.image} target="_blank" rel="noreferrer" className="block relative group/img overflow-hidden">
          <img
            src={item.image}
            alt={`Sertifikat ${item.title}`}
            loading="lazy"
            className="w-full h-64 object-cover transition-transform duration-700 group-hover/img:scale-110"
          />
          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2 text-white text-sm font-semibold backdrop-blur-[2px]">
            <i className="fas fa-arrow-up-right-from-square text-gold-400"></i>
            <span>Lihat Sertifikat Penuh</span>
          </div>
        </a>
      ) : (
        <div
          className="w-full h-64 flex flex-col items-center justify-center gap-3 text-gray-500"
          style={{ background: 'rgba(var(--bgc),0.6)', borderBottom: '1px solid rgba(var(--a500c),0.15)' }}
        >
          <i className="fas fa-image text-4xl" style={{ color: 'rgba(var(--a400c),0.4)' }}></i>
          <span className="text-sm">Bukti sertifikat segera ditambahkan</span>
        </div>
      )}

      <div className="p-6 flex-1 min-w-0">
        <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6"
            style={{ background: 'rgba(var(--a500c),0.15)', border: '1px solid rgba(var(--a500c),0.3)' }}>
            <i className="fas fa-certificate text-xl" style={{ color: 'rgb(var(--a400c))' }}></i>
          </div>
          <span className="badge text-xs group-hover:bg-gold-400/25 transition-colors">{item.year}</span>
        </div>
        <h3 className="text-lg font-bold mb-1 text-white group-hover:text-gold-300 transition-colors">{item.title}</h3>
        <p className="font-medium text-sm" style={{ color: 'rgb(var(--a400c))' }}>{item.issuer}</p>
      </div>
    </div>
  )
}

export default function Certifications() {
  const [ref1, v1] = useReveal()
  const [ref2, v2] = useReveal()

  return (
    <section id="certifications" className="py-24 relative overflow-hidden">
      <div className="deco-circle" style={{ width: 400, height: 400, bottom: -150, left: -150, opacity: 0.08 }} />

      <div className="max-w-5xl mx-auto px-6">

        <div ref={ref1} className={`text-center mb-16 reveal ${v1 ? 'visible' : ''}`}>
          <p className="text-gold-400 font-semibold tracking-widest text-sm uppercase mb-3">Credentials</p>
          <h2 className="text-4xl lg:text-5xl font-display font-bold section-title inline-block">Certifications</h2>
          <p className="text-gray-400 mt-6 max-w-xl mx-auto">
            Sertifikasi kompetensi resmi sebagai bukti kualifikasi dan profesionalitas di bidang teknologi informasi.
          </p>
        </div>

        <div
          ref={ref2}
          className={certifications.length === 1 ? 'max-w-xl mx-auto' : 'grid grid-cols-1 md:grid-cols-2 gap-8'}
        >
          {certifications.map((item, i) => (
            <CertificateCard key={item.title} item={item} index={i} visible={v2} />
          ))}
        </div>
      </div>
    </section>
  )
}
