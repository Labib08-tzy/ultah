import { useId } from 'react'

interface WaxSealProps {
  size?: number
  /** small letter or heart inside */
  mark?: string
  /** maroon (default) or metallic gold (#A9D6F0) */
  tone?: 'burgundy' | 'gold'
  className?: string
}

/** Maroon or Metallic Gold wax seal with an embossed heart. */
export function WaxSeal({ size = 96, mark, tone = 'burgundy', className }: WaxSealProps) {
  const uid = useId().replace(/:/g, '')
  const c =
    tone === 'gold'
      ? { a: '#E8CC82', b: '#A9D6F0', c: '#8B6823', ink: '#234A78', hi: '#DCEBFA', ring: '#234A78' }
      : { a: '#8B2E40', b: '#14295A', c: '#0B1A3A', ink: '#0B1A3A', hi: '#A9D6F0', ring: '#24050B' }
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} className={className} aria-hidden focusable="false" overflow="visible">
      <defs>
        <radialGradient id={`w${uid}`} cx="38%" cy="32%" r="75%">
          <stop offset="0" stopColor={c.a} />
          <stop offset="0.52" stopColor={c.b} />
          <stop offset="1" stopColor={c.c} />
        </radialGradient>
        <filter id={`f${uid}`} x="-20%" y="-20%" width="140%" height="150%">
          <feDropShadow dx="0" dy="4" stdDeviation="3" floodColor="#140306" floodOpacity="0.48" />
        </filter>
      </defs>
      <path
        filter={`url(#${`f${uid}`})`}
        fill={`url(#w${uid})`}
        d="M50 4 C 60 2, 66 8, 74 10 C 84 12, 92 20, 92 30 C 96 40, 98 46, 94 56 C 94 68, 88 78, 78 84 C 70 92, 58 96, 48 94 C 36 96, 24 90, 16 80 C 6 72, 4 60, 6 48 C 4 36, 10 24, 20 16 C 28 8, 40 6, 50 4 Z"
      />
      <circle cx="50" cy="50" r="32" fill="none" stroke={c.ring} strokeOpacity="0.42" strokeWidth="1.6" />
      <circle cx="50" cy="50" r="32" fill="none" stroke="#A9D6F0" strokeOpacity="0.32" strokeWidth="0.9" transform="translate(0.7 0.8)" />
      {mark ? (
        <text x="50" y="61" textAnchor="middle" fontFamily="Coolvetica, Poppins, sans-serif" fontSize="34" fill={c.ink} stroke={c.hi} strokeOpacity="0.4" strokeWidth="0.5">
          {mark}
        </text>
      ) : (
        <path
          d="M50 70 C 28 54, 32 36, 42 36 C 47 36, 50 40, 50 43 C 50 40, 53 36, 58 36 C 68 36, 72 54, 50 70 Z"
          fill={c.ink}
          stroke={c.hi}
          strokeOpacity="0.45"
          strokeWidth="0.8"
        />
      )}
      <path d="M26 30 C 32 20, 44 14, 54 14" stroke="#DCEBFA" strokeOpacity="0.28" strokeWidth="2.2" fill="none" strokeLinecap="round" />
    </svg>
  )
}
