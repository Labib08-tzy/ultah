import { useEffect, useState } from 'react'

interface Heart {
  id: number
  dx: number
  size: number
  delay: number
  color: string
}

interface FloatingHeartsProps {
  /** Change this number to emit a burst */
  burstKey: number
  count?: number
  className?: string
}

const COLORS = ['#E58CA8', '#C46B8A', '#F2C9D6', '#D2354C']

/** Burst of small hearts rising from the parent's centre (CSS transforms only). */
export function FloatingHearts({ burstKey, count = 7, className }: FloatingHeartsProps) {
  const [hearts, setHearts] = useState<Heart[]>([])
  useEffect(() => {
    if (!burstKey) return
    const base = burstKey * 100
    setHearts(
      Array.from({ length: count }, (_, i) => ({
        id: base + i,
        dx: (Math.random() - 0.5) * 120,
        size: 14 + Math.random() * 14,
        delay: i * 0.09,
        color: COLORS[i % COLORS.length],
      })),
    )
    const t = window.setTimeout(() => setHearts([]), 2600)
    return () => window.clearTimeout(t)
  }, [burstKey, count])

  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 ${className ?? ''}`}>
      {hearts.map((h) => (
        <svg
          key={h.id}
          viewBox="0 0 24 24"
          width={h.size}
          height={h.size}
          className="absolute left-1/2 top-1/2 opacity-0"
          style={{ ['--dx' as string]: `${h.dx}px`, animation: `heart-rise 1.9s ease-out ${h.delay}s forwards`, willChange: 'transform' }}
        >
          <path fill={h.color} d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 5 6.3 5c2 0 3.9 1.1 5.7 3.4C13.8 6.1 15.700 5 17.700 5 21 5 23.100 8.400 21.600 11.800 19.500 16.400 12 21 12 21z" />
        </svg>
      ))}
    </div>
  )
}
