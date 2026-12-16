import { useCallback, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { motion } from 'framer-motion'
import { SceneShell } from '../../components/layout/SceneShell'
import { Backdrop } from '../../components/layout/Backdrop'
import { Particles } from '../../components/animations/Particles'
import { Butterfly } from '../../components/illustrations/Butterfly'
import { FloatingHearts } from '../../components/illustrations/FloatingHearts'
import { MusicPlayer } from '../../components/audio/MusicPlayer'
import { GiftBack, GiftFront, type GiftRefs } from './GiftBox'
import { PhotoBouquet } from './PhotoBouquet'
import { PhotoLightbox } from '../../components/scrapbook/PhotoLightbox'
import { memories } from '../../config/memories'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { birthday } from '../../config/birthday'
import { birthdaySong } from '../../config/playlist'
import { vibrate } from '../../utils/utils'

type Phase = 'intro' | 'idle' | 'opening'

/**
 * Gift page: Maroon & Metallic Gold 3D gift box reveal -> Warm Cream & Maroon bouquet + birthday song.
 */
export function GiftScene() {
  const reduced = useReducedMotion()
  const [phase, setPhase] = useState<Phase>('intro')
  const [stage, setStage] = useState<'box' | 'bouquet'>('box')
  const [celebrate, setCelebrate] = useState(false)
  const [openId, setOpenId] = useState<string | null>(null)
  const [scale, setScale] = useState(1)
  const refs = useRef<GiftRefs>({ lid: null, bow: null, lidBands: null, frontBand: null, floorLight: null })
  const zoomRef = useRef<HTMLDivElement>(null)
  const boxRef = useRef<HTMLDivElement>(null)
  const spotRef = useRef<HTMLDivElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)
  const flashRef = useRef<HTMLDivElement>(null)
  const hintRef = useRef<HTMLDivElement>(null)
  const tlRef = useRef<gsap.core.Timeline | null>(null)

  const setRef = useCallback((k: keyof GiftRefs, el: HTMLDivElement | null) => {
    refs.current[k] = el
  }, [])

  useEffect(() => {
    const fit = () => setScale(Math.min(1, (window.innerWidth - 24) / 320))
    fit()
    window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [])

  useEffect(() => {
    if (stage !== 'box') return
    const ctx = gsap.context(() => {
      gsap.set(refs.current.lid, { rotationX: 0 })
      const dur = reduced ? 0.6 : 2.5
      gsap.fromTo(boxRef.current, { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: dur, ease: 'power2.out' })
      gsap.fromTo(spotRef.current, { opacity: 0 }, { opacity: 1, duration: dur + 0.6, ease: 'power1.out' })
      if (!reduced) gsap.fromTo(zoomRef.current, { scale: 0.82 }, { scale: 1.02, duration: 9, ease: 'sine.out' })
      else gsap.set(zoomRef.current, { scale: 1 })
      gsap.fromTo(hintRef.current, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 1, delay: dur + 0.2 })
    })
    const t = window.setTimeout(() => setPhase((p) => (p === 'intro' ? 'idle' : p)), reduced ? 700 : 2700)
    return () => {
      window.clearTimeout(t)
      ctx.revert()
    }
  }, [reduced, stage])

  useEffect(() => () => void tlRef.current?.kill(), [])

  const open = () => {
    if (phase === 'opening') return
    setPhase('opening')
    vibrate(18)
    const r = refs.current
    const k = reduced ? 0.45 : 1
    const tl = gsap.timeline()
    tlRef.current = tl
    tl.to(hintRef.current, { opacity: 0, duration: 0.4 }, 0)
    tl.to(r.bow, { rotation: 4, duration: 0.12, yoyo: true, repeat: 5, ease: 'sine.inOut' }, 0.1)
    tl.to(r.bow, { y: -110, rotation: 22, opacity: 0, duration: 1.5 * k, ease: 'power2.in' }, 0.8)
    tl.to(r.lidBands, { opacity: 0, z: 22, duration: 1.1 * k, ease: 'power1.in' }, 0.9)
    tl.to(r.frontBand, { opacity: 0, y: 46, z: 12, duration: 1.1 * k, ease: 'power1.in' }, 0.9)
    tl.to(r.lid, { rotationX: 136, duration: 1.8 * k, ease: 'power3.inOut' }, 2.1 * k)
    tl.to(r.lid, { rotationX: 126, duration: 0.7, ease: 'sine.out' }, '>-0.1')
    tl.to(r.floorLight, { opacity: 1, duration: 1.2 * k }, 3.2 * k)
    tl.to(glowRef.current, { opacity: 1, scale: 1.1, duration: 2.2 * k, ease: 'power2.out' }, 3.2 * k)
    tl.call(() => setCelebrate(true), [], 3.5 * k)
    if (!reduced) tl.to(zoomRef.current, { scale: 1.2, duration: 4.4, ease: 'sine.inOut' }, 2.2)
    const at = 5.2 * k + (reduced ? 0 : 0.4)
    tl.to(flashRef.current, { opacity: 1, duration: 0.9, ease: 'power2.in' }, at)
    tl.call(() => setStage('bouquet'), [], at + 0.95)
    tl.to(flashRef.current, { opacity: 0, duration: 1.35, ease: 'power1.out' }, at + 1.05)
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
        <>
          <div ref={spotRef} aria-hidden className="pointer-events-none absolute inset-0 z-[1] opacity-0" style={{ background: 'radial-gradient(58% 42% at 50% 54%, rgba(169,214,240,0.2) 0%, rgba(234,244,251,0) 72%)' }} />
          <div ref={glowRef} aria-hidden className="pointer-events-none absolute inset-0 z-[2] opacity-0" style={{ background: 'radial-gradient(55% 45% at 50% 50%, rgba(250,242,230,0.95) 0%, rgba(169,214,240,0.45) 35%, rgba(169,214,240,0) 70%)' }} />
          <div className="absolute inset-0 z-[4] flex items-center justify-center">
            <div ref={zoomRef} className="relative" style={{ width: 340, height: 440, maxWidth: '100%', transformOrigin: '50% 55%' }}>
              <div ref={boxRef} className="absolute inset-0 opacity-0" style={{ transform: 'translateZ(0)' }}>
                <div aria-hidden className="absolute left-1/2 top-[63%] h-12 w-[78%] -translate-x-1/2 rounded-full" style={{ background: 'radial-gradient(closest-side, rgba(0,0,0,0.65), rgba(0,0,0,0))' }} />
                <div className="absolute inset-0" style={{ perspective: 1100, perspectiveOrigin: '50% 40%' }}>
                  <div className="absolute inset-0" style={{ transformStyle: 'preserve-3d', transform: 'rotateX(-24deg) rotateY(-14deg)' }}>
                    <GiftBack setRef={setRef} />
                  </div>
                </div>
                <div className="absolute inset-0" style={{ perspective: 1100, perspectiveOrigin: '50% 40%' }}>
                  <div className="absolute inset-0" style={{ transformStyle: 'preserve-3d', transform: 'rotateX(-24deg) rotateY(-14deg)' }}>
                    <GiftFront setRef={setRef} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <button type="button" aria-label="Open the gift" onClick={open} disabled={phase === 'opening'} className="absolute inset-0 z-[8] cursor-pointer bg-transparent" />
          <div ref={hintRef} className="pointer-events-none absolute inset-x-0 bottom-0 z-[9] flex flex-col items-center opacity-0" style={{ paddingBottom: 'calc(max(env(safe-area-inset-bottom), 14px) + 82px)' }}>
            <span className="font-label text-[12px] tracking-[0.28em] text-gold">Chapter 04 · Surprise</span>
            <p className="anim-float mt-1 font-display text-[26px] font-normal tracking-[-0.01em] text-cream">{birthday.texts.giftHint}</p>
          </div>
        </>
      ) : (
        <div className="scroll-y relative z-10 h-full">
          <Butterfly size={36} drift className="absolute z-[4]" style={{ left: '6%', top: '14%' }} />
          <Butterfly size={28} drift delay={6} color="#A9D6F0" accent="#EAF4FB" className="absolute z-[4]" style={{ right: '8%', top: '26%' }} />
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

      <div ref={flashRef} aria-hidden className="pointer-events-none absolute inset-0 z-[40] opacity-0" style={{ background: 'radial-gradient(circle at 50% 45%, #F4FAFE 0%, #EAF4FB 60%, #C7DFF0 100%)' }} />
    </SceneShell>
  )
}
