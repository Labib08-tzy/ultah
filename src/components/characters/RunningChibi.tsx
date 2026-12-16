import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FloatingHearts } from '../illustrations/FloatingHearts'
import { vibrate } from '../../utils/utils'

const MINI_REACTIONS = ['20 Des ♥', 'Hehe~ ✨', 'So sweet!', 'Memories ♥', 'Forever us!']

interface RunningChibiProps {
  /** Additional bottom offset to clear bottom navigation safely */
  bottomOffset?: string
}

/**
 * Lightweight, GPU-composited looping running chibi companion for Memories.
 * Runs along a delicate gold trail and reacts with happy eyes, hearts, and a note when tapped.
 */
export function RunningChibi({ bottomOffset = 'calc(max(env(safe-area-inset-bottom), 14px) + 52px)' }: RunningChibiProps) {
  const [happy, setHappy] = useState(false)
  const [blink, setBlink] = useState(false)
  const [burst, setBurst] = useState(0)
  const [bubble, setBubble] = useState<{ text: string; align: 'left' | 'center' | 'right' } | null>(null)
  const [reactionIdx, setReactionIdx] = useState(0)
  const btnRef = useRef<HTMLButtonElement>(null)
  const timers = useRef<number[]>([])

  const later = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms)
    timers.current.push(id)
  }, [])

  useEffect(() => {
    let id = 0
    const loop = () => {
      id = window.setTimeout(() => {
        setBlink(true)
        later(() => setBlink(false), 140)
        loop()
      }, 2800 + Math.random() * 2400)
    }
    loop()
    return () => {
      window.clearTimeout(id)
      timers.current.forEach(window.clearTimeout)
    }
  }, [later])

  const handleTap = () => {
    vibrate(10)
    const rect = btnRef.current?.getBoundingClientRect()
    const vw = window.innerWidth || 375
    const align: 'left' | 'center' | 'right' =
      rect && rect.left < 68 ? 'left' : rect && vw - rect.right < 68 ? 'right' : 'center'

    const text = MINI_REACTIONS[reactionIdx % MINI_REACTIONS.length]
    setReactionIdx((i) => i + 1)
    setHappy(true)
    setBurst((b) => b + 1)
    setBubble({ text, align })

    later(() => setHappy(false), 1450)
    later(() => setBubble(null), 1950)
  }

  return (
    <div
      className="pointer-events-none fixed inset-x-0 z-[15] overflow-hidden"
      style={{ bottom: bottomOffset, height: 92 }}
    >
      {/* Delicate gold editorial horizon line */}
      <div
        aria-hidden
        className="absolute inset-x-4 bottom-[5px] h-px opacity-45"
        style={{
          backgroundImage: 'repeating-linear-gradient(90deg, rgba(169,214,240,0.65) 0 5px, transparent 5px 11px)',
        }}
      />

      {/* Horizontal patrol wrapper (GPU translate3d only, never mirrored) */}
      <div className="chibi-runner-track absolute bottom-[4px] left-0 w-[56px]">
        {/* Speech bubble & hearts live outside the horizontal flip wrapper so text never mirrors */}
        <div className="pointer-events-none absolute left-1/2 top-2" style={{ width: 0, height: 0 }}>
          <FloatingHearts burstKey={burst} count={5} />
        </div>

        <AnimatePresence>
          {bubble && (
            <motion.div
              key={`${bubble.text}-${burst}`}
              initial={{ opacity: 0, y: 6, scale: 0.85 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -4, scale: 0.9 }}
              transition={{ type: 'spring', stiffness: 360, damping: 24 }}
              className="pointer-events-none absolute -top-8 z-20 whitespace-nowrap rounded-full border border-gold/55 bg-[#F6FBFE]/95 px-2.5 py-0.5 font-sans text-[11px] font-medium text-wine shadow-[0_6px_16px_-4px_rgba(11,26,58,0.28)]"
              style={
                bubble.align === 'left'
                  ? { left: 0 }
                  : bubble.align === 'right'
                    ? { right: 0 }
                    : { left: '50%', transform: 'translateX(-50%)' }
              }
            >
              {bubble.text}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Ground shadow */}
        <span
          aria-hidden
          className="mx-auto block h-[4px] w-7 rounded-full bg-wine/20 blur-[1px]"
          style={{ position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%)' }}
        />

        {/* Tap target */}
        <button
          ref={btnRef}
          type="button"
          onClick={handleTap}
          aria-label="Tap running chibi character"
          className="pointer-events-auto relative block h-[58px] w-[56px] cursor-pointer focus-visible:outline-gold"
        >
          {/* Direction flip wrapper */}
          <div className="chibi-runner-flip h-full w-full">
            {/* Joyful hop wrapper */}
            <motion.div
              animate={happy ? { y: [0, -10, 0, -5, 0], scale: [1, 1.08, 1, 1.04, 1] } : { y: 0, scale: 1 }}
              transition={{ duration: 0.65, ease: 'easeOut' }}
              className="h-full w-full"
            >
              {/* Tiny sparkle dust trail behind feet */}
              <span
                aria-hidden
                className="chibi-dust-trail absolute bottom-[6px] left-[6px] h-1.5 w-1.5 rounded-full bg-gold/80"
              />
              <span
                aria-hidden
                className="chibi-dust-trail absolute bottom-[10px] left-[2px] h-1 w-1 rounded-full bg-rose-maroon/55"
                style={{ animationDelay: '-0.32s' }}
              />

              {/* Running bob wrapper */}
              <div className="chibi-run-bob h-full w-full">
                <svg
                  viewBox="0 0 64 68"
                  width="56"
                  height="58"
                  fill="none"
                  aria-hidden
                  focusable="false"
                  className="drop-shadow-[0_3px_6px_rgba(11,26,58,0.2)]"
                >
                  {/* Back arm */}
                  <g className="chibi-stride-b" style={{ transformOrigin: '31px 38px' }}>
                    <path d="M31 38 L22 45" stroke="#F6DCE5" strokeWidth="4.2" strokeLinecap="round" />
                    <circle cx="21.5" cy="45.5" r="2.2" fill="#F6DCE5" />
                  </g>

                  {/* Back leg */}
                  <g className="chibi-stride-b" style={{ transformOrigin: '30px 49px' }}>
                    <path d="M30 49 L25 60" stroke="#F6DCE5" strokeWidth="4.5" strokeLinecap="round" />
                    <ellipse cx="25.5" cy="61" rx="3.4" ry="2.2" fill="#14295A" />
                  </g>

                  {/* Flowing ponytail */}
                  <g className="chibi-hair-flow" style={{ transformOrigin: '21px 22px' }}>
                    <path
                      d="M21 21 C12 20, 7 28, 11 35 C15 38, 19 32, 22 26 Z"
                      fill="#08142E"
                    />
                    {/* Gold hair ribbon */}
                    <circle cx="20.5" cy="22" r="2.3" fill="#A9D6F0" />
                    <path d="M19.5 23 L15 27 M20.5 23.5 L18 28.5" stroke="#A9D6F0" strokeWidth="1.5" strokeLinecap="round" />
                  </g>

                  {/* Fluttering cream-gold scarf tail */}
                  <g className="chibi-hair-flow" style={{ transformOrigin: '28px 35px' }}>
                    <path d="M28 35 C20 35, 16 39, 13 42 C18 42, 23 40, 29 37 Z" fill="#F6FBFE" stroke="#A9D6F0" strokeWidth="0.9" />
                  </g>

                  {/* Front leg */}
                  <g className="chibi-stride-f" style={{ transformOrigin: '33px 49px' }}>
                    <path d="M33 49 L38 60" stroke="#F6DCE5" strokeWidth="4.5" strokeLinecap="round" />
                    <ellipse cx="39" cy="61" rx="3.5" ry="2.2" fill="#8E4F73" />
                  </g>

                  {/* Maroon & gold dress / jersey */}
                  <path
                    d="M26 35 L38 35 L41 50 C36 52, 28 52, 23 50 Z"
                    fill="#14295A"
                    stroke="#0B1A3A"
                    strokeWidth="0.9"
                  />
                  {/* Gold sash / trim on outfit */}
                  <path d="M29.5 35.5 L28 50.5 M34.5 35.5 L36 50.5" stroke="#A9D6F0" strokeWidth="1.6" strokeOpacity="0.9" />
                  <path d="M23.5 49 C28 50.8, 36 50.8, 40.5 49" stroke="#A9D6F0" strokeWidth="1.4" strokeLinecap="round" />

                  {/* Cute head */}
                  <circle cx="33" cy="23.5" r="13.2" fill="#F6DCE5" stroke="#0B1A3A" strokeWidth="0.9" />

                  {/* Hair crown & bangs */}
                  <path
                    d="M19.5 24 C19.5 13, 27 8.5, 35 9.5 C43 10.5, 47 16, 46.2 24 C44 19.5, 40 17.5, 36.5 18.5 C34 15.5, 29.5 16.5, 27 19.5 C24 18, 21.5 20.5, 19.5 24 Z"
                    fill="#08142E"
                  />
                  {/* Tiny gold hair clip */}
                  <rect x="38" y="13.5" width="4.5" height="1.8" rx="0.9" transform="rotate(18 38 13.5)" fill="#A9D6F0" />

                  {/* Rosy cheeks */}
                  <ellipse cx="27.5" cy="27.5" rx="2.4" ry="1.3" fill="#E8A0B6" fillOpacity="0.55" />
                  <ellipse cx="40.5" cy="27.5" rx="2.4" ry="1.3" fill="#E8A0B6" fillOpacity="0.55" />

                  {/* Eyes: happy arcs, blink lines, or sparkling open eyes */}
                  {happy ? (
                    <>
                      <path d="M27.5 24.5 Q29.5 22 31.5 24.5" stroke="#0B1A3A" strokeWidth="1.8" strokeLinecap="round" />
                      <path d="M36.5 24.5 Q38.5 22 40.5 24.5" stroke="#0B1A3A" strokeWidth="1.8" strokeLinecap="round" />
                    </>
                  ) : blink ? (
                    <>
                      <path d="M27.5 24.5 H31.5" stroke="#0B1A3A" strokeWidth="1.7" strokeLinecap="round" />
                      <path d="M36.5 24.5 H40.5" stroke="#0B1A3A" strokeWidth="1.7" strokeLinecap="round" />
                    </>
                  ) : (
                    <>
                      <ellipse cx="29.5" cy="24.2" rx="1.8" ry="2.2" fill="#08142E" />
                      <circle cx="30.1" cy="23.4" r="0.65" fill="#FAFDFF" />
                      <ellipse cx="38.5" cy="24.2" rx="1.8" ry="2.2" fill="#08142E" />
                      <circle cx="39.1" cy="23.4" r="0.65" fill="#FAFDFF" />
                    </>
                  )}

                  {/* Cute smile */}
                  <path
                    d={happy ? 'M32 28.5 Q34 31.2 36.2 28.5' : 'M32.5 28.8 Q34.2 30.3 36 28.8'}
                    stroke="#14295A"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    fill="none"
                  />

                  {/* Front arm */}
                  <g className="chibi-stride-f" style={{ transformOrigin: '33px 38px' }}>
                    <path d="M33 38 L41 44" stroke="#F6DCE5" strokeWidth="4.2" strokeLinecap="round" />
                    <circle cx="41.5" cy="44.5" r="2.2" fill="#F6DCE5" />
                  </g>
                </svg>
              </div>
            </motion.div>
          </div>
        </button>
      </div>
    </div>
  )
}
