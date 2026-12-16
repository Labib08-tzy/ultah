import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { birthday } from '../../config/birthday'
import { FloatingHearts } from '../illustrations/FloatingHearts'
import { cn, pick, vibrate } from '../../utils/utils'

/** Layer positions (percent of the shared 1000x790 canvas), from the cut-out pipeline. */
const META = {
  aspect: 1000 / 790,
  patch: { left: 54.661, top: 46.277, width: 22.172, height: 17.411 },
  armPivot: { x: 61.448, y: 98.053 },
  girlPivot: { x: 72.76, y: 98.969 },
}

interface ChibiCoupleProps {
  className?: string
  /** Tapping the girl triggers: happy face, hand wave, hop, hearts, speech bubble */
  interactive?: boolean
  onTap?: () => void
}

/**
 * The couple is assembled from separate transparent layers of the supplied
 * chibi artwork so only the girl moves:
 *   boy  ->  girl  ->  face patch (blink / happy)  ->  arm (waves)
 */
export function ChibiCouple({ className, interactive = true, onTap }: ChibiCoupleProps) {
  const art = birthday.chibi
  const [face, setFace] = useState<'none' | 'blink' | 'happy'>('none')
  const [waving, setWaving] = useState(false)
  const [hop, setHop] = useState(false)
  const [burst, setBurst] = useState(0)
  const [bubble, setBubble] = useState<string | null>(null)
  const happyUntil = useRef(0)
  const timers = useRef<number[]>([])

  const later = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms)
    timers.current.push(id)
  }, [])

  // Natural blink every 3-5 s (never while she is reacting).
  useEffect(() => {
    let id = 0
    const loop = () => {
      id = window.setTimeout(() => {
        if (Date.now() > happyUntil.current) {
          setFace('blink')
          later(() => setFace((f) => (f === 'blink' ? 'none' : f)), 150)
        }
        loop()
      }, 3000 + Math.random() * 2000)
    }
    loop()
    return () => window.clearTimeout(id)
  }, [later])

  useEffect(() => () => timers.current.forEach(window.clearTimeout), [])

  const react = () => {
    onTap?.()
    vibrate(12)
    happyUntil.current = Date.now() + 1900
    setFace('happy')
    setWaving(false)
    setHop(false)
    // restart the CSS animations
    requestAnimationFrame(() => {
      setWaving(true)
      setHop(true)
    })
    setBurst((b) => b + 1)
    setBubble(pick(birthday.texts.reactions))
    later(() => setFace('none'), 1900)
    later(() => setWaving(false), 1700)
    later(() => setHop(false), 1200)
    later(() => setBubble(null), 2300)
  }

  const layer = 'absolute inset-0 h-full w-full select-none object-contain'
  const p = META.patch
  const patchStyle = { left: `${p.left}%`, top: `${p.top}%`, width: `${p.width}%`, height: `${p.height}%` }

  return (
    <div className={cn('relative w-full', className)} style={{ aspectRatio: META.aspect, WebkitMaskImage: 'linear-gradient(to bottom, #000 68%, transparent 94%)', maskImage: 'linear-gradient(to bottom, #000 68%, transparent 94%)' }}>
      {/* boy */}
      <div className="chibi-idle-boy absolute inset-0 will-change-transform" style={{ animationDelay: '-1.4s' }}>
        <img src={art.boy} alt="" draggable={false} className={layer} />
      </div>

      {/* girl group */}
      <div
        className={cn('absolute inset-0 will-change-transform', hop ? 'chibi-hop' : 'chibi-idle')}
        style={{ transformOrigin: `${META.girlPivot.x}% ${META.girlPivot.y}%` }}
      >
        <img src={art.girl} alt="Chibi girl in a Barcelona jersey" draggable={false} className={layer} />
        <img
          src={art.faceBlink}
          alt=""
          draggable={false}
          className="absolute select-none"
          style={{ ...patchStyle, opacity: face === 'blink' ? 1 : 0 }}
        />
        <img
          src={art.faceHappy}
          alt=""
          draggable={false}
          className="absolute select-none"
          style={{ ...patchStyle, opacity: face === 'happy' ? 1 : 0 }}
        />
        <img
          src={art.arm}
          alt=""
          draggable={false}
          className={cn(layer, 'will-change-transform', waving && 'chibi-wave')}
          style={{ transformOrigin: `${META.armPivot.x}% ${META.armPivot.y}%` }}
        />
      </div>

      {interactive && (
        <button
          type="button"
          aria-label="Tap the girl"
          onClick={react}
          className="absolute rounded-3xl"
          style={{ left: '46%', top: '8%', width: '54%', height: '92%', background: 'transparent' }}
        />
      )}

      {/* hearts + speech bubble */}
      <div className="pointer-events-none absolute" style={{ left: '66%', top: '30%', width: 0, height: 0 }}>
        <FloatingHearts burstKey={burst} />
      </div>
      <AnimatePresence>
        {bubble && (
          <motion.div
            key={bubble + burst}
            initial={{ opacity: 0, y: 8, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ type: 'spring', stiffness: 320, damping: 22 }}
            className="pointer-events-none absolute z-10 whitespace-nowrap rounded-xl border border-gold/45 bg-cream px-3.5 py-1.5 font-sans text-[13.5px] font-medium text-wine shadow-lg"
            style={{ left: '63%', top: '-3%', transform: 'translateX(-50%)' }}
          >
            {bubble}
            <span className="absolute left-1/2 top-full -mt-1.5 h-2.5 w-2.5 -translate-x-1/2 rotate-45 border-b border-r border-gold/45 bg-cream" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
