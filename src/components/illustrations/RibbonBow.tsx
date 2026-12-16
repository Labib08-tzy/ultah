import { useId } from 'react'

/** Deep Maroon satin bow with subtle gold sheen (used on the birthday card and letter). */
export function RibbonBow({ width = 150, className }: { width?: number; className?: string }) {
  const uid = useId().replace(/:/g, '')
  return (
    <svg viewBox="0 0 150 96" width={width} height={width * 0.64} className={className} aria-hidden focusable="false" overflow="visible">
      <defs>
        <linearGradient id={`a${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8F2E40" />
          <stop offset="0.52" stopColor="#14295A" />
          <stop offset="1" stopColor="#0B1A3A" />
        </linearGradient>
        <linearGradient id={`b${uid}`} x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8E4F73" />
          <stop offset="0.58" stopColor="#14295A" />
          <stop offset="1" stopColor="#2A070E" />
        </linearGradient>
      </defs>
      <path d="M72 58 C 54 90, 40 96, 30 92 L 50 62 Z" fill={`url(#b${uid})`} />
      <path d="M78 58 C 96 90, 110 96, 120 92 L 100 62 Z" fill={`url(#a${uid})`} />
      <path d="M75 48 C 52 4, 4 -4, 4 28 C 4 52, 44 60, 75 48 Z" fill={`url(#a${uid})`} />
      <path d="M75 48 C 98 4, 146 -4, 146 28 C 146 52, 106 60, 75 48 Z" fill={`url(#b${uid})`} />
      <path d="M70 44 C 46 20, 22 22, 14 30" stroke="#180408" strokeOpacity="0.28" strokeWidth="1.4" fill="none" />
      <path d="M80 44 C 104 20, 128 22, 136 30" stroke="#180408" strokeOpacity="0.28" strokeWidth="1.4" fill="none" />
      <path d="M58 20 C 46 18, 30 22, 20 28" stroke="#A9D6F0" strokeOpacity="0.45" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <path d="M92 20 C 104 18, 120 22, 130 28" stroke="#EAF4FB" strokeOpacity="0.28" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <ellipse cx="75" cy="50" rx="13" ry="12" fill="#8E4F73" stroke="#A9D6F0" strokeOpacity="0.35" strokeWidth="0.9" />
      <ellipse cx="72" cy="47" rx="5.5" ry="4.5" fill="#EAF4FB" opacity="0.22" />
    </svg>
  )
}
