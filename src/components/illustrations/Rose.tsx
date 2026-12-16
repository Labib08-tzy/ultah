import { useId } from 'react'

export type RoseTone = 'red' | 'wine' | 'pink' | 'cream'

const TONES: Record<RoseTone, { hi: string; mid: string; lo: string; core: string; edge: string }> = {
  red: { hi: '#9C384B', mid: '#8E4F73', lo: '#14295A', core: '#0B1A3A', edge: '#460C18' },
  wine: { hi: '#8E4F73', mid: '#14295A', lo: '#0B1A3A', core: '#1F050B', edge: '#2A070E' },
  pink: { hi: '#D48A95', mid: '#A84B5D', lo: '#8E4F73', core: '#14295A', edge: '#691D2C' },
  cream: { hi: '#FFF8EC', mid: '#EAF4FB', lo: '#D9C09E', core: '#B69267', edge: '#B08F67' },
}

const PETALS = Array.from({ length: 11 }, (_, i) => {
  const t = i / 10
  return {
    rot: (i * 137.5) % 360,
    scale: 1.02 - t * 0.74,
    layer: t < 0.34 ? 'o' : t < 0.7 ? 'm' : 'i',
  }
})

const PETAL =
  'M50 52 C 18 48, 4 22, 26 9 C 42 0, 60 0, 74 9 C 96 22, 82 48, 50 52 Z'

interface RoseProps {
  size?: number
  tone?: RoseTone
  rotate?: number
  className?: string
}

/**
 * Layered, hand-built SVG rose tailored to the Maroon, Rose Maroon & Warm Cream palette.
 */
export function Rose({ size = 120, tone = 'red', rotate = 0, className }: RoseProps) {
  const uid = useId().replace(/:/g, '')
  const c = TONES[tone]
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={className}
      style={{ transform: rotate ? `rotate(${rotate}deg)` : undefined, overflow: 'visible' }}
      aria-hidden
      focusable="false"
    >
      <defs>
        <radialGradient id={`o${uid}`} cx="50%" cy="85%" r="95%">
          <stop offset="0" stopColor={c.lo} />
          <stop offset="0.55" stopColor={c.mid} />
          <stop offset="1" stopColor={c.hi} />
        </radialGradient>
        <radialGradient id={`m${uid}`} cx="50%" cy="85%" r="90%">
          <stop offset="0" stopColor={c.core} />
          <stop offset="0.5" stopColor={c.lo} />
          <stop offset="1" stopColor={c.mid} />
        </radialGradient>
        <radialGradient id={`i${uid}`} cx="50%" cy="80%" r="90%">
          <stop offset="0" stopColor={c.core} />
          <stop offset="1" stopColor={c.lo} />
        </radialGradient>
        <radialGradient id={`s${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#000" stopOpacity="0.45" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="50" cy="62" rx="50" ry="44" fill={`url(#s${uid})`} />
      {PETALS.map((pt, i) => (
        <g key={i} transform={`rotate(${pt.rot} 50 50) translate(50 50) scale(${pt.scale}) translate(-50 -50)`}>
          <path d={PETAL} fill={`url(#${pt.layer}${uid})`} stroke={c.edge} strokeWidth={0.9 / pt.scale} strokeOpacity="0.55" strokeLinejoin="round" />
          <path d="M26 15 C 40 6, 60 6, 74 15" fill="none" stroke="#F4FAFE" strokeOpacity={0.08 + pt.scale * 0.14} strokeWidth={1.6 / pt.scale} strokeLinecap="round" />
        </g>
      ))}
      <circle cx="50" cy="50" r="4" fill={c.core} opacity="0.85" />
    </svg>
  )
}
