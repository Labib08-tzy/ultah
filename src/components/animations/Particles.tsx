import { useEffect, useRef } from 'react'
import { useDeviceTier } from '../../hooks/useDeviceTier'
import { useReducedMotion } from '../../hooks/useReducedMotion'

interface ParticlesProps {
  /** Base amount on a good device (automatically reduced on weak ones) */
  count?: number
  /** rgb string like "214,178,108" */
  color?: string
  /** 'dust' drifts slowly, 'sparkle' twinkles, 'rise' floats upward */
  mode?: 'dust' | 'sparkle' | 'rise' | 'snow'
  className?: string
}

interface P {
  x: number
  y: number
  r: number
  vx: number
  vy: number
  a: number
  phase: number
  speed: number
}

/** Floating dust / sparkles on a canvas. Pauses when the tab is hidden. */
export function Particles({ count = 46, color = '255,236,200', mode = 'dust', className }: ParticlesProps) {
  const ref = useRef<HTMLCanvasElement>(null)
  const tier = useDeviceTier()
  const reduced = useReducedMotion()

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const amount = Math.max(8, Math.round(count * (tier === 'low' ? 0.4 : 1) * (reduced ? 0.4 : 1)))
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let w = 0
    let h = 0
    let raf = 0
    let running = true
    let particles: P[] = []

    const make = (): P => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.6 + Math.random() * 2.1,
      vx: (Math.random() - 0.5) * 0.18,
      vy: mode === 'rise' ? -(0.15 + Math.random() * 0.35) : mode === 'snow' ? 0.12 + Math.random() * 0.3 : (Math.random() - 0.5) * 0.14,
      a: 0.2 + Math.random() * 0.6,
      phase: Math.random() * Math.PI * 2,
      speed: 0.4 + Math.random() * 1.2,
    })

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      w = rect.width
      h = rect.height
      canvas.width = Math.max(1, Math.floor(w * dpr))
      canvas.height = Math.max(1, Math.floor(h * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      particles = Array.from({ length: amount }, make)
    }

    const draw = (t: number) => {
      if (!running) return
      ctx.clearRect(0, 0, w, h)
      for (const p of particles) {
        p.x += p.vx
        p.y += p.vy
        if (p.x < -10) p.x = w + 10
        if (p.x > w + 10) p.x = -10
        if (p.y < -10) p.y = h + 10
        if (p.y > h + 10) p.y = -10
        const tw = mode === 'dust' || mode === 'snow' ? 0.75 + 0.25 * Math.sin(t / 900 * p.speed + p.phase) : 0.35 + 0.65 * Math.abs(Math.sin(t / 700 * p.speed + p.phase))
        const alpha = p.a * tw
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3.2)
        g.addColorStop(0, `rgba(${color},${alpha})`)
        g.addColorStop(1, `rgba(${color},0)`)
        ctx.fillStyle = g
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r * 3.2, 0, Math.PI * 2)
        ctx.fill()
      }
      raf = requestAnimationFrame(draw)
    }

    const onVisibility = () => {
      if (document.hidden) {
        running = false
        cancelAnimationFrame(raf)
      } else if (!running) {
        running = true
        raf = requestAnimationFrame(draw)
      }
    }

    resize()
    raf = requestAnimationFrame(draw)
    window.addEventListener('resize', resize)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      running = false
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [count, color, mode, tier, reduced])

  return <canvas ref={ref} aria-hidden className={className ?? 'pointer-events-none absolute inset-0 h-full w-full z-[2]'} />
}
