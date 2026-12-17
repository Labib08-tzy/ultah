import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { birthday } from '../../config/birthday'
import { FloatingHearts } from '../illustrations/FloatingHearts'
import { cn, pick, vibrate } from '../../utils/utils'
import { Frames } from './Frames'

interface ChibiCoupleProps {
  className?: string
  interactive?: boolean
  onTap?: () => void
}

/** Berdiri berdua: berkedip sendiri, dan dia melambai saat dipencet. */
export function ChibiCouple({ className, interactive = true, onTap }: ChibiCoupleProps) {
  const [boy, setBoy] = useState(0)
  const [girl, setGirl] = useState(0)
  const [burst, setBurst] = useState(0)
  const [bubble, setBubble] = useState<string | null>(null)
  const timers = useRef<number[]>([])
  const waving = useRef(false)
  const later = (fn: () => void, ms: number) => timers.current.push(window.setTimeout(fn, ms))

  useEffect(() => {
    // kedip: terbuka -> setengah -> merem -> setengah -> terbuka
    const blink = (set: (n: number) => void, isBusy: () => boolean) =>
      [1, 2, 1, 0].forEach((f, i) => later(() => { if (!isBusy()) set(f) }, i * 90))
    const a = window.setInterval(() => blink(setGirl, () => waving.current), 3400)
    const b = window.setInterval(() => blink(setBoy, () => false), 4300)
    return () => {
      window.clearInterval(a)
      window.clearInterval(b)
      timers.current.forEach(window.clearTimeout)
    }
  }, [])

  const react = () => {
    vibrate(12)
    if (onTap) return onTap()
    if (waving.current) return
    waving.current = true
    ;[3, 4, 3, 4, 3, 4].forEach((f, i) => later(() => setGirl(f), i * 220))
    later(() => { waving.current = false; setGirl(0); setBubble(null) }, 1700)
    setBurst((n) => n + 1)
    setBubble(pick(birthday.texts.reactions))
  }

  return (
    <div className={cn('relative mx-auto flex w-full items-end justify-center gap-[4%]', className)} style={{ aspectRatio: '1 / 1' }}>
      <Frames name="idle-boy" count={3} index={boy} className="h-[96%] w-[46%]" />
      <button type="button" aria-label="Tap the girl" onClick={react} disabled={!interactive} className="h-[94%] w-[48%]">
        <Frames name="idle-girl" count={5} index={girl} className="h-full w-full" />
      </button>
      <div className="pointer-events-none absolute" style={{ left: '73%', top: '24%', width: 0, height: 0 }}>
        <FloatingHearts burstKey={burst} />
      </div>
      <AnimatePresence>
        {bubble && (
          <motion.div
            key={bubble + burst}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="pointer-events-none absolute z-10 whitespace-nowrap rounded-xl bg-cream px-3.5 py-1.5 font-sans text-[13.5px] font-medium text-wine shadow-lg"
            style={{ left: '55%', top: '-6%' }}
          >
            {bubble}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
