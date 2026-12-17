import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { AnimatePresence, motion } from 'framer-motion'
import { SceneShell } from '../../components/layout/SceneShell'
import { Backdrop } from '../../components/layout/Backdrop'
import { Particles } from '../../components/animations/Particles'
import { Envelope } from '../../components/envelope/Envelope'
import { useScene } from '../../app/sceneContext'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { birthday } from '../../config/birthday'
import { vibrate } from '../../utils/utils'
import { useAudio } from '../../components/audio/AudioProvider'
import { mainSong } from '../../config/playlist'

/** Scene: "Press The Envelope". Deep Wine spotlight, gold wax seal, Warm Cream card reveal. */
export function OpeningScene() {
  const { goTo } = useScene()
  const audio = useAudio()
  const reduced = useReducedMotion()
  const [open, setOpen] = useState(false)
  const [showCard, setShowCard] = useState(false)
  const camRef = useRef<HTMLDivElement>(null)
  const envRef = useRef<HTMLDivElement>(null)
  const timer = useRef(0)
  const cardTimer = useRef(0)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(envRef.current, { y: 56, opacity: 0 }, { y: 0, opacity: 1, duration: reduced ? 0.5 : 1.5, ease: 'power3.out' })
      if (!reduced) gsap.fromTo(camRef.current, { scale: 0.92 }, { scale: 1.05, duration: 9, ease: 'sine.out' })
    })
    return () => {
      window.clearTimeout(timer.current)
      window.clearTimeout(cardTimer.current)
      ctx.revert()
    }
  }, [reduced])

  const press = () => {
    if (open) return
    vibrate(16)
    setOpen(true)
    // first user tap = allowed to start the main song (it loops until another song is played)
    if (audio.track?.id !== mainSong.id || !audio.playing) void audio.play(mainSong, [mainSong])
    if (camRef.current && !reduced) gsap.to(camRef.current, { scale: 1.16, duration: 3.4, ease: 'power2.inOut' })
    // the card slides out of the envelope, then rises & scales to the centre to be read in full
    cardTimer.current = window.setTimeout(() => setShowCard(true), reduced ? 1500 : 2500)
    timer.current = window.setTimeout(() => goTo('birthday'), reduced ? 4200 : 6800)
  }

  const skip = () => {
    window.clearTimeout(timer.current)
    goTo('birthday')
  }

  return (
    <SceneShell theme="wine" label="Opening">
      <Backdrop variant="wine" />
      <Particles count={22} color="169,214,240" mode="sparkle" />

      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center px-gutter">
        <motion.span
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: open ? 0 : 0.9, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="mb-2.5 font-label text-[13px] tracking-[0.28em] text-gold"
        >
          Special Delivery · For {birthday.recipientName}
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: open ? 0 : 1, y: 0 }}
          transition={{ duration: open ? 0.45 : 1.2, delay: open ? 0 : 0.25 }}
          className="mb-10 text-center font-display text-[clamp(38px,11vw,52px)] font-normal leading-[1.02] tracking-[-0.015em] text-cream"
          style={{ textShadow: '0 8px 28px rgba(5,10,26,0.65)' }}
        >
          {birthday.texts.envelopeTitle}
        </motion.h1>

        <div ref={camRef} style={{ transformOrigin: '50% 60%' }}>
          <div ref={envRef} className="opacity-0">
            <motion.div animate={showCard ? { opacity: 0, y: 70, scale: 0.92 } : { opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.9, ease: [0.45, 0, 0.2, 1] }}>
            <Envelope
              open={open}
              onPress={press}
              sealTone="gold"
              ariaLabel="Press the envelope"
              card={
                <img
                  src="/assets/envelope/greeting-card.webp"
                  alt=""
                  aria-hidden
                  draggable={false}
                  className="absolute inset-0 h-full w-full select-none object-cover object-top"
                />
              }
            />
            </motion.div>
          </div>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: open ? 0 : 0.85 }}
          transition={{ duration: 0.8, delay: open ? 0 : 1.8 }}
          className="mt-10 font-sans text-[14px] font-light tracking-[0.06em] text-cream/80"
        >
          {birthday.texts.envelopeHint}
        </motion.p>
      </div>

      <AnimatePresence>
        {showCard && (
          <motion.button
            key="greeting-card"
            type="button"
            onClick={skip}
            aria-label="Open your birthday card"
            className="absolute inset-0 z-[30] flex items-center justify-center bg-transparent"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span aria-hidden className="absolute inset-0" style={{ background: 'radial-gradient(60% 50% at 50% 50%, rgba(169,214,240,0.28), rgba(5,10,26,0.55) 80%)' }} />
            <motion.img
              src="/assets/envelope/greeting-card.webp"
              alt="Happy Birthday greeting card"
              width={1200}
              height={1800}
              draggable={false}
              className="relative block select-none rounded-[6px]"
              style={{ width: 'min(80vw, 330px, calc((100dvh - 120px) * 0.667))', height: 'auto', boxShadow: '0 40px 80px -20px rgba(5,10,26,0.85), 0 0 0 1px rgba(169,214,240,0.5)' }}
              initial={{ y: 140, scale: 0.42, rotate: -3, opacity: 0 }}
              animate={{ y: 0, scale: 1, rotate: 0, opacity: 1 }}
              transition={{ duration: reduced ? 0.5 : 1.5, ease: [0.22, 1, 0.36, 1] }}
            />
          </motion.button>
        )}
      </AnimatePresence>
    </SceneShell>
  )
}
