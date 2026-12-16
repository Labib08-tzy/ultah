import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { memories } from '../../config/memories'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import frameData from '../../../public/assets/gift/bouquet/frames.json'
import looseData from '../../../public/assets/gift/bouquet/loose.json'

const BASE = '/assets/gift/bouquet'
/** Photo files (in order) that were composited into the 22 bouquet frames and the 4 loose polaroids. */
const BOUQUET_FILES = ['190080', '190081', '190082', '190083', '190085', '190086', '190087', '190088', '190089', '190091']
const LOOSE_FILES = ['190083', '190087', '190081', '190080']

const memoryIndexOf = (file: string) => Math.max(0, memories.findIndex((m) => m.src.includes(file)))

interface PhotoBouquetProps {
  /** Opens the clear full-size photo (lightbox) for this memory id */
  onOpen: (memoryId: string) => void
}

/**
 * Photo bouquet built from the separate layers in public/assets/gift/bouquet:
 * paper -> bow (unties) -> main bouquet rises -> real photos pop into every frame
 * -> loose polaroids settle in. Every frame is tappable.
 */
export function PhotoBouquet({ onOpen }: PhotoBouquetProps) {
  const reduced = useReducedMotion()
  const W = frameData.w
  const H = frameData.h
  const pct = (v: number, t: number) => `${(v / t) * 100}%`
  const k = reduced ? 0.3 : 1

  // Front rows (lower on screen) get the higher z so taps hit the visible frame.
  const frames = useMemo(() => [...frameData.frames].sort((a, b) => a.cy - b.cy), [])

  const tapProps = (file: string, label: string) => ({
    type: 'button' as const,
    'aria-label': label,
    onClick: () => onOpen(memories[memoryIndexOf(file)].id),
  })

  return (
    <div className="relative mx-auto w-full" style={{ maxWidth: 360 }}>
      <div className="relative w-full" style={{ aspectRatio: `${W} / ${H}` }}>
        {/* soft light behind */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute -inset-[12%] -z-0"
          style={{ background: 'radial-gradient(closest-side, rgba(169,214,240,0.32), rgba(169,214,240,0) 72%)' }}
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2 * k, ease: 'easeOut' }}
        />

        {/* 04 wrapping paper unfurls behind, then melts into the finished bouquet */}
        <motion.img
          src={`${BASE}/paper.webp`}
          alt=""
          aria-hidden
          draggable={false}
          className="pointer-events-none absolute left-1/2 top-[2%] w-[80%] -translate-x-1/2 select-none"
          style={{ filter: 'drop-shadow(0 18px 24px rgba(0,0,0,0.35))' }}
          initial={{ opacity: 0, scale: 0.5, y: 60, rotate: -6 }}
          animate={{ opacity: [0, 0.9, 0.9, 0], scale: [0.5, 0.95, 1.05, 1.12], y: [60, 0, -6, -10], rotate: [-6, 0, 0, 0] }}
          transition={{ duration: 3.4 * k, times: [0, 0.35, 0.7, 1], ease: 'easeOut' }}
        />

        {/* sway wrapper for the whole bouquet */}
        <motion.div
          className="absolute inset-0"
          style={{ transformOrigin: '50% 92%' }}
          animate={reduced ? undefined : { rotate: [0, 0.9, 0, -0.9, 0] }}
          transition={reduced ? undefined : { duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 4.2 }}
        >
          <motion.div
            className="absolute inset-0"
            initial={{ opacity: 0, y: 150, scale: 0.7 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: 'spring', stiffness: 60, damping: 15, mass: 1.1, delay: 0.55 * k }}
          >
            {/* 01 main bouquet with blank frames */}
            <img
              src={`${BASE}/main.webp`}
              alt="A black wrapped bouquet with polaroid photo frames"
              width={W}
              height={H}
              draggable={false}
              className="absolute inset-0 h-full w-full select-none"
              style={{ filter: 'drop-shadow(0 26px 30px rgba(0,0,0,0.45))' }}
            />

            {/* real photos pop into every frame */}
            {frames.map((f, i) => {
              const file = BOUQUET_FILES[f.photo % BOUQUET_FILES.length]
              return (
                <motion.button
                  key={f.id}
                  {...tapProps(file, `Open photo ${i + 1}`)}
                  className="absolute block cursor-pointer p-0"
                  style={{
                    left: pct(f.x, W),
                    top: pct(f.y, H),
                    width: pct(f.w, W),
                    height: pct(f.h, H),
                    zIndex: 2 + i,
                    transformOrigin: '50% 100%',
                    WebkitTapHighlightColor: 'transparent',
                  }}
                  initial={{ opacity: 0, scale: 0.4, y: 18 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ type: 'spring', stiffness: 190, damping: 17, delay: (1.7 + i * 0.075) * k }}
                  whileTap={{ scale: 1.14, transition: { duration: 0.15 } }}
                >
                  <img
                    src={`${BASE}/frames/f${String(f.id).padStart(2, '0')}.webp`}
                    alt=""
                    draggable={false}
                    className="block h-full w-full select-none"
                  />
                </motion.button>
              )
            })}
          </motion.div>
        </motion.div>

        {/* 02 satin bow: ties, then lifts away as the bouquet blooms */}
        <motion.img
          src={`${BASE}/bow.webp`}
          alt=""
          aria-hidden
          draggable={false}
          className="pointer-events-none absolute left-1/2 top-[46%] z-[60] w-[56%] -translate-x-1/2 select-none"
          style={{ filter: 'drop-shadow(0 12px 18px rgba(0,0,0,0.45))' }}
          initial={{ opacity: 0, y: -70, scale: 0.6, rotate: -12 }}
          animate={{ opacity: [0, 1, 1, 0], y: [-70, 0, 0, -50], scale: [0.6, 1, 1, 1.25], rotate: [-12, 0, 0, 10] }}
          transition={{ duration: 2.6 * k, times: [0, 0.3, 0.7, 1], ease: 'easeInOut' }}
        />
      </div>

      {/* 03 loose polaroids resting in front, filled with real photos */}
      <motion.div
        className="relative mx-auto mt-2 w-[82%]"
        style={{ aspectRatio: `${looseData.w} / ${looseData.h}` }}
        initial={{ opacity: 0, y: 30, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.1, delay: (3.1) * k, ease: [0.22, 1, 0.36, 1] }}
      >
        <img src={`${BASE}/loose-polaroids.webp`} alt="" aria-hidden draggable={false} className="absolute inset-0 h-full w-full select-none" style={{ filter: 'drop-shadow(0 12px 14px rgba(0,0,0,0.4))' }} />
        {looseData.frames.map((f) => (
          <motion.button
            key={f.id}
            {...tapProps(LOOSE_FILES[f.id], `Open keepsake photo ${f.id + 1}`)}
            className="absolute block cursor-pointer p-0"
            style={{ left: pct(f.x, looseData.w), top: pct(f.y, looseData.h), width: pct(f.w, looseData.w), height: pct(f.h, looseData.h), zIndex: 2 + f.id, WebkitTapHighlightColor: 'transparent' }}
            whileTap={{ scale: 1.08 }}
          >
            <img src={`${BASE}/frames/l${f.id}.webp`} alt="" draggable={false} className="block h-full w-full select-none" />
          </motion.button>
        ))}
      </motion.div>
    </div>
  )
}
