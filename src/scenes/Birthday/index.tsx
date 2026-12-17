import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { SceneShell } from '../../components/layout/SceneShell'
import { Backdrop } from '../../components/layout/Backdrop'
import { Particles } from '../../components/animations/Particles'
import { ChibiCouple } from '../../components/characters/ChibiCouple'
import { Frames } from '../../components/characters/Frames'
import { Cake } from '../../components/illustrations/Cake'
import { Butterfly } from '../../components/illustrations/Butterfly'
import { CardFrame } from '../../components/ui/CardFrame'
import { Button } from '../../components/ui/Button'
import { ArrowRightIcon } from '../../components/ui/Icons'
import { useScene } from '../../app/sceneContext'
import { birthday } from '../../config/birthday'
import { vibrate } from '../../utils/utils'

/** Birthday greeting card: Primary Maroon backdrop, Warm Cream heirloom card, gold rules & chibi couple. */
export function BirthdayScene() {
  const { goTo } = useScene()
  const [lit, setLit] = useState(true)
  const [wish, setWish] = useState(false)
  const [showNext, setShowNext] = useState(false)

  /** null = berdiri berdua; angka = frame tiup lilin */
  const [shot, setShot] = useState<number | null>(null)
  const timers = useRef<number[]>([])
  useEffect(() => () => timers.current.forEach(window.clearTimeout), [])

  useEffect(() => {
    const t = window.setTimeout(() => setShowNext(true), 2200)
    return () => window.clearTimeout(t)
  }, [])

  const blow = () => {
    vibrate(10)
    if (shot !== null) {
      if (shot < 5) return
      setShot(null)
      setLit(true)
      setWish(false)
      return
    }
    setShot(0)
    ;[450, 850, 1350, 1700, 2150].forEach((ms, i) =>
      timers.current.push(
        window.setTimeout(() => {
          setShot(i + 1)
          if (i === 2) { setLit(false); setWish(true) }
        }, ms),
      ),
    )
  }

  return (
    <SceneShell theme="maroon" label="Happy birthday">
      <Backdrop variant="maroon" />
      <Particles count={22} color="169,214,240" mode="sparkle" />
      <Butterfly size={38} drift className="absolute z-[4]" style={{ left: '4%', top: '12%' }} />
      <Butterfly size={28} drift delay={5} color="#A9D6F0" accent="#EAF4FB" className="absolute z-[4]" style={{ right: '6%', top: '20%' }} />

      <div className="scroll-y relative z-10 h-full">
        <div className="mx-auto flex min-h-full w-full max-w-[440px] flex-col items-center px-5 pt-safe" style={{ paddingBottom: 'max(env(safe-area-inset-bottom), 24px)' }}>
          <CardFrame className="mt-12" delay={0.2}>
            <div className="px-5 pb-6 pt-[70px] text-center">
              <motion.h1
                initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 1.1, delay: 0.6 }}
                className="font-display text-[clamp(42px,12vw,54px)] font-normal leading-[0.98] tracking-[-0.015em] text-wine"
              >
                Happy Birthday
              </motion.h1>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.05, duration: 0.9 }}
                className="mt-1.5 font-accent text-[28px] font-normal tracking-[0.02em] text-rose-maroon"
              >
                {birthday.recipientName}
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.9 }}
                transition={{ delay: 1.35, duration: 0.9 }}
                className="mx-auto mt-2.5 max-w-[290px] font-sans text-[14px] font-normal leading-relaxed text-wine/80"
              >
                {birthday.birthdayMessage}
              </motion.p>

              {/* deep wine arch with the chibi couple */}
              <motion.div
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.1, delay: 0.9 }}
                className="relative mx-auto mt-5 overflow-hidden"
                style={{
                  borderRadius: '150px 150px 12px 12px',
                  background: 'radial-gradient(120% 90% at 50% 20%, #8E4F73 0%, #14295A 50%, #0B1A3A 100%)',
                  boxShadow: 'inset 0 0 0 1.5px rgba(169,214,240,0.45), inset 0 0 38px rgba(5,10,26,0.48)',
                  paddingTop: '10%',
                  paddingBottom: '15%',
                }}
              >
                <div className="relative mx-auto w-[86%]">
                  <div className={shot === null ? '' : 'invisible'}>
                    <ChibiCouple onTap={blow} />
                    <button type="button" onClick={blow} aria-label="Blow out the candles" className="absolute left-1/2 z-[3] -translate-x-1/2 active:scale-95" style={{ bottom: '-12%', width: '38%' }}>
                      <Cake size={170} lit={lit} className="h-auto w-full drop-shadow-[0_14px_20px_rgba(0,0,0,0.45)]" />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={blow}
                    aria-label="Candle moment"
                    className={`absolute inset-x-[-8%] bottom-[-10%] ${shot === null ? 'invisible' : ''}`}
                  >
                    <Frames name="blow" count={6} index={shot ?? 0} className="w-full" />
                  </button>
                </div>
              </motion.div>

              <motion.p
                key={wish ? (lit ? 'relit' : 'wish') : 'hint'}
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.85 }}
                transition={{ duration: 0.6, delay: wish ? 0 : 1.8 }}
                className="mt-4 font-sans text-[13px] font-medium italic text-maroon"
              >
                {wish ? (lit ? 'Candles are lit again' : 'Make a wish...') : birthday.texts.birthdayHint}
              </motion.p>
            </div>
          </CardFrame>

          <motion.div className="mt-6" initial={{ opacity: 0, y: 12 }} animate={{ opacity: showNext ? 1 : 0, y: showNext ? 0 : 12 }} transition={{ duration: 0.8 }}>
            <Button variant="cream" size="lg" onClick={() => goTo('menu')} disabled={!showNext} aria-label="Continue to the main menu">
              Continue <ArrowRightIcon width={19} height={19} />
            </Button>
          </motion.div>
        </div>
      </div>
    </SceneShell>
  )
}
