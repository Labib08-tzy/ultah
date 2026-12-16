import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { SceneShell } from '../../components/layout/SceneShell'
import { Backdrop } from '../../components/layout/Backdrop'
import { Particles } from '../../components/animations/Particles'
import { Envelope } from '../../components/envelope/Envelope'
import { Button } from '../../components/ui/Button'
import { ArrowRightIcon } from '../../components/ui/Icons'
import { useScene } from '../../app/sceneContext'
import { letter } from '../../config/letter'
import { birthday } from '../../config/birthday'
import { vibrate } from '../../utils/utils'

const HEARTS = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='90' height='90' viewBox='0 0 90 90'%3E%3Cg fill='%23ffffff' fill-opacity='0.62'%3E%3Cpath d='M18 14c-3-4-9-1-6 4l6 6 6-6c3-5-3-8-6-4z' transform='scale(.6) translate(4 2)'/%3E%3Cpath d='M64 60c-3-4-9-1-6 4l6 6 6-6c3-5-3-8-6-4z' transform='scale(.8) translate(6 4)'/%3E%3Cpath d='M70 12c-2-3-6-1-4 2l4 4 4-4c2-3-2-5-4-2z'/%3E%3Cpath d='M30 66c-2-3-6-1-4 2l4 4 4-4c2-3-2-5-4-2z'/%3E%3C/g%3E%3C/svg%3E")`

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
            className="relative mt-7 flex min-h-0 w-full max-w-[500px] flex-1 flex-col overflow-hidden rounded-[6px]"
            style={{
              background: `${HEARTS}, repeating-linear-gradient(90deg, rgba(255,255,255,0.0) 0 15px, rgba(255,255,255,0.34) 15px 16px), linear-gradient(165deg, #E9D9F3 0%, #E2CCEE 55%, #DCC4EA 100%)`,
              boxShadow: '0 30px 60px -22px rgba(5,10,26,0.85), 0 0 0 1px rgba(255,255,255,0.35)',
              transform: 'rotate(-0.8deg)',
            }}
          >
            <div className="scroll-y selectable relative flex-1 px-6 pb-10 pt-6">
              <motion.div
                initial={{ opacity: 0, y: -10, rotate: 10 }}
                animate={{ opacity: 1, y: 0, rotate: 4 }}
                transition={{ duration: 0.9, delay: 0.2 }}
                className="mb-5 ml-auto w-[62%] rounded-[4px] px-3 py-3 text-center"
                style={{ background: `${HEARTS}, linear-gradient(160deg, #EFE2F7, #E5D2F0)`, boxShadow: '0 12px 22px -10px rgba(60,30,90,0.55), 0 0 0 1px rgba(255,255,255,0.5)' }}
              >
                <span className="block font-brush text-[24px] leading-[1.15] text-[#241A3A]">Happy Birthday</span>
                <span className="block font-brush text-[30px] leading-[1.1] text-[#8A4B9A]">{birthday.recipientName}!</span>
              </motion.div>
              {paragraphs.map((p, i) => (
                <motion.p
                  key={i}
                  initial={skipAnim ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: skipAnim ? 0.2 : 0.85, delay: skipAnim ? 0 : 0.5 + Math.min(i, 8) * 0.28 }}
                  className="mb-3.5 font-hand text-[19px] leading-[1.4] text-[#1E1632]"
                  style={{ textShadow: '0.35px 0 0 #1E1632' }}
                >
                  {p}
                </motion.p>
              ))}
              {!skipAnim && (
                <button type="button" onClick={() => setSkipAnim(true)} className="mb-2 inline-block font-hand text-[16px] text-[#6B3F86] underline decoration-[#B58AC9] underline-offset-4">
                  Reveal full letter
                </button>
              )}
              <motion.div
                initial={skipAnim ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: skipAnim ? 0 : 0.5 + Math.min(paragraphs.length, 9) * 0.28, duration: skipAnim ? 0.2 : 0.9 }}
                className="mt-6 flex items-end justify-end"
              >
                <p className="whitespace-pre-line text-right font-brush text-[26px] leading-[1.3] text-[#8A4B9A]">{letter.signature}</p>
              </motion.div>
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-9" style={{ background: 'linear-gradient(to top, #DCC4EA, rgba(220,196,234,0))' }} />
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
