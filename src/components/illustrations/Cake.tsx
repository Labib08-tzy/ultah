import { useId } from 'react'

interface CakeProps {
  size?: number
  /** candles lit (flames flicker) */
  lit?: boolean
  className?: string
}

/** Two-tier Warm Cream & Maroon cake with 3 candles and gold pearls. */
export function Cake({ size = 170, lit = true, className }: CakeProps) {
  const uid = useId().replace(/:/g, '')
  return (
    <svg viewBox="0 0 200 170" width={size} height={size * 0.85} className={className} aria-hidden focusable="false" overflow="visible">
      <defs>
        <linearGradient id={`b${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8E4F73" />
          <stop offset="0.5" stopColor="#14295A" />
          <stop offset="1" stopColor="#0B1A3A" />
        </linearGradient>
        <linearGradient id={`c${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F4FAFE" />
          <stop offset="1" stopColor="#E6D2B6" />
        </linearGradient>
        <radialGradient id={`g${uid}`} cx="50%" cy="60%" r="60%">
          <stop offset="0" stopColor="#FFE9A8" stopOpacity="0.9" />
          <stop offset="1" stopColor="#A9D6F0" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="100" cy="160" rx="92" ry="9" fill="#000" opacity="0.38" />
      <ellipse cx="100" cy="152" rx="90" ry="12" fill="#E9D6BA" stroke="#A9D6F0" strokeOpacity="0.45" strokeWidth="1" />
      <rect x="22" y="100" width="156" height="52" rx="6" fill={`url(#b${uid})`} />
      <path d="M22 100 h156 v10 c-8 8 -14 -2 -22 6 s-14 -2 -22 6 s-14 -2 -22 6 s-14 -2 -22 6 s-14 -2 -22 6 s-14 -2 -22 6 s-14 -2 -22 6 z" fill={`url(#c${uid})`} />
      <rect x="52" y="62" width="96" height="42" rx="6" fill={`url(#b${uid})`} />
      <path d="M52 62 h96 v10 c-8 8 -14 -2 -22 6 s-14 -2 -22 6 s-14 -2 -22 6 s-14 -2 -22 6 s-8 0 -8 -2 z" fill={`url(#c${uid})`} />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} transform={`translate(${34 + i * 33} 134)`}>
          <circle r="4.8" fill="#A9D6F0" />
          <circle r="1.9" cx="-1.5" cy="-1.5" fill="#DCEBFA" />
        </g>
      ))}
      {[0, 1, 2].map((i) => (
        <g key={`r${i}`} transform={`translate(${72 + i * 28} 60)`}>
          <circle r="4.2" fill="#EAF4FB" />
          <circle r="1.6" cx="-1.2" cy="-1.2" fill="#fff" opacity="0.7" />
        </g>
      ))}
      {[78, 100, 122].map((x, i) => (
        <g key={x}>
          <rect x={x - 3} y="38" width="6" height="24" rx="2" fill={i === 1 ? '#EAF4FB' : '#DFC7A9'} />
          <rect x={x - 3} y="44" width="6" height="2.8" fill="#A9D6F0" opacity="0.85" />
          <rect x={x - 0.6} y="34" width="1.2" height="5" fill="#070F26" />
          {lit && (
            <g style={{ transformBox: 'fill-box', transformOrigin: '50% 100%', animation: `flicker ${1.1 + i * 0.2}s ease-in-out infinite` }}>
              <ellipse cx={x} cy="22" rx="14" ry="16" fill={`url(#g${uid})`} />
              <path d={`M${x} 14 C ${x + 5} 22, ${x + 4} 32, ${x} 34 C ${x - 4} 32, ${x - 5} 22, ${x} 14 Z`} fill="#E8B84E" />
              <path d={`M${x} 22 C ${x + 2} 26, ${x + 2} 31, ${x} 33 C ${x - 2} 31, ${x - 2} 26, ${x} 22 Z`} fill="#FFF3CF" />
            </g>
          )}
        </g>
      ))}
    </svg>
  )
}
