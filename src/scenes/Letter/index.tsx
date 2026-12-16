import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { SceneShell } from '../../components/layout/SceneShell'
import { Backdrop } from '../../components/layout/Backdrop'
import { Particles } from '../../components/animations/Particles'
import { Envelope } from '../../components/envelope/Envelope'
import { RibbonBow } from '../../components/illustrations/RibbonBow'
import { WaxSeal } from '../../components/illustrations/WaxSeal'
import { Button } from '../../components/ui/Button'
import { ArrowRightIcon } from '../../components/ui/Icons'
import { useScene } from '../../app/sceneContext'
import { letter } from '../../config/letter'
import { birthday } from '../../config/birthday'
import { vibrate } from '../../utils/utils'

type Phase = 'closed' | 'opening' | 'reading'

/** Personal letter: sealed maroon envelope -> Warm Cream archival stationery with gold rules & Poppins reading copy. */
export function LetterScene() {
  const { goTo } = useScene()
  const [phase, setPhase] = useState<Phase>('closed')
  const [skipAnim, setSkipAnim] = useState(false)
  const paragraphs = letter.content.trim().split(/\n\s*\n/)

  const open = () => {
    if (phase !== 'closed') return
    vibrate(14)
    setPhase('opening')
    window.setTimeout(() => setPhase('reading'), 3000)
  }

  return (
    <SceneShell theme="wine" label="Letter">
      <Backdrop variant="wine" />
      <Particles count={18} color="169,214,240" mode="sparkle" />

      <AnimatePresence>
        {phase !== 'reading' && (
          <motion.div key="env" className="absolute inset-0 z-10 flex flex-col items-center justify-center px-gutter" exit={{ opacity: 0, y: 40, scale: 0.94 }} transition={{ duration: 0.75 }}>
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: phase === 'closed' ? 0.9 : 0 }}
              transition={{ duration: 0.8 }}
              className="mb-2 font-label text-[13px] tracking-[0.28em] text-gold"
            >
              Personal Note
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: phase === 'closed' ? 1 : 0, y: 0 }}
              transition={{ duration: 0.95 }}
              className="mb-10 text-center font-display text-[clamp(38px,11vw,48px)] font-normal leading-tight tracking-[-0.015em] text-cream"
              style={{ textShadow: '0 6px 24px rgba(5,10,26,0.6)' }}
            >
              {letter.title}
            </motion.h2>
            <motion.div initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1 }}>
              <Envelope
                open={phase === 'opening'}
                onPress={open}
                sealTone="burgundy"
                ariaLabel="Open the letter"
                card={
                  <>
                    <span className="font-display text-[24px] leading-none tracking-[-0.01em] text-wine">For You</span>
                    <span className="mt-2 h-px w-14 bg-gold/65" />
                  </>
                }
              />
            </motion.div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: phase === 'closed' ? 0.85 : 0 }}
              transition={{ delay: phase === 'closed' ? 1.3 : 0, duration: 0.8 }}
              className="mt-10 font-sans text-[14px] font-light tracking-[0.05em] text-cream/80"
            >
              {birthday.texts.letterHint}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {phase === 'reading' && (
        <motion.div
          initial={{ opacity: 0, y: 36, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 z-10 flex flex-col items-center px-4 pt-safe"
          style={{ paddingBottom: 'calc(max(env(safe-area-inset-bottom), 14px) + 74px)' }}
        >
          <div
            className="relative mt-9 flex min-h-0 w-full max-w-[500px] flex-1 flex-col overflow-hidden rounded-[14px]"
            style={{
              background: 'linear-gradient(170deg, #F2F9FD 0%, #EAF4FB 100%)',
              boxShadow: '0 30px 60px -20px rgba(5,10,26,0.85), 0 0 0 1px rgba(169,214,240,0.45)',
            }}
          >
            <div aria-hidden className="pointer-events-none absolute inset-[9px] rounded-[8px] border border-gold/35" />
            <div className="scroll-y selectable relative flex-1 px-7 pb-10 pt-9">
              <div className="mb-6 flex flex-col items-center">
                <RibbonBow width={92} className="-mt-3" />
                <span className="mt-2 font-label text-[12px] tracking-[0.28em] text-gold">From {birthday.senderName}</span>
                <h2 className="mt-1 text-center font-display text-[34px] font-normal leading-none tracking-[-0.015em] text-wine">{letter.title}</h2>
                <span className="mt-3 h-px w-16 bg-gold/55" />
              </div>
              {paragraphs.map((p, i) => (
                <motion.p
                  key={i}
                  initial={skipAnim ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: skipAnim ? 0.2 : 0.85, delay: skipAnim ? 0 : 0.4 + Math.min(i, 8) * 0.28 }}
                  className="mb-4 font-sans text-[16px] font-normal leading-[1.78] text-wine/90"
                >
                  {p}
                </motion.p>
              ))}
              {!skipAnim && (
                <button
                  type="button"
                  onClick={() => setSkipAnim(true)}
                  className="mb-2 inline-block font-label text-[12px] tracking-[0.22em] text-rose-maroon/75 underline decoration-gold/50 underline-offset-4 transition-colors hover:text-wine"
                >
                  Reveal full letter
                </button>
              )}
              <motion.div
                initial={skipAnim ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: skipAnim ? 0 : 0.4 + Math.min(paragraphs.length, 9) * 0.28, duration: skipAnim ? 0.2 : 0.9 }}
                className="mt-7 flex items-end justify-between gap-4 border-t border-gold/30 pt-5"
              >
                <p className="whitespace-pre-line font-display text-[24px] font-normal leading-[1.15] tracking-[-0.01em] text-maroon">{letter.signature}</p>
                <WaxSeal size={56} />
              </motion.div>
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#EAF4FB] to-transparent" />
          </div>
          <div className="mt-3.5">
            <Button variant="cream" size="md" onClick={() => goTo('feedback')}>
              {birthday.texts.feedbackSubtitle.replace(/\.$/, '')} <ArrowRightIcon width={17} height={17} />
            </Button>
          </div>
        </motion.div>
      )}
    </SceneShell>
  )
}
