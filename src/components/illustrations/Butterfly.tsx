interface ButterflyProps {
  size?: number
  /** wing colours */
  color?: string
  accent?: string
  drift?: boolean
  delay?: number
  className?: string
  style?: React.CSSProperties
}

/** Small elegant butterfly in Rose Maroon / Metallic Gold; wings flap with CSS. */
export function Butterfly({ size = 44, color = '#8E4F73', accent = '#A9D6F0', drift = false, delay = 0, className, style }: ButterflyProps) {
  const d = `${-delay}s`
  return (
    <span className={`inline-block ${drift ? 'butterfly-drift' : ''} ${className ?? ''}`} style={{ width: size, height: size * 0.8, animationDelay: d, ...style }} aria-hidden>
      <svg viewBox="0 0 100 80" width="100%" height="100%" overflow="visible" focusable="false">
        <g className="wing wing-l" style={{ animationDelay: d }}>
          <path d="M48 38 C 30 4, 4 2, 6 26 C 8 44, 30 46, 48 40 Z" fill={color} />
          <path d="M48 42 C 30 50, 12 58, 20 72 C 30 80, 44 60, 48 44 Z" fill={color} fillOpacity="0.85" />
          <circle cx="24" cy="24" r="5.5" fill={accent} fillOpacity="0.8" />
          <circle cx="26" cy="64" r="3" fill={accent} fillOpacity="0.7" />
        </g>
        <g className="wing wing-r" style={{ animationDelay: d }}>
          <path d="M52 38 C 70 4, 96 2, 94 26 C 92 44, 70 46, 52 40 Z" fill={color} />
          <path d="M52 42 C 70 50, 88 58, 80 72 C 70 80, 56 60, 52 44 Z" fill={color} fillOpacity="0.85" />
          <circle cx="76" cy="24" r="5.5" fill={accent} fillOpacity="0.8" />
          <circle cx="74" cy="64" r="3" fill={accent} fillOpacity="0.7" />
        </g>
        <rect x="48.5" y="26" width="3" height="34" rx="1.5" fill="#070F26" />
        <path d="M49 27 C 46 16, 42 12, 38 10 M51 27 C 54 16, 58 12, 62 10" stroke="#070F26" strokeWidth="1.2" fill="none" strokeLinecap="round" />
      </svg>
    </span>
  )
}
