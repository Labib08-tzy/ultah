import { useMemo } from 'react'
import { useDeviceTier } from '../../hooks/useDeviceTier'

interface PetalRainProps {
  active: boolean
  count?: number
  colors?: string[]
}

/** Gently falling petals in Maroon, Rose Maroon, Warm Cream & subtle Gold. */
export function PetalRain({ active, count = 12, colors = ['#8E4F73', '#14295A', '#EAF4FB', '#A9D6F0'] }: PetalRainProps) {
  const tier = useDeviceTier()
  const petals = useMemo(() => {
    const n = tier === 'low' ? Math.round(count / 2) : count
    return Array.from({ length: n }, (_, i) => ({
      id: i,
      left: (i * 97) % 100,
      size: 9 + ((i * 7) % 10),
      duration: 10 + ((i * 5) % 8),
      delay: -((i * 3) % 12),
      sway: ((i % 2 ? 1 : -1) * (22 + ((i * 11) % 36))),
      color: colors[i % colors.length],
    }))
  }, [count, colors, tier])

  if (!active) return null

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-[3] overflow-hidden">
      {petals.map((p) => (
        <span
          key={p.id}
          className="petal absolute top-0 block"
          style={
            {
              left: `${p.left}%`,
              width: p.size,
              height: p.size * 0.7,
              background: p.color,
              borderRadius: '70% 0 70% 0',
              animation: `petal-fall ${p.duration}s linear ${p.delay}s infinite`,
              '--sway': `${p.sway}px`,
              opacity: 0,
              willChange: 'transform',
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  )
}
