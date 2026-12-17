import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { motion } from 'framer-motion'
import { SceneShell } from '../../components/layout/SceneShell'
import { Backdrop } from '../../components/layout/Backdrop'
import { Particles } from '../../components/animations/Particles'
import { MusicPlayer } from '../../components/audio/MusicPlayer'
import { Frames } from '../../components/characters/Frames'
import { PhotoBouquet } from './PhotoBouquet'
import { PhotoLightbox } from '../../components/scrapbook/PhotoLightbox'
import { memories } from '../../config/memories'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { birthday } from '../../config/birthday'
import { birthdaySong } from '../../config/playlist'
import { vibrate } from '../../utils/utils'

/** Kado -> buket foto + lagu ulang tahun. */
export function GiftScene() {
  const reduced = useReducedMotion()
  const [opening, setOpening] = useState(false)
  const [stage, setStage] = useState<'box' | 'bouquet'>('box')
  const [celebrate, setCelebrate] = useState(false)
  const [frame, setFrame] = useState(0)
  const [openId, setOpenId] = useState<string | null>(null)
  const timers = useRef<number[]>([])
  useEffect(() => () => timers.current.forEach(window.clearTimeout), [])

  const open = () => {
    if (opening) return
    setOpening(true)
    vibrate(18)
    const step = reduced ? 120 : 380
    for (let i = 1; i <= 5; i++) timers.current.push(window.setTimeout(() => setFrame(i), i * step))
    timers.current.push(window.setTimeout(() => { setCelebrate(true); setStage('bouquet') }, 5 * step + (reduced ? 300 : 1300)))
  }

  return (
    <SceneShell theme="wine" label="Gift">
      <Backdrop variant="wine" />
      {celebrate && (
        <>
          <Particles count={42} color="169,214,240" mode="rise" className="pointer-events-none absolute inset-0 z-[6] h-full w-full" />
        </>
      )}

      {stage === 'box' ? (
        <div className="absolute inset-0 z-[4] flex flex-col items-center justify-center px-gutter" style={{ paddingBottom: 70 }}>
          <span className="font-label text-[12px] tracking-[0.28em] text-gold">Chapter 04 · Surprise</span>
          <p className="mt-1 font-display text-[28px] text-cream">{birthday.texts.giftHint}</p>
          <button type="button" aria-label="Open the gift" onClick={open} disabled={opening} className="mt-6 w-[min(92vw,400px)]">
            <motion.span className="block" animate={opening || reduced ? { y: 0 } : { y: [0, -6, 0] }} transition={{ duration: 3, repeat: opening ? 0 : Infinity }}>
              <Frames name="gift" count={6} index={frame} className="w-full" />
            </motion.span>
          </button>
          <button type="button" onClick={open} disabled={opening} className="mt-6 rounded-full border-2 border-[#14295A] bg-[#FBF2DE] px-8 py-3 font-sans text-[15px] font-semibold text-[#14295A] shadow-lg active:scale-95">
            Open the Gift!
          </button>
        </div>
      ) : (
        <div className="scroll-y relative z-10 h-full">
          <div className="mx-auto flex min-h-full w-full max-w-[460px] flex-col items-center px-gutter pt-safe" style={{ paddingBottom: 'calc(max(env(safe-area-inset-bottom), 14px) + 84px)' }}>
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.9 }}
              transition={{ duration: 0.9, delay: 0.4 }}
              className="mt-5 font-label text-[13px] tracking-[0.28em] text-gold"
            >
              For {birthday.recipientName}
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, delay: 0.5 }}
              className="mt-1 text-center font-display text-[clamp(36px,10.5vw,46px)] font-normal leading-tight tracking-[-0.015em] text-cream"
              style={{ textShadow: '0 6px 24px rgba(5,10,26,0.6)' }}
            >
              {birthday.texts.bouquetLine}
            </motion.h2>

            <div className="relative mt-3 w-full">
              <PhotoBouquet onOpen={setOpenId} />
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.85 }}
              transition={{ duration: 0.8, delay: 4.2 }}
              className="mt-3 font-sans text-[12.5px] italic text-gold/90"
            >
              Tap any photo to see it clearly
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.95, delay: 4.6 }} className="mt-4 w-full">
              <MusicPlayer tracks={[birthdaySong]} />
            </motion.div>
          </div>
        </div>
      )}

      <PhotoLightbox memories={memories} openId={openId} onChange={setOpenId} zoom={null} />

    </SceneShell>
  )
}
