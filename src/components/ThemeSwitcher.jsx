import { useEffect, useRef, useState } from 'react'
import { THEMES, switchThemeAnimated } from '../theme'

export default function ThemeSwitcher({ theme, onChange }) {
  const [open, setOpen] = useState(false)
  const panelRef = useRef(null)

  // Tutup panel saat klik di luar atau tekan Escape
  useEffect(() => {
    if (!open) return
    const onDown = e => {
      if (panelRef.current && !panelRef.current.contains(e.target)) setOpen(false)
    }
    const onKey = e => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const pick = (id, e) => {
    if (id === theme) return
    const rect = e.currentTarget.getBoundingClientRect()
    switchThemeAnimated(id, rect.left + rect.width / 2, rect.top + rect.height / 2)
    onChange(id)
  }

  const active = THEMES.find(t => t.id === theme) ?? THEMES[0]

  return (
    <div ref={panelRef} className="fixed bottom-8 left-8 z-[60]">
      {/* Panel pilihan tema */}
      {open && (
        <div
          className="animate-pop-in absolute bottom-16 left-0 w-64 p-4 rounded-2xl"
          style={{
            background: 'rgba(16,16,24,0.92)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1px solid rgba(var(--a500c),0.3)',
            boxShadow: '0 20px 50px rgba(0,0,0,0.6), 0 0 30px rgba(var(--a500c),0.15)',
          }}
          role="dialog"
          aria-label="Pilih tema warna"
        >
          <div className="flex items-center justify-between mb-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-gold-400">Color Theme</p>
            <span className="text-[10px] text-gray-500">{THEMES.length} mode</span>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            {THEMES.map((t, i) => {
              const isActive = t.id === theme
              return (
                <button
                  key={t.id}
                  onClick={e => pick(t.id, e)}
                  title={t.name}
                  aria-label={`Tema ${t.name}`}
                  aria-pressed={isActive}
                  className="animate-pop-in group flex flex-col items-center gap-1.5 p-2 rounded-xl transition-all duration-300 hover:bg-white/5 cursor-pointer"
                  style={{
                    animationDelay: `${i * 0.04}s`,
                    border: isActive ? '1px solid rgba(var(--a400c),0.7)' : '1px solid transparent',
                    background: isActive ? 'rgba(var(--a500c),0.12)' : undefined,
                  }}
                >
                  <span
                    className="relative w-9 h-9 rounded-full transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12"
                    style={{
                      background: `conic-gradient(from 200deg, ${t.preview[0]}, ${t.preview[1]}, ${t.preview[2]}, ${t.preview[0]})`,
                      boxShadow: isActive ? `0 0 18px ${t.preview[1]}` : `0 0 0 2px rgba(255,255,255,0.06)`,
                    }}
                  >
                    {isActive && (
                      <i className="fas fa-check absolute inset-0 flex items-center justify-center text-[11px] text-black/80"></i>
                    )}
                  </span>
                  <span className={`text-[10px] leading-tight text-center ${isActive ? 'text-white font-semibold' : 'text-gray-400'}`}>
                    {t.name.split(' ')[1] ?? t.name}
                  </span>
                </button>
              )
            })}
          </div>

          <p className="mt-3 pt-3 text-[11px] text-gray-500 border-t border-white/5">
            Aktif: <span className="text-gold-300 font-medium">{active.name}</span>
          </p>
        </div>
      )}

      {/* Tombol pemicu dengan border berputar */}
      <button
        onClick={() => setOpen(o => !o)}
        aria-label="Ganti tema warna"
        aria-expanded={open}
        className="spin-border group w-12 h-12 rounded-full p-[2px] shadow-[0_0_25px_rgba(var(--a500c),0.35)] transition-transform duration-300 hover:scale-110 cursor-pointer"
      >
        <span className="w-full h-full rounded-full flex items-center justify-center" style={{ background: 'rgb(var(--bgc))' }}>
          <i className={`fas ${open ? 'fa-xmark' : 'fa-palette'} text-gold-400 transition-transform duration-500 group-hover:rotate-[20deg]`}></i>
        </span>
      </button>
    </div>
  )
}
