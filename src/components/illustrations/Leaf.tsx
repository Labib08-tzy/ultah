import { useId } from 'react'

interface LeafProps {
  size?: number
  rotate?: number
  flip?: boolean
  className?: string
}

/** Single deep-green leaf with a midrib. */
export function Leaf({ size = 80, rotate = 0, flip = false, className }: LeafProps) {
  const uid = useId().replace(/:/g, '')
  return (
    <svg
      viewBox="0 0 60 100"
      width={size * 0.6}
      height={size}
      className={className}
      style={{ transform: `rotate(${rotate}deg) scaleX(${flip ? -1 : 1})` }}
      aria-hidden
      focusable="false"
    >
      <defs>
        <linearGradient id={`l${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4F7A52" />
          <stop offset="0.6" stopColor="#2E4D32" />
          <stop offset="1" stopColor="#1B2D1E" />
        </linearGradient>
      </defs>
      <path d="M30 98 C 2 70, 4 24, 30 2 C 56 24, 58 70, 30 98 Z" fill={`url(#l${uid})`} />
      <path d="M30 96 C 30 70, 30 34, 30 6" stroke="#A5C8E0" strokeOpacity="0.5" strokeWidth="1.2" fill="none" />
      <path d="M30 70 C 22 62, 16 54, 12 46 M30 54 C 38 46, 44 40, 48 32 M30 40 C 24 34, 20 28, 17 22" stroke="#A5C8E0" strokeOpacity="0.28" strokeWidth="0.9" fill="none" />
    </svg>
  )
}
