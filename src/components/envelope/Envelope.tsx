import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { WaxSeal } from '../illustrations/WaxSeal'

interface EnvelopeProps {
  /** false = sealed, true = flap open and the card slides out */
  open: boolean
  onPress: () => void
  sealTone?: 'burgundy' | 'gold'
  /** What is printed on the card peeking out of the envelope */
  card?: ReactNode
  ariaLabel?: string
  /** seconds the flap waits before opening (lets the seal break first) */
  flapDelay?: number
}

const SHARDS = Array.from({ length: 9 }, (_, i) => {
  const a = (i / 9) * Math.PI * 2 + 0.4
  return { x: Math.cos(a) * (46 + (i % 3) * 14), y: Math.sin(a) * (46 + (i % 2) * 18) - 10, s: 5 + (i % 3) * 3, r: i * 40 }
})

/**
 * Primary Maroon envelope with fine metallic gold lining, 3D flap, breaking wax seal,
 * and Warm Cream card sliding out.
 */
export function Envelope({ open, onPress, sealTone = 'gold', card, ariaLabel = 'Open the envelope', flapDelay = 0.55 }: EnvelopeProps) {
  const gold = sealTone === 'gold'
  return (
    <div className="relative" style={{ width: 'min(86vw, 344px)', aspectRatio: '3 / 2', perspective: 1000 }}>
      {/* back of the envelope (inside) */}
      <div
        className="absolute inset-0 rounded-lg"
        style={{
          background: 'linear-gradient(160deg, #4B0D1A, #2D0810)',
          boxShadow: '0 28px 56px -16px rgba(5,10,26,0.85), 0 0 0 1px rgba(169,214,240,0.22)',
        }}
      />

      {/* the Warm Cream card */}
      <motion.div
        className="absolute left-[7%] right-[7%] overflow-hidden rounded-[5px]"
        style={{
          top: '8%',
          height: '84%',
          background: 'linear-gradient(180deg, #F2F9FD 0%, #EAF4FB 100%)',
          boxShadow: '0 4px 14px rgba(5,10,26,0.32), inset 0 0 0 1px rgba(169,214,240,0.45)',
        }}
        animate={open ? { y: '-62%', scale: 1.02 } : { y: 0, scale: 1 }}
        transition={{ delay: flapDelay + 0.7, duration: 1.2, ease: [0.45, 0, 0.2, 1] }}
      >
        <div aria-hidden className="pointer-events-none absolute inset-[6px] rounded-[3px] border border-[#A9D6F0]/35" />
        <div className="relative flex h-full flex-col items-center justify-start pt-[13%] text-center">{card}</div>
      </motion.div>

      {/* pocket (front) */}
      <div
        className="absolute inset-0 rounded-lg"
        style={{
          background: 'linear-gradient(160deg, #6E1C2D, #14295A 55%, #3D0C17 100%)',
          clipPath: 'polygon(0 100%, 0 26%, 50% 64%, 100% 26%, 100% 100%)',
          boxShadow: 'inset 0 2px 0 rgba(169,214,240,0.25)',
        }}
      />
      <div
        className="absolute inset-0 rounded-lg"
        style={{ background: 'linear-gradient(200deg, rgba(234,244,251,0.08), rgba(0,0,0,0.16))', clipPath: 'polygon(0 100%, 0 26%, 50% 64%, 0 100%)' }}
      />

      {/* flap */}
      <motion.div
        className="absolute inset-x-0 top-0"
        style={{
          height: '66%',
          transformOrigin: '50% 0%',
          background: 'linear-gradient(180deg, #8E4F73 0%, #14295A 100%)',
          clipPath: 'polygon(0 0, 100% 0, 100% 36%, 50% 100%, 0 36%)',
          backfaceVisibility: 'hidden',
          zIndex: open ? 0 : 3,
          boxShadow: 'inset 0 1px 0 rgba(169,214,240,0.28)',
        }}
        animate={open ? { rotateX: -180 } : { rotateX: 0 }}
        transition={{ delay: flapDelay, duration: 0.9, ease: 'easeInOut' }}
      />

      {/* seal (at the tip of the flap) */}
      <motion.button
        type="button"
        aria-label={ariaLabel}
        onClick={onPress}
        disabled={open}
        className="absolute left-1/2 z-10 grid -translate-x-1/2 -translate-y-1/2 place-items-center"
        style={{ top: '64%', width: 96, height: 96 }}
      >
        {!open && (
          <span
            aria-hidden
            className="absolute inset-3 rounded-full"
            style={{
              boxShadow: gold ? '0 0 24px 4px rgba(169,214,240,0.34)' : '0 0 24px 4px rgba(142,79,115,0.45)',
              animation: 'pulse-glow 2.6s ease-in-out infinite',
            }}
          />
        )}
        <motion.span
          className="relative block"
          animate={open ? { scale: 1.35, opacity: 0, rotate: 14 } : { scale: [1, 1.05, 1] }}
          transition={open ? { duration: 0.45 } : { duration: 2.6, repeat: Infinity }}
        >
          <WaxSeal size={84} tone={sealTone} />
        </motion.span>
        {open &&
          SHARDS.map((sh, i) => (
            <motion.span
              key={i}
              aria-hidden
              className="absolute left-1/2 top-1/2 rounded-sm"
              style={{ width: sh.s, height: sh.s, background: gold ? '#A9D6F0' : '#8E4F73', marginLeft: -sh.s / 2, marginTop: -sh.s / 2 }}
              initial={{ x: 0, y: 0, opacity: 1, rotate: 0 }}
              animate={{ x: sh.x, y: sh.y + 40, opacity: 0, rotate: sh.r }}
              transition={{ duration: 0.9, ease: 'easeOut' }}
            />
          ))}
      </motion.button>
    </div>
  )
}
