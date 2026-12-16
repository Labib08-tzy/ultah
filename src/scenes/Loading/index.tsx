import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { SceneShell } from '../../components/layout/SceneShell'
import { Backdrop } from '../../components/layout/Backdrop'
import { Particles } from '../../components/animations/Particles'
import { useScene } from '../../app/sceneContext'
import { usePreload } from '../../hooks/usePreload'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { birthday } from '../../config/birthday'

const HEART =
  'M100 172 C 20 112, 6 62, 38 34 C 64 12, 92 26, 100 52 C 108 26, 136 12, 162 34 C 194 62, 180 112, 100 172 Z'
const WAVE_A = 'M0 12 Q25 0 50 12 T100 12 T150 12 T200 12 T250 12 T300 12 T350 12 T400 12 V90 H0 Z'
const WAVE_B = 'M0 10 Q25 22 50 10 T100 10 T150 10 T200 10 T250 10 T300 10 T350 10 T400 10 V90 H0 Z'

const MIN_MS = 4200
const BUBBLES = [
  { x: 82, d: 3.4, s: 4, delay: 0 },
  { x: 108, d: 4.2, s: 3, delay: 1.1 },
  { x: 96, d: 3.8, s: 5, delay: 2.2 },
  { x: 124, d: 4.6, s: 3, delay: 0.6 },
  { x: 70, d: 4.1, s: 3.5, delay: 1.8 },
]

/** Scene 02: liquid slowly fills a glass heart vessel. Progress follows real asset loading. */
export function LoadingScene() {
  const { next } = useScene()
  const reduced = useReducedMotion()
  const art = birthday.chibi
  const { progress: real, done } = usePreload({
    images: [art.boy, art.girl, art.arm, art.faceBlink, art.faceHappy],
    fonts: [
      '400 24px "Coolvetica"',
      '400 16px "Poppins"',
      '500 16px "Poppins"',
      '400 20px "Bebas Neue"',
      '400 24px "Tondu"',
    ],
  })
  const realRef = useRef(0)
  realRef.current = real
  const levelRef = useRef<SVGGElement>(null)
  const textRef = useRef<HTMLSpanElement>(null)
  const [finished, setFinished] = useState(false)

  useEffect(() => {
    const start = performance.now()
    const minMs = reduced ? 1200 : MIN_MS
    let raf = 0
    let shown = 0
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / minMs)
      const eased = 1 - Math.pow(1 - t, 2.2)
      const target = Math.min(eased, realRef.current)
      shown += (target - shown) * 0.18
      if (target >= 0.999 && shown > 0.995) shown = 1
      const y = 178 - shown * 158
      levelRef.current?.setAttribute('transform', `translate(0 ${y.toFixed(2)})`)
      if (textRef.current) textRef.current.textContent = `${Math.round(shown * 100)}`
      if (shown >= 1) {
        setFinished(true)
        return
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [reduced])

  useEffect(() => {
    if (!finished || !done) return
    const t = window.setTimeout(next, 900)
    return () => window.clearTimeout(t)
  }, [finished, done, next])

  return (
    <SceneShell theme="wine" label="Loading">
      <Backdrop variant="wine" wall={false} />
      <Particles count={26} color="169,214,240" mode="rise" />

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-gutter">
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease: 'easeOut' }}
          className="relative"
          style={{ width: 'min(70vw, 290px)', aspectRatio: '200 / 190' }}
        >
          <svg viewBox="0 0 200 190" className="h-full w-full overflow-visible" aria-hidden focusable="false">
            <defs>
              <clipPath id="heart-clip">
                <path d={HEART} />
              </clipPath>
              <linearGradient id="water" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#8F2E40" stopOpacity="0.96" />
                <stop offset="0.5" stopColor="#14295A" />
                <stop offset="1" stopColor="#0B1A3A" />
              </linearGradient>
              <linearGradient id="water2" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#A9D6F0" stopOpacity="0.45" />
                <stop offset="1" stopColor="#8E4F73" stopOpacity="0.55" />
              </linearGradient>
              <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#EAF4FB" stopOpacity="0.88" />
                <stop offset="0.5" stopColor="#A9D6F0" stopOpacity="0.6" />
                <stop offset="1" stopColor="#EAF4FB" stopOpacity="0.8" />
              </linearGradient>
              <radialGradient id="glassFill" cx="40%" cy="30%" r="80%">
                <stop offset="0" stopColor="#EAF4FB" stopOpacity="0.14" />
                <stop offset="1" stopColor="#EAF4FB" stopOpacity="0.02" />
              </radialGradient>
              <filter id="soft" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="5" />
              </filter>
            </defs>

            <ellipse cx="100" cy="180" rx="64" ry="7" fill="#000" opacity="0.4" filter="url(#soft)" />
            <path d={HEART} fill="url(#glassFill)" />

            <g clipPath="url(#heart-clip)">
              <g ref={levelRef} transform="translate(0 178)">
                <g style={{ animation: 'wave-x-rev 5.5s linear infinite' }} opacity="0.75">
                  <path d={WAVE_B} fill="url(#water2)" transform="translate(-100 -4)" />
                </g>
                <g style={{ animation: 'wave-x 3.6s linear infinite' }}>
                  <path d={WAVE_A} fill="url(#water)" transform="translate(-100 0)" />
                </g>
                <path d="M60 40 C 70 60, 66 80, 74 100" stroke="#EAF4FB" strokeOpacity="0.16" strokeWidth="4.5" fill="none" strokeLinecap="round" />
                <path d="M128 36 C 120 56, 126 76, 118 96" stroke="#EAF4FB" strokeOpacity="0.12" strokeWidth="3.5" fill="none" strokeLinecap="round" />
                {BUBBLES.map((b, i) => (
                  <circle
                    key={i}
                    cx={b.x}
                    cy={70}
                    r={b.s}
                    fill="none"
                    stroke="#EAF4FB"
                    strokeOpacity="0.55"
                    strokeWidth="1"
                    className="bubble"
                    style={{ animation: `bubble-up ${b.d}s ease-in ${b.delay}s infinite`, transformBox: 'fill-box', transformOrigin: 'center' }}
                  />
                ))}
              </g>
            </g>

            <path d={HEART} fill="none" stroke="url(#glass)" strokeWidth="2.6" />
            <path d={HEART} fill="none" stroke="#A9D6F0" strokeOpacity="0.22" strokeWidth="8" filter="url(#soft)" />
            <path d="M34 54 C 30 40, 44 28, 58 28" stroke="#F4FAFE" strokeOpacity="0.78" strokeWidth="3.2" strokeLinecap="round" fill="none" />
            <path d="M26 66 C 25 62, 25 60, 26 57" stroke="#F4FAFE" strokeOpacity="0.55" strokeWidth="2.2" strokeLinecap="round" fill="none" />
            <path d="M158 38 C 172 46, 178 60, 174 74" stroke="#A9D6F0" strokeOpacity="0.4" strokeWidth="2" strokeLinecap="round" fill="none" />
          </svg>
        </motion.div>

        <div className="mt-8 text-center">
          <p className="font-label text-[56px] leading-none tracking-[0.06em] text-cream tabular-nums" aria-live="off">
            <span ref={textRef}>0</span>
            <span className="ml-1 align-top text-[24px] text-gold">%</span>
          </p>
          <p className="mt-3 font-sans text-[14px] font-light tracking-[0.04em] text-cream/80">{birthday.texts.loadingCaption}</p>
        </div>
      </div>
    </SceneShell>
  )
}
