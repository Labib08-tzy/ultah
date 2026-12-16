interface SnowflakeProps {
  size?: number
  color?: string
  opacity?: number
  rotate?: number
  className?: string
  style?: React.CSSProperties
}

/** Delicate four/eight-point editorial starlight ornament in gold or maroon. */
export function Snowflake({ size = 40, color = '#A9D6F0', opacity = 0.85, rotate = 0, className, style }: SnowflakeProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={className}
      style={{ opacity, transform: `rotate(${rotate}deg)`, ...style }}
      fill="none"
      stroke={color}
      strokeWidth="2.4"
      strokeLinecap="round"
      aria-hidden
      focusable="false"
    >
      <path d="M50 8 L50 92 M8 50 L92 50" />
      <path d="M22 22 L78 78 M78 22 L22 78" strokeOpacity="0.55" strokeWidth="1.8" />
      <circle cx="50" cy="50" r="5" fill={color} stroke="none" />
      <circle cx="50" cy="50" r="14" strokeOpacity="0.45" strokeWidth="1.5" />
    </svg>
  )
}

/** Thin editorial divider: hairline - gold ornament - hairline. */
export function IceDivider({ className, color = '#A9D6F0' }: { className?: string; color?: string }) {
  return (
    <div aria-hidden className={`flex items-center justify-center gap-3 ${className ?? ''}`}>
      <span className="h-px w-16 bg-gradient-to-r from-transparent to-current opacity-70" style={{ color }} />
      <Snowflake size={18} color={color} opacity={0.9} />
      <span className="h-px w-16 bg-gradient-to-l from-transparent to-current opacity-70" style={{ color }} />
    </div>
  )
}
