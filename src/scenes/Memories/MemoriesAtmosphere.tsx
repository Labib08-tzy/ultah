import { motion, useTransform, type MotionValue } from 'framer-motion'
import { Butterfly } from '../../components/illustrations/Butterfly'
import { Snowflake } from '../../components/scrapbook/IceDecor'
import { useDeviceTier } from '../../hooks/useDeviceTier'
import { useReducedMotion } from '../../hooks/useReducedMotion'

export interface SparkleBurst {
  id: number
  x: number
  y: number
}

interface StarSpec {
  id: string
  top: string
  left?: string
  right?: string
  size: number
  color: string
  delay: string
  duration: string
  lowTier?: boolean
}

const TWINKLE_STARS: StarSpec[] = [
  { id: 's1', top: '7%', left: '8%', size: 15, color: '#8FC4E3', delay: '0s', duration: '3.1s', lowTier: true },
  { id: 's2', top: '11%', right: '9%', size: 12, color: '#456B91', delay: '0.8s', duration: '3.6s', lowTier: true },
  { id: 's3', top: '21%', left: '5%', size: 10, color: '#8FC4E3', delay: '1.4s', duration: '2.8s' },
  { id: 's4', top: '28%', right: '6%', size: 16, color: '#8FC4E3', delay: '0.4s', duration: '4.1s', lowTier: true },
  { id: 's5', top: '42%', left: '7%', size: 13, color: '#456B91', delay: '1.9s', duration: '3.4s' },
  { id: 's6', top: '53%', right: '7%', size: 11, color: '#8FC4E3', delay: '2.3s', duration: '2.9s', lowTier: true },
  { id: 's7', top: '65%', left: '6%', size: 15, color: '#8FC4E3', delay: '0.7s', duration: '3.8s' },
  { id: 's8', top: '74%', right: '8%', size: 12, color: '#456B91', delay: '1.2s', duration: '3.3s', lowTier: true },
  { id: 's9', top: '83%', left: '10%', size: 10, color: '#8FC4E3', delay: '2.1s', duration: '2.7s' },
  { id: 's10', top: '16%', left: '22%', size: 8, color: '#8FC4E3', delay: '1.6s', duration: '3.5s' },
  { id: 's11', top: '47%', right: '18%', size: 9, color: '#8FC4E3', delay: '0.3s', duration: '3.9s' },
  { id: 's12', top: '87%', right: '14%', size: 13, color: '#8FC4E3', delay: '1.1s', duration: '3.2s', lowTier: true },
]

function FourPointStar({ size, color }: { size: number; color: string }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill={color} aria-hidden focusable="false">
      <path d="M12 1.5c.5 5.4 3.1 8 8.5 8.5-5.4.5-8 3.1-8.5 8.5-.5-5.4-3.1-8-8.5-8.5 5.4-.5 8-3.1 8.5-8.5Z" />
    </svg>
  )
}

function MiniHeart({ size = 14, color = '#456B91' }: { size?: number; color?: string }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill={color} aria-hidden focusable="false">
      <path d="M12 20.5s-7-4.3-9-8.6C1.6 8.7 3.5 5.5 6.6 5.5c1.9 0 3.7 1 5.4 3.2 1.7-2.2 3.5-3.2 5.4-3.2 3.1 0 5 3.2 3.6 6.4-2 4.3-9 8.6-9 8.6Z" />
    </svg>
  )
}

function RosePetal({ size = 16, color = '#456B91' }: { size?: number; color?: string }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill={color} aria-hidden focusable="false">
      <path d="M12 3C7.5 6 5 10.5 6 15.2c.8 3.5 3.4 5.3 6 5.3s5.2-1.8 6-5.3C19 10.5 16.5 6 12 3Z" fillOpacity="0.45" />
      <path d="M12 5.5c-1.8 3-2.5 6.8-1.4 11.2" stroke="#8FC4E3" strokeOpacity="0.45" strokeWidth="1" fill="none" strokeLinecap="round" />
    </svg>
  )
}

interface MemoriesAtmosphereProps {
  scrollY: MotionValue<number>
}

/**
 * Rich, lightweight editorial atmosphere for the Memories scene:
 * - Icy blue bokeh halos & subtle archival dot-grid texture
 * - Delicate gold constellation curves
 * - Twinkling stars & scroll-parallax floating ornaments
 */
export function MemoriesAtmosphere({ scrollY }: MemoriesAtmosphereProps) {
  const tier = useDeviceTier()
  const reduced = useReducedMotion()
  const isLow = tier === 'low' || reduced

  const driftA = useTransform(scrollY, [0, 700], [0, -85])
  const driftB = useTransform(scrollY, [0, 700], [0, 110])
  const driftC = useTransform(scrollY, [0, 700], [0, -55])

  const stars = isLow ? TWINKLE_STARS.filter((s) => s.lowTier) : TWINKLE_STARS

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-[2] overflow-hidden">
      {/* Subtle archival dot matrix over Snow White (preserves base palette) */}
      <div
        className="absolute inset-0 opacity-[0.22]"
        style={{
          backgroundImage: 'radial-gradient(rgba(69,107,145,0.18) 1px, transparent 1px)',
          backgroundSize: '26px 26px',
        }}
      />

      {/* Ambient warm light halos (GPU transform/opacity only) */}
      <div
        className="mem-orb absolute -right-20 top-[14%] h-64 w-64 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(143,196,227,0.16) 0%, rgba(143,196,227,0) 70%)',
        }}
      />
      <div
        className="mem-orb absolute -left-24 top-[46%] h-72 w-72 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(69,107,145,0.08) 0%, rgba(69,107,145,0) 70%)',
          animationDelay: '-4.2s',
        }}
      />
      {!isLow && (
        <div
          className="mem-orb absolute -right-16 bottom-[12%] h-60 w-60 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(248,252,255,0.75) 0%, rgba(248,252,255,0) 70%)',
            animationDelay: '-2.5s',
          }}
        />
      )}

      {/* Subtle editorial gold thread & starlight arcs */}
      <svg
        viewBox="0 0 400 800"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full opacity-[0.24]"
        fill="none"
      >
        <path
          d="M-20 120 C 90 190, 310 150, 420 240"
          stroke="#8FC4E3"
          strokeWidth="1"
          strokeDasharray="4 7"
        />
        <path
          d="M420 430 C 290 500, 100 460, -20 560"
          stroke="#456B91"
          strokeOpacity="0.55"
          strokeWidth="1"
          strokeDasharray="3 8"
        />
        <path
          d="M-20 690 C 120 740, 290 670, 420 735"
          stroke="#8FC4E3"
          strokeWidth="1"
          strokeDasharray="4 7"
        />
      </svg>

      {/* Twinkling stars */}
      {stars.map((s) => (
        <span
          key={s.id}
          className="mem-twinkle absolute"
          style={{
            top: s.top,
            left: s.left,
            right: s.right,
            animationDelay: s.delay,
            animationDuration: s.duration,
          }}
        >
          <FourPointStar size={s.size} color={s.color} />
        </span>
      ))}

      {/* Scroll-parallax + floating decorative elements */}
      <motion.div style={{ y: driftA }} className="absolute right-4 top-[34%]">
        <div className="mem-float">
          <Snowflake size={30} color="#8FC4E3" opacity={0.55} rotate={20} />
        </div>
      </motion.div>

      <motion.div style={{ y: driftB }} className="absolute left-3.5 top-[58%]">
        <div className="mem-float" style={{ animationDelay: '-2.4s' }}>
          <Snowflake size={24} color="#456B91" opacity={0.36} rotate={-14} />
        </div>
      </motion.div>

      <motion.div style={{ y: driftC }} className="absolute left-5 top-[26%]">
        <div className="mem-float" style={{ animationDelay: '-1.5s' }}>
          <Snowflake size={16} color="#8FC4E3" opacity={0.7} rotate={30} />
        </div>
      </motion.div>

      {!isLow && (
        <>
          <motion.div style={{ y: driftA }} className="absolute right-6 top-[70%]">
            <div className="mem-float" style={{ animationDelay: '-3.8s' }}>
              <Snowflake size={14} color="#456B91" opacity={0.4} rotate={-30} />
            </div>
          </motion.div>
          <Butterfly
            size={30}
            drift
            delay={2}
            color="#456B91"
            accent="#8FC4E3"
            className="absolute left-[4%] top-[15%] opacity-75"
          />
          <Butterfly
            size={24}
            drift
            delay={6.5}
            color="#8FC4E3"
            accent="#456B91"
            className="absolute right-[5%] top-[63%] opacity-70"
          />
        </>
      )}
    </div>
  )
}

const SPARK_VECTORS = [
  { tx: '-26px', ty: '-24px', rot: '-35deg', kind: 'star' as const, color: '#8FC4E3' },
  { tx: '24px', ty: '-26px', rot: '40deg', kind: 'heart' as const, color: '#456B91' },
  { tx: '-30px', ty: '8px', rot: '-60deg', kind: 'star' as const, color: '#8FC4E3' },
  { tx: '30px', ty: '10px', rot: '55deg', kind: 'star' as const, color: '#456B91' },
  { tx: '-10px', ty: '26px', rot: '-25deg', kind: 'heart' as const, color: '#8FC4E3' },
  { tx: '12px', ty: '-34px', rot: '20deg', kind: 'star' as const, color: '#8FC4E3' },
]

/** Renders ephemeral gold/maroon tap bursts at pointer coordinates. */
export function TapSparkleLayer({ bursts }: { bursts: SparkleBurst[] }) {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[20] overflow-hidden">
      {bursts.map((b) => (
        <div key={b.id} className="absolute" style={{ left: b.x, top: b.y }}>
          <span
            className="absolute block h-9 w-9 rounded-full border border-gold/65"
            style={{ animation: 'tap-ring 0.65s ease-out forwards' }}
          />
          {SPARK_VECTORS.map((v, i) => (
            <span
              key={i}
              className="absolute block"
              style={{
                ['--tx' as string]: v.tx,
                ['--ty' as string]: v.ty,
                ['--rot' as string]: v.rot,
                animation: `tap-spark 0.78s cubic-bezier(0.22, 1, 0.36, 1) ${i * 0.03}s forwards`,
              }}
            >
              {v.kind === 'heart' ? (
                <MiniHeart size={10} color={v.color} />
              ) : (
                <FourPointStar size={11} color={v.color} />
              )}
            </span>
          ))}
        </div>
      ))}
    </div>
  )
}
