import { useEffect, useState } from 'react'
import { FloatingHearts } from '../illustrations/FloatingHearts'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { vibrate } from '../../utils/utils'
import { Frames } from './Frames'

interface RunningChibiProps {
  bottomOffset?: string
}

/** Dia dikejar sampai tembus satu sisi layar, lalu balik lagi. */
export function RunningChibi({ bottomOffset = 'calc(max(env(safe-area-inset-bottom), 14px) + 52px)' }: RunningChibiProps) {
  const [burst, setBurst] = useState(0)
  const [frame, setFrame] = useState(0)
  const reduced = useReducedMotion()
  useEffect(() => {
    if (reduced) return
    const t = window.setInterval(() => setFrame((f) => (f + 1) % 7), 95)
    return () => window.clearInterval(t)
  }, [reduced])

  return (
    <div className="pointer-events-none fixed inset-x-0 z-[15] h-[92px] overflow-hidden" style={{ bottom: bottomOffset }}>
      <div className="chase-track absolute bottom-1 left-0">
        <button
          type="button"
          aria-label="Tap the running couple"
          onClick={() => { vibrate(10); setBurst((b) => b + 1) }}
          className="chase-flip pointer-events-auto flex items-end gap-2"
        >
          <Frames name="run-boy" count={7} index={frame} className="h-[76px] w-[61px]" />
          <Frames name="run-girl" count={7} index={(frame + 3) % 7} className="h-[76px] w-[64px]" />
        </button>
        <div className="absolute left-1/2 top-2 h-0 w-0">
          <FloatingHearts burstKey={burst} count={5} />
        </div>
      </div>
    </div>
  )
}
