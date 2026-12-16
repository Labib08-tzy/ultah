import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { SceneShell } from '../../components/layout/SceneShell'
import { Backdrop } from '../../components/layout/Backdrop'
import { Particles } from '../../components/animations/Particles'
import { Butterfly } from '../../components/illustrations/Butterfly'
import { MusicPlayer } from '../../components/audio/MusicPlayer'
import { Button } from '../../components/ui/Button'
import { ArrowRightIcon } from '../../components/ui/Icons'
import { Bouquet } from './Bouquet'
import { useScene } from '../../app/sceneContext'
import { birthday } from '../../config/birthday'
import { birthdaySong } from '../../config/playlist'

/** Scene 05: the bouquet + the birthday song ("18"), played only when she taps play. */
export function BouquetScene() {
  const { next } = useScene()
  const [scale, setScale] = useState(1)

  // keep the 320px bouquet inside very narrow screens
  useEffect(() => {
    const fit = () => setScale(Math.min(1, (window.innerWidth - 24) / 320))
    fit()
    window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [])

  return (
    <SceneShell theme="burgundy" label="Bouquet">
      <Backdrop />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{ background: 'radial-gradient(60% 34% at 50% 38%, rgba(245,233,215,0.16), rgba(245,233,215,0) 70%)' }}
      />
      <Particles count={26} color="241,198,205" mode="sparkle" />
      <Butterfly size={38} drift className="absolute z-[4]" style={{ left: '6%', top: '18%' }} />
      <Butterfly size={30} drift delay={6} color="#F2C9D6" accent="#C46B8A" className="absolute z-[4]" style={{ right: '8%', top: '30%' }} />

      <div className="scroll-y relative z-10 h-full">
        <div className="mx-auto flex min-h-full w-full max-w-[460px] flex-col items-center px-gutter pt-safe pb-safe" style={{ paddingBottom: 'max(env(safe-area-inset-bottom), 24px)' }}>
          <motion.h2
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="mt-6 text-center font-script text-[44px] leading-tight text-cream"
            style={{ textShadow: '0 4px 24px rgba(181,31,53,0.5)' }}
          >
            {birthday.texts.bouquetLine}
          </motion.h2>

          <div className="mt-3 flex w-full justify-center" style={{ height: 372 * scale }}>
            <div style={{ transform: `scale(${scale})`, transformOrigin: '50% 0' }}>
              <Bouquet />
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 2.6 }}
            className="mt-5 w-full"
          >
            <MusicPlayer tracks={[birthdaySong]} />
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 3.2 }} className="mt-5">
            <Button variant="primary" size="lg" onClick={next}>
              Continue <ArrowRightIcon width={20} height={20} />
            </Button>
          </motion.div>
        </div>
      </div>
    </SceneShell>
  )
}
