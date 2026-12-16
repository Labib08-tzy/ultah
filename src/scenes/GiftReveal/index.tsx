import { useCallback, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { SceneShell } from '../../components/layout/SceneShell'
import { Backdrop } from '../../components/layout/Backdrop'
import { Particles } from '../../components/animations/Particles'
import { Rose } from '../../components/illustrations/Rose'
import { Leaf } from '../../components/illustrations/Leaf'
import { GiftBack, GiftFront, type GiftRefs } from './GiftBox'
import { useScene } from '../../app/sceneContext'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { birthday } from '../../config/birthday'
import { vibrate } from '../../lib/utils'

type Phase = 'intro' | 'idle' | 'opening' | 'done'

/** Scene 03: the gift box appears from the dark, the ribbon lifts away, the lid opens, roses and light rise. */
export function GiftRevealScene() {
  const { next } = useScene()
  const reduced = useReducedMotion()
  const [phase, setPhase] = useState<Phase>('intro')
  const [celebrate, setCelebrate] = useState(false)
  const refs = useRef<GiftRefs>({ lid: null, bow: null, lidBands: null, frontBand: null, floorLight: null })
  const zoomRef = useRef<HTMLDivElement>(null)
  const boxRef = useRef<HTMLDivElement>(null)
  const spotRef = useRef<HTMLDivElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)
  const rosesRef = useRef<HTMLDivElement>(null)
  const hintRef = useRef<HTMLDivElement>(null)
  const tlRef = useRef<gsap.core.Timeline | null>(null)
  const nextTimer = useRef<number>(0)

  const setRef = useCallback((k: keyof GiftRefs, el: HTMLDivElement | null) => {
    refs.current[k] = el
  }, [])

  // ---- intro: appears from darkness + slow camera push-in ----
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(refs.current.lid, { rotationX: 0 })
      gsap.set(rosesRef.current?.children ?? [], { opacity: 0, y: 110, scale: 0.3 })
      const dur = reduced ? 0.6 : 2.6
      gsap.fromTo(boxRef.current, { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: dur, ease: 'power2.out' })
      gsap.fromTo(spotRef.current, { opacity: 0 }, { opacity: 1, duration: dur + 0.6, ease: 'power1.out' })
      if (!reduced) {
        gsap.fromTo(zoomRef.current, { scale: 0.8 }, { scale: 1.02, duration: 9, ease: 'sine.out' })
      } else {
        gsap.set(zoomRef.current, { scale: 1 })
      }
      gsap.fromTo(hintRef.current, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 1, delay: dur + 0.2 })
    })
    const t = window.setTimeout(() => setPhase((p) => (p === 'intro' ? 'idle' : p)), reduced ? 700 : 2800)
    return () => {
      window.clearTimeout(t)
      window.clearTimeout(nextTimer.current)
      tlRef.current?.kill()
      ctx.revert()
    }
  }, [reduced])

  const open = () => {
    if (phase !== 'idle' && phase !== 'intro') return
    setPhase('opening')
    vibrate(18)
    const r = refs.current
    const roses = Array.from(rosesRef.current?.children ?? [])
    const tl = gsap.timeline({
      onComplete: () => {
        setPhase('done')
        nextTimer.current = window.setTimeout(next, 1800)
      },
    })
    tlRef.current = tl
    const k = reduced ? 0.45 : 1
    tl.to(hintRef.current, { opacity: 0, duration: 0.4 }, 0)
    // bow: a small shiver, then it floats away; the bands lift off the box
    tl.to(r.bow, { rotation: 4, duration: 0.12, yoyo: true, repeat: 5, ease: 'sine.inOut' }, 0.1)
    tl.to(r.bow, { y: -110, rotation: 22, opacity: 0, duration: 1.5 * k, ease: 'power2.in' }, 0.8)
    tl.to(r.lidBands, { opacity: 0, z: 22, duration: 1.1 * k, ease: 'power1.in' }, 0.9)
    tl.to(r.frontBand, { opacity: 0, y: 46, z: 12, duration: 1.1 * k, ease: 'power1.in' }, 0.9)
    // the lid swings open
    tl.to(r.lid, { rotationX: 136, duration: 1.8 * k, ease: 'power3.inOut' }, 2.1 * k)
    tl.to(r.lid, { rotationX: 126, duration: 0.7, ease: 'sine.out' }, '>-0.1')
    // warm ivory light pours out
    tl.to(r.floorLight, { opacity: 1, duration: 1.2 * k }, 3.2 * k)
    tl.to(glowRef.current, { opacity: 1, scale: 1.1, duration: 2.2 * k, ease: 'power2.out' }, 3.2 * k)
    tl.call(() => setCelebrate(true), [], 3.5 * k)
    // roses rise out of the box
    tl.to(roses, { opacity: 1, y: 0, scale: 1, duration: 1.4 * k, stagger: 0.16, ease: 'back.out(1.3)' }, 3.5 * k)
    if (!reduced) tl.to(zoomRef.current, { scale: 1.2, duration: 5, ease: 'sine.inOut' }, 2.2)
    tl.to({}, { duration: 1.6 }, '>')
  }

  return (
    <SceneShell theme="burgundy" label="Gift">
      <Backdrop />
      <div
        ref={spotRef}
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[1] opacity-0"
        style={{ background: 'radial-gradient(60% 42% at 50% 54%, rgba(245,233,215,0.24) 0%, rgba(245,233,215,0) 72%)' }}
      />
      <div
        ref={glowRef}
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[2] opacity-0"
        style={{ background: 'radial-gradient(55% 45% at 50% 50%, rgba(255,246,224,0.95) 0%, rgba(255,232,190,0.5) 35%, rgba(255,232,190,0) 70%)' }}
      />
      {celebrate && (
        <>
          <Particles count={60} color="255,240,205" mode="rise" className="pointer-events-none absolute inset-0 z-[6] h-full w-full" />
        </>
      )}

      <div className="absolute inset-0 z-[4] flex items-center justify-center">
        <div ref={zoomRef} className="relative" style={{ width: 340, height: 440, maxWidth: '100%', transformOrigin: '50% 55%' }}>
          <div ref={boxRef} className="absolute inset-0 opacity-0" style={{ transform: 'translateZ(0)' }}>
            {/* floor shadow */}
            <div
              aria-hidden
              className="absolute left-1/2 top-[63%] h-12 w-[78%] -translate-x-1/2 rounded-full"
              style={{ background: 'radial-gradient(closest-side, rgba(0,0,0,0.6), rgba(0,0,0,0))' }}
            />
            <div className="absolute inset-0" style={{ perspective: 1100, perspectiveOrigin: '50% 40%' }}>
              <div className="absolute inset-0" style={{ transformStyle: 'preserve-3d', transform: 'rotateX(-24deg) rotateY(-14deg)' }}>
                <GiftBack setRef={setRef} />
              </div>
            </div>

            {/* roses grow out of the opening (between the back and the front half) */}
            <div ref={rosesRef} className="pointer-events-none absolute left-1/2 top-[44%] h-0 w-0">
              <div className="absolute" style={{ left: -118, top: -120 }}><Leaf size={104} rotate={-58} /></div>
              <div className="absolute" style={{ left: 40, top: -126 }}><Leaf size={104} rotate={56} flip /></div>
              <div className="absolute" style={{ left: -64, top: -150 }}><Leaf size={96} rotate={-12} /></div>
              <div className="absolute" style={{ left: -108, top: -92 }}><Rose size={88} tone="wine" rotate={-12} /></div>
              <div className="absolute" style={{ left: 22, top: -96 }}><Rose size={88} tone="pink" rotate={14} /></div>
              <div className="absolute" style={{ left: -56, top: -158 }}><Rose size={112} tone="red" /></div>
              <div className="absolute" style={{ left: -34, top: -88 }}><Rose size={78} tone="red" rotate={8} /></div>
            </div>

            <div className="absolute inset-0" style={{ perspective: 1100, perspectiveOrigin: '50% 40%' }}>
              <div className="absolute inset-0" style={{ transformStyle: 'preserve-3d', transform: 'rotateX(-24deg) rotateY(-14deg)' }}>
                <GiftFront setRef={setRef} />
              </div>
            </div>
          </div>
        </div>
      </div>

      <button
        type="button"
        aria-label="Open the gift"
        onClick={open}
        disabled={phase === 'opening' || phase === 'done'}
        className="absolute inset-0 z-[8] cursor-pointer bg-transparent"
      />
      <div ref={hintRef} className="pointer-events-none absolute inset-x-0 bottom-0 z-[9] flex justify-center opacity-0 pb-safe" style={{ paddingBottom: 'max(env(safe-area-inset-bottom), 44px)' }}>
        <p className="font-display text-[22px] italic tracking-wide text-cream/90 anim-float">{birthday.texts.giftHint}</p>
      </div>
    </SceneShell>
  )
}
