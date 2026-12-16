import { useEffect } from 'react'
import { motion, useAnimationControls } from 'framer-motion'
import { Rose, type RoseTone } from '../../components/illustrations/Rose'
import { Leaf } from '../../components/illustrations/Leaf'

interface Bloom {
  x: number
  y: number
  size: number
  tone: RoseTone
  rot: number
}

/** x/y are the centre of each rose inside a 320 x 360 box */
const BLOOMS: Bloom[] = [
  { x: 160, y: 68, size: 104, tone: 'red', rot: 8 },
  { x: 92, y: 98, size: 90, tone: 'cream', rot: -14 },
  { x: 230, y: 100, size: 92, tone: 'wine', rot: 20 },
  { x: 50, y: 152, size: 78, tone: 'wine', rot: -30 },
  { x: 272, y: 156, size: 80, tone: 'pink', rot: 26 },
  { x: 160, y: 140, size: 98, tone: 'cream', rot: -6 },
  { x: 100, y: 176, size: 86, tone: 'red', rot: 12 },
  { x: 222, y: 180, size: 88, tone: 'red', rot: -18 },
]

const LEAVES = [
  { x: 6, y: 78, size: 120, rot: -64 },
  { x: 258, y: 70, size: 120, rot: 62, flip: true },
  { x: 62, y: 14, size: 110, rot: -24 },
  { x: 208, y: 10, size: 110, rot: 26, flip: true },
  { x: 24, y: 168, size: 96, rot: -84 },
  { x: 252, y: 166, size: 96, rot: 84, flip: true },
]

/** Hand-built bouquet: leaves, Maroon/Rose/Cream roses, cream wrapping paper and gold-trimmed maroon bow. */
export function Bouquet({ swayKey = 0, onTap }: { swayKey?: number; onTap?: () => void }) {
  const controls = useAnimationControls()

  useEffect(() => {
    if (!swayKey) return
    void controls.start({
      rotate: [0, -2.8, 2.4, -1.2, 0],
      scale: [1, 1.03, 1],
      transition: { duration: 0.72, ease: 'easeInOut' },
    })
  }, [swayKey, controls])

  return (
    <motion.button
      type="button"
      onClick={onTap}
      aria-label="Tap the rose bouquet"
      animate={controls}
      whileTap={{ scale: 0.97 }}
      className="relative mx-auto block cursor-pointer text-left focus-visible:outline-gold"
      style={{ width: 320, height: 372, transformOrigin: '50% 85%' }}
    >
      {LEAVES.map((l, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{ left: l.x, top: l.y, transformOrigin: '50% 100%' }}
          initial={{ opacity: 0, scale: 0.4 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
        >
          <Leaf size={l.size} rotate={l.rot} flip={l.flip} />
        </motion.div>
      ))}

      <motion.svg
        viewBox="0 0 320 200"
        width={320}
        height={200}
        className="absolute left-0 z-[2]"
        style={{ top: 172 }}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
        aria-hidden
        focusable="false"
      >
        <defs>
          <linearGradient id="paperBack" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#8E4F73" />
            <stop offset="1" stopColor="#9C384B" />
          </linearGradient>
          <linearGradient id="paperFront" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#F4FAFE" />
            <stop offset="0.6" stopColor="#EAF4FB" />
            <stop offset="1" stopColor="#D7BF9E" />
          </linearGradient>
          <linearGradient id="paperSide" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#EAF4FB" />
            <stop offset="1" stopColor="#A9D6F0" stopOpacity="0.65" />
          </linearGradient>
          <linearGradient id="ribbon" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8E4F73" />
            <stop offset="0.5" stopColor="#14295A" />
            <stop offset="1" stopColor="#0B1A3A" />
          </linearGradient>
        </defs>
        <path d="M18 8 C 70 -4, 120 12, 160 6 C 200 12, 250 -4, 302 8 L 196 190 L 124 190 Z" fill="url(#paperBack)" />
        <path d="M302 8 C 262 30, 214 36, 160 34 L 196 190 Z" fill="url(#paperSide)" />
        <path d="M18 8 C 58 30, 106 36, 160 34 L 124 190 Z" fill="url(#paperFront)" />
        <path d="M160 34 C 150 70, 136 130, 124 190 L 196 190 C 184 130, 170 70, 160 34 Z" fill="url(#paperFront)" opacity="0.92" />
        <path d="M160 36 C 152 80, 140 134, 126 188" stroke="#A9D6F0" strokeOpacity="0.4" strokeWidth="1.4" fill="none" />
        <path d="M160 36 C 168 80, 180 134, 194 188" stroke="#A9D6F0" strokeOpacity="0.35" strokeWidth="1.2" fill="none" />
        <path d="M40 14 C 86 28, 116 34, 156 36" stroke="#fff" strokeOpacity="0.6" strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M82 70 C 124 82, 196 82, 238 70 L 232 94 C 192 104, 128 104, 88 94 Z" fill="url(#ribbon)" />
        <path d="M86 74 C 126 84, 194 84, 234 74" stroke="#A9D6F0" strokeOpacity="0.55" strokeWidth="1.4" fill="none" />
        <path d="M160 86 C 128 52, 96 62, 102 86 C 106 104, 140 100, 160 90 Z" fill="url(#ribbon)" />
        <path d="M160 86 C 192 52, 224 62, 218 86 C 214 104, 180 100, 160 90 Z" fill="url(#ribbon)" />
        <path d="M156 94 C 146 118, 134 130, 124 126 L 140 98 Z" fill="#14295A" />
        <path d="M164 94 C 174 118, 186 130, 196 126 L 180 98 Z" fill="#14295A" />
        <path d="M150 74 C 134 66, 116 68, 108 78" stroke="#A9D6F0" strokeOpacity="0.48" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        <ellipse cx="160" cy="90" rx="11" ry="10" fill="#8E4F73" stroke="#A9D6F0" strokeOpacity="0.5" strokeWidth="0.9" />
        <ellipse cx="157" cy="87" rx="5" ry="4" fill="#EAF4FB" opacity="0.28" />
      </motion.svg>

      {BLOOMS.map((b, i) => (
        <motion.div
          key={i}
          className="absolute z-[3]"
          style={{ left: b.x - b.size / 2, top: b.y - b.size / 2, transformOrigin: '50% 80%' }}
          initial={{ opacity: 0, scale: 0.2, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 90, damping: 14, delay: 0.8 + i * 0.16 }}
        >
          <Rose size={b.size} tone={b.tone} rotate={b.rot} />
        </motion.div>
      ))}
    </motion.button>
  )
}
