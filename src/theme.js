// Daftar tema warna. `preview` dipakai untuk swatch di pemilih tema.
export const THEMES = [
  { id: 'gold', name: 'Royal Gold', preview: ['#fce881', '#f5c842', '#ff9a00'] },
  { id: 'ocean', name: 'Ocean Cyan', preview: ['#a5f3fc', '#22d3ee', '#3b82f6'] },
  { id: 'violet', name: 'Cosmic Violet', preview: ['#ddd6fe', '#a78bfa', '#ec4899'] },
  { id: 'emerald', name: 'Emerald Matrix', preview: ['#a7f3d0', '#34d399', '#84cc16'] },
  { id: 'rose', name: 'Sunset Rose', preview: ['#fecdd3', '#fb7185', '#f97316'] },
  { id: 'arctic', name: 'Arctic Silver', preview: ['#ffffff', '#e2e8f0', '#7dd3fc'] },
]

const STORAGE_KEY = 'portfolio-theme'

export function getInitialTheme() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved && THEMES.some(t => t.id === saved)) return saved
  } catch {
    // localStorage bisa tidak tersedia (mode privat) — abaikan
  }
  return 'gold'
}

export function applyTheme(id) {
  document.documentElement.setAttribute('data-theme', id)
  try {
    localStorage.setItem(STORAGE_KEY, id)
  } catch {
    // abaikan
  }
  window.dispatchEvent(new CustomEvent('themechange', { detail: id }))
}

/**
 * Ganti tema dengan animasi lingkaran yang membesar dari titik klik.
 * Jika browser belum mendukung View Transitions, tema langsung diganti.
 */
export function switchThemeAnimated(id, x, y) {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!document.startViewTransition || reduceMotion) {
    applyTheme(id)
    return
  }

  const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))
  const transition = document.startViewTransition(() => applyTheme(id))

  transition.ready
    .then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 750, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', pseudoElement: '::view-transition-new(root)' }
      )
    })
    .catch(() => {})
}
