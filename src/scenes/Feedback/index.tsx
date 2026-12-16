import { useState } from 'react'
import { motion } from 'framer-motion'
import { SceneShell } from '../../components/layout/SceneShell'
import { Backdrop } from '../../components/layout/Backdrop'
import { WaxSeal } from '../../components/illustrations/WaxSeal'
import { Button } from '../../components/ui/Button'
import { ArrowRightIcon } from '../../components/ui/Icons'
import { useScene } from '../../app/sceneContext'
import { birthday } from '../../config/birthday'

const KEY = 'her-birthday-feedback'

function readSaved(): string {
  try {
    return localStorage.getItem(KEY) ?? ''
  } catch {
    return ''
  }
}

/** Scene 09: Rose Maroon backdrop, Warm Cream stationery card, WhatsApp / localStorage save. */
export function FeedbackScene() {
  const { goTo } = useScene()
  const [text, setText] = useState(readSaved)
  const [status, setStatus] = useState<'idle' | 'saved' | 'whatsapp'>('idle')
  const empty = text.trim().length === 0

  const save = () => {
    try {
      localStorage.setItem(KEY, text)
      setStatus('saved')
    } catch {
      setStatus('idle')
    }
  }

  const whatsapp = () => {
    const num = birthday.feedback.whatsappNumber.replace(/\D/g, '')
    const url = `https://wa.me/${num}?text=${encodeURIComponent(text.trim())}`
    window.open(url, '_blank', 'noopener,noreferrer')
    save()
    setStatus('whatsapp')
  }

  return (
    <SceneShell theme="rose" label="Your turn">
      <Backdrop variant="rose" />

      <div className="scroll-y relative z-10 h-full">
        <div className="mx-auto flex min-h-full w-full max-w-[460px] items-center px-5 pt-[72px]" style={{ paddingBottom: 'calc(max(env(safe-area-inset-bottom), 14px) + 80px)' }}>
          <motion.div
            initial={{ opacity: 0, y: 34, rotate: -1.2 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            className="paper relative w-full rounded-[14px] border border-gold/45 px-6 pb-7 pt-12 text-center shadow-[0_30px_60px_-20px_rgba(5,10,26,0.8)]"
          >
            <div aria-hidden className="pointer-events-none absolute inset-[8px] rounded-[8px] border border-gold/30" />
            <WaxSeal size={62} tone="gold" className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2" />
            <span className="font-label text-[12px] tracking-[0.28em] text-gold">Your Reply</span>
            <h2 className="mt-1 font-display text-[38px] font-normal leading-[1.06] tracking-[-0.015em] text-wine">{birthday.texts.feedbackTitle}</h2>
            <p className="mt-1.5 font-sans text-[14px] font-normal italic text-rose-maroon">{birthday.texts.feedbackSubtitle}</p>

            <label htmlFor="fb" className="sr-only">Your message</label>
            <textarea
              id="fb"
              value={text}
              maxLength={birthday.feedback.maxLength}
              onChange={(e) => { setText(e.target.value); setStatus('idle') }}
              placeholder="Write what you feel here..."
              rows={6}
              className="selectable relative z-10 mt-5 w-full resize-none rounded-lg border border-maroon/25 bg-[#FAF4EA]/85 p-4 font-sans text-[14.5px] font-normal leading-[1.65] text-wine outline-none transition-colors placeholder:text-rose-maroon/45 focus:border-gold"
            />

            <div className="relative z-10 mt-4 flex flex-col gap-2.5">
              <Button variant="primary" size="lg" disabled={empty} onClick={whatsapp} className="w-full">
                Send via WhatsApp
              </Button>
              <button
                type="button"
                disabled={empty}
                onClick={save}
                className="min-h-[48px] rounded-full border border-maroon/35 px-6 font-sans text-[14px] font-medium text-maroon transition-colors hover:border-maroon/65 disabled:opacity-40 active:scale-95"
              >
                Save on this phone only
              </button>
            </div>

            <p className="mt-4 min-h-[20px] font-sans text-[12.5px] font-medium text-maroon/85" aria-live="polite">
              {status === 'saved' && 'Saved on this phone. Nobody else can see it.'}
              {status === 'whatsapp' && 'WhatsApp should have opened. Press send there to deliver it.'}
            </p>
            <p className="mt-1 font-sans text-[11.5px] leading-snug text-wine/55">
              Nothing is sent to a server. WhatsApp opens with your message ready, or it stays on this device.
            </p>

            <button type="button" onClick={() => goTo('closing')} className="relative z-10 mx-auto mt-5 inline-flex min-h-[44px] items-center gap-2 border-b border-gold/50 px-2 font-sans text-[14.5px] font-medium text-maroon transition-colors hover:border-maroon active:opacity-60">
              Finish <ArrowRightIcon width={16} height={16} />
            </button>
          </motion.div>
        </div>
      </div>
    </SceneShell>
  )
}
