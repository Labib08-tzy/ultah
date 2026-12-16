import { useEffect, useRef } from 'react'
import { useAudio } from './AudioProvider'
import { useReducedMotion } from '../../hooks/useReducedMotion'

interface VisualizerProps {
  playing: boolean
  bars?: number
  className?: string
}

/**
 * Animated equalizer. Uses the real audio spectrum when the Web Audio analyser
 * is available, otherwise a smooth simulated motion so it never looks broken.
 */
export function Visualizer({ playing, bars = 28, className }: VisualizerProps) {
  const ref = useRef<HTMLCanvasElement>(null)
  const { getAnalyser } = useAudio()
  const reduced = useReducedMotion()

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let raf = 0
    let w = 0
    let h = 0
    const levels = new Array(bars).fill(0.06)

    const resize = () => {
      const r = canvas.getBoundingClientRect()
      w = r.width
      h = r.height
      canvas.width = Math.max(1, Math.floor(w * dpr))
      canvas.height = Math.max(1, Math.floor(h * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const color = () => getComputedStyle(canvas).color || '#F2C9D6'

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h)
      const analyser = getAnalyser()
      let data: Uint8Array<ArrayBuffer> | null = null
      if (analyser && playing) {
        data = new Uint8Array(new ArrayBuffer(analyser.frequencyBinCount))
        analyser.getByteFrequencyData(data)
        // silent / suspended context -> fall back to simulation
        if (!data.some((v) => v > 0)) data = null
      }
      const gap = 3
      const bw = Math.max(2, (w - gap * (bars - 1)) / bars)
      ctx.fillStyle = color()
      for (let i = 0; i < bars; i++) {
        let target = 0.06
        if (playing) {
          if (data) {
            const idx = Math.min(data.length - 1, Math.floor((i / bars) * data.length * 0.75))
            target = Math.max(0.06, data[idx] / 255)
          } else if (!reduced) {
            target = 0.18 + 0.5 * Math.abs(Math.sin(t / 380 + i * 0.55) * Math.cos(t / 610 + i * 0.3))
          } else {
            target = 0.25
          }
        }
        levels[i] += (target - levels[i]) * 0.28
        const bh = Math.max(3, levels[i] * h)
        const x = i * (bw + gap)
        const y = (h - bh) / 2
        ctx.globalAlpha = 0.45 + levels[i] * 0.55
        ctx.beginPath()
        ctx.roundRect?.(x, y, bw, bh, bw / 2)
        if (!ctx.roundRect) ctx.rect(x, y, bw, bh)
        ctx.fill()
      }
      ctx.globalAlpha = 1
      raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [playing, bars, getAnalyser, reduced])

  return <canvas ref={ref} aria-hidden className={className ?? 'h-10 w-full text-blush'} />
}
