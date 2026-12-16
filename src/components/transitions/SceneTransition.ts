import gsap from 'gsap'
import type { TransitionStyle } from '../../types'

/**
 * GSAP transitions between scenes.
 *  - fade  : smooth cross-fade
 *  - zoom  : subtle editorial depth push
 *  - light : warm cream & gold flash
 *  - frost : warm parchment silk wipe (used when entering the Warm Cream gallery)
 */
export interface TransitionTargets {
  stage: HTMLElement
  overlay: HTMLElement
}

const COVER: Record<'light' | 'frost', string> = {
  light:
    'radial-gradient(circle at 50% 45%, #F4FAFE 0%, #EAF4FB 45%, rgba(234,244,251,0.0) 82%), #EAF4FB',
  frost:
    'radial-gradient(circle at 50% 50%, #F4FAFE 0%, #EAF4FB 55%, #D3E7F4 100%)',
}

export function playExit(t: TransitionTargets, style: TransitionStyle, simple: boolean): Promise<void> {
  const { stage, overlay } = t
  const s: TransitionStyle = simple ? 'fade' : style
  return new Promise((resolve) => {
    const tl = gsap.timeline({ onComplete: () => resolve() })
    gsap.set(overlay, { pointerEvents: 'auto' })
    if (s === 'light') {
      gsap.set(overlay, { background: COVER.light, opacity: 0, clipPath: 'none' })
      tl.to(overlay, { opacity: 1, duration: 0.75, ease: 'power2.in' })
      tl.to(stage, { scale: 1.04, duration: 0.75, ease: 'power2.in' }, 0)
    } else if (s === 'frost') {
      gsap.set(overlay, { background: COVER.frost, opacity: 1, clipPath: 'circle(0% at 50% 55%)' })
      tl.to(overlay, { clipPath: 'circle(150% at 50% 55%)', duration: 0.95, ease: 'power2.inOut' })
    } else if (s === 'zoom') {
      tl.to(stage, { scale: 1.05, opacity: 0, duration: 0.6, ease: 'power2.in' })
    } else {
      tl.to(stage, { opacity: 0, duration: 0.48, ease: 'power1.inOut' })
    }
  })
}

export function playEnter(t: TransitionTargets, style: TransitionStyle, simple: boolean): Promise<void> {
  const { stage, overlay } = t
  const s: TransitionStyle = simple ? 'fade' : style
  return new Promise((resolve) => {
    const done = () => {
      gsap.set(overlay, { pointerEvents: 'none', opacity: 0, clipPath: 'none' })
      gsap.set(stage, { clearProps: 'transform,opacity' })
      resolve()
    }
    const tl = gsap.timeline({ onComplete: done })
    if (s === 'light' || s === 'frost') {
      gsap.set(stage, { opacity: 1, scale: 1 })
      tl.to(overlay, { opacity: 0, duration: 0.95, ease: 'power1.out' })
    } else if (s === 'zoom') {
      tl.fromTo(stage, { scale: 0.95, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.75, ease: 'power2.out' })
    } else {
      tl.fromTo(stage, { opacity: 0 }, { opacity: 1, duration: 0.65, ease: 'power1.out' })
    }
  })
}
