const COLORS = {
  ice: 'rgba(143,196,227,0.55)',       /* ice blue washi */
  lavender: 'rgba(190,180,230,0.55)',   /* soft lavender washi */
  silver: 'rgba(160,180,200,0.55)',      /* silver washi */
} as const

/** Semi-transparent editorial washi tape with torn ends. */
export function Tape({ tone = 'ice', rotate = -4, className }: { tone?: keyof typeof COLORS; rotate?: number; className?: string }) {
  return (
    <span
      aria-hidden
      className={className}
      style={{
        display: 'block',
        width: 76,
        height: 22,
        background: `repeating-linear-gradient(90deg, ${COLORS[tone]} 0 6px, rgba(248,252,255,0.45) 6px 8px)`,
        boxShadow: '0 2px 4px rgba(47,76,110,0.18)',
        clipPath: 'polygon(0 8%, 4% 0, 8% 10%, 12% 0, 92% 0, 96% 10%, 100% 0, 100% 92%, 96% 100%, 92% 90%, 88% 100%, 12% 100%, 8% 90%, 4% 100%, 0 92%)',
        transform: `rotate(${rotate}deg)`,
      }}
    />
  )
}
