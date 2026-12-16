import { useState } from 'react'
import { motion } from 'framer-motion'
import { SceneShell } from '../../components/layout/SceneShell'
import { Backdrop } from '../../components/layout/Backdrop'
import { Particles } from '../../components/animations/Particles'
import { ChibiCouple } from '../../components/characters/ChibiCouple'
import { Butterfly } from '../../components/illustrations/Butterfly'
import { useAudio } from '../../components/audio/AudioProvider'
import { useScene } from '../../app/sceneContext'
import { birthday } from '../../config/birthday'

/** Scene 10: Deep Wine intimate finale with Warm Cream copy and subtle gold replay control. */
export function ClosingScene() {
  const { goTo } = useScene()
  const audio = useAudio()
  const [leaving, setLeaving] = useState(false)

  const restart = () => {
    audio.pause()
    setLeaving(true)
    window.setTimeout(() => goTo('loading', 'fade'), 900)
  }

  return (
    <SceneShell theme="wine" label="Closing">
      <Backdrop variant="wine" />
      <Particles count={28} color="169,214,240" mode="rise" />
      <Butterfly size={34} drift className="absolute z-[4]" style={{ left: '8%', top: '24%' }} />
      <Butterfly size={26} drift delay={4} color="#A9D6F0" accent="#EAF4FB" className="absolute z-[4]" style={{ right: '9%', top: '34%' }} />

      <motion.div
        className="scroll-y relative z-10 h-full"
        animate={{ opacity: leaving ? 0 : 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="mx-auto flex min-h-full w-full max-w-[460px] flex-col items-center px-gutter pt-safe" style={{ paddingBottom: 'max(env(safe-area-inset-bottom), 28px)' }}>
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.9 }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="mt-8 font-label text-[13px] tracking-[0.28em] text-gold"
          >
            With All My Love
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 14, filter: 'blur(4px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 1.2, delay: 0.25 }}
            className="mt-1 text-center font-display text-[clamp(44px,12.5vw,56px)] font-normal leading-none tracking-[-0.015em] text-cream"
            style={{ textShadow: '0 8px 28px rgba(5,10,26,0.65)' }}
          >
            {birthday.texts.closingTitle}
          </motion.h2>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.9 }} className="mt-1.5 font-accent text-[26px] font-normal tracking-[0.02em] text-gold">
            {birthday.recipientName}
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, delay: 0.8 }} className="relative mt-6 w-full">
            <ChibiCouple interactive />
          </motion.div>

          <div className="mt-12 space-y-3 text-center">
            {birthday.texts.closingMessage.map((line, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 1.6 + i * 0.75 }}
                className="font-sans text-[15.5px] font-light leading-relaxed text-cream/90"
              >
                {line}
              </motion.p>
            ))}
          </div>

          <motion.button
            type="button"
            onClick={restart}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.6 + birthday.texts.closingMessage.length * 0.75 + 0.35, duration: 0.9 }}
            className="mt-8 min-h-[50px] rounded-full border border-gold/55 bg-maroon/45 px-8 font-sans text-[14px] font-medium tracking-[0.04em] text-cream transition-colors hover:border-gold hover:bg-maroon/75 active:scale-95"
          >
            {birthday.texts.replay}
          </motion.button>
        </div>
      </motion.div>
    </SceneShell>
  )
}
