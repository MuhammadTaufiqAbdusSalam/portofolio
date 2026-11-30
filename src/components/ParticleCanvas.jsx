import { useEffect, useRef } from 'react'

export default function ParticleCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animFrameId

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    // Mouse coordinates tracking
    const mouse = { x: null, y: null, radius: 140 }

    const onMouseMove = (e) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
    }
    const onMouseLeave = () => {
      mouse.x = null
      mouse.y = null
    }

    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('mouseleave', onMouseLeave)

    // Warna diambil dari variabel CSS tema aktif (canvas tidak bisa membaca var() langsung)
    const palette = { light: '#f5c842', base: '#d4a017' }
    const readPalette = () => {
      const s = getComputedStyle(document.documentElement)
      const a400 = s.getPropertyValue('--a400c').trim()
      const a500 = s.getPropertyValue('--a500c').trim()
      if (a400) palette.light = `rgb(${a400})`
      if (a500) palette.base = `rgb(${a500})`
    }
    readPalette()
    window.addEventListener('themechange', readPalette)

    const PARTICLE_COUNT = Math.min(Math.floor(window.innerWidth / 20), 75)

    class Particle {
      constructor() {
        this.reset(true)
      }

      reset(initial = false) {
        this.x = initial ? Math.random() * canvas.width : (Math.random() > 0.5 ? 0 : canvas.width)
        this.y = Math.random() * canvas.height
        this.size = Math.random() * 2 + 0.8
        this.baseSpeedX = (Math.random() - 0.5) * 0.4
        this.baseSpeedY = (Math.random() - 0.5) * 0.4
        this.speedX = this.baseSpeedX
        this.speedY = this.baseSpeedY
        this.opacity = Math.random() * 0.45 + 0.15
        this.light = Math.random() > 0.4
        this.pulse = Math.random() * Math.PI * 2
        this.pulseSpeed = Math.random() * 0.02 + 0.01
      }

      update() {
        // Rhythmic twinkling pulse
        this.pulse += this.pulseSpeed

        // Mouse interaction
        if (mouse.x !== null && mouse.y !== null) {
          const dx = mouse.x - this.x
          const dy = mouse.y - this.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < mouse.radius) {
            const force = (1 - dist / mouse.radius) * 0.8
            // gentle deflection away from cursor
            this.x -= (dx / dist) * force * 1.5
            this.y -= (dy / dist) * force * 1.5
          }
        }

        this.x += this.speedX
        this.y += this.speedY

        // Wrap around bounds
        if (this.x < -20) this.x = canvas.width + 10
        if (this.x > canvas.width + 20) this.x = -10
        if (this.y < -20) this.y = canvas.height + 10
        if (this.y > canvas.height + 20) this.y = -10
      }

      draw() {
        const alpha = this.opacity * (0.6 + 0.4 * Math.sin(this.pulse))
        const color = this.light ? palette.light : palette.base
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
        ctx.fillStyle = color
        ctx.globalAlpha = Math.max(0, Math.min(1, alpha))
        ctx.shadowColor = color
        ctx.shadowBlur = 8
        ctx.fill()
        ctx.shadowBlur = 0
        ctx.globalAlpha = 1
      }
    }

    const particles = Array.from({ length: PARTICLE_COUNT }, () => new Particle())

    const drawConnections = () => {
      // Connect particles to each other
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 110) {
            ctx.beginPath()
            ctx.strokeStyle = palette.base
            ctx.globalAlpha = (1 - dist / 110) * 0.12
            ctx.lineWidth = 0.8
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.stroke()
            ctx.globalAlpha = 1
          }
        }

        // Connect particles to mouse
        if (mouse.x !== null && mouse.y !== null) {
          const mdx = particles[i].x - mouse.x
          const mdy = particles[i].y - mouse.y
          const mdist = Math.sqrt(mdx * mdx + mdy * mdy)
          if (mdist < mouse.radius) {
            ctx.beginPath()
            ctx.strokeStyle = palette.light
            ctx.globalAlpha = (1 - mdist / mouse.radius) * 0.28
            ctx.lineWidth = 1
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(mouse.x, mouse.y)
            ctx.stroke()
            ctx.globalAlpha = 1
          }
        }
      }
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      drawConnections()
      particles.forEach(p => {
        p.update()
        p.draw()
      })
      animFrameId = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseleave', onMouseLeave)
      window.removeEventListener('themechange', readPalette)
      cancelAnimationFrame(animFrameId)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    />
  )
}
