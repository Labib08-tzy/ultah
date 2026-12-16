import { useEffect, useLayoutEffect, useRef } from 'react'
import { AnimatePresence, animate, motion } from 'framer-motion'
import type { Memory } from '../../types'
import { formatDate } from '../../utils/utils'
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from '../ui/Icons'

interface PhotoLightboxProps {
  memories: Memory[]
  openId: string | null
  onChange: (id: string | null) => void
  /** The pressed polaroid's photo: the first photo zooms out of this rectangle */
  zoom: { id: string; rect: DOMRect } | null
  /** 'blue' = Frozen Ice Blue (Memories); default = warm cream */
  tone?: 'cream' | 'blue'
}

/** Editorial lightbox: zooms out of the pressed print and reveals the story behind it. */
export function PhotoLightbox({ memories, openId, onChange, zoom, tone = 'cream' }: PhotoLightboxProps) {
  const blue = tone === 'blue'
  const idx = memories.findIndex((m) => m.id === openId)
  const m = idx >= 0 ? memories[idx] : null
  const closeRef = useRef<HTMLButtonElement>(null)
  const photoRef = useRef<HTMLDivElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const go = useRef((_d: number) => {})
  const close = useRef(() => {})
  go.current = (d: number) => {
    if (idx < 0) return
    onChange(memories[(idx + d + memories.length) % memories.length].id)
  }
  close.current = () => onChange(null)

  useLayoutEffect(() => {
    const el = photoRef.current
    if (!el || !m || !zoom || zoom.id !== m.id) return
    const to = el.getBoundingClientRect()
    if (!to.width || !zoom.rect.width) return
    const s = zoom.rect.width / to.width
    el.style.transformOrigin = '0 0'
    const c = animate(
      el,
      { x: [zoom.rect.left - to.left, 0], y: [zoom.rect.top - to.top, 0], scale: [s, 1] },
      { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    )
    return () => c.stop()
  }, [m?.id, zoom])

  useEffect(() => {
    if (!m) return
    const prevFocus = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close.current()
      else if (e.key === 'ArrowRight') go.current(1)
      else if (e.key === 'ArrowLeft') go.current(-1)
      else if (e.key === 'Tab' && panelRef.current) {
        const f = Array.from(panelRef.current.querySelectorAll<HTMLElement>('button'))
        if (!f.length) return
        const first = f[0]
        const last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      prevFocus?.focus?.()
    }
  }, [m?.id !== undefined])

  return (
    <AnimatePresence>
      {m && (
        <motion.div
          key="lb"
          role="dialog"
          aria-modal="true"
          aria-label={m.title}
          className="absolute inset-0 z-[60] flex items-center justify-center px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className={`absolute inset-0 ${blue ? 'bg-[#2F4C6E]/60' : 'bg-[#0B1A3A]/75'} backdrop-blur-[4px]`} onClick={() => close.current()} />
          <div
            ref={panelRef}
            className={`relative flex max-h-[92%] w-full max-w-[410px] flex-col rounded-[8px] border p-3.5 ${blue ? 'border-[#8FC4E3]/70 bg-[#F8FCFF] shadow-[0_36px_72px_-20px_rgba(20,40,70,0.7)]' : 'border-[#A9D6F0]/45 bg-[#F6FBFE] shadow-[0_36px_72px_-20px_rgba(5,10,26,0.8)]'}`}
          >
            <motion.div
              key={m.id}
              ref={photoRef}
              className={`shrink overflow-hidden border ${blue ? 'border-[#456B91]/10 bg-[#D9F0FA]' : 'border-[#14295A]/10 bg-[#D3E7F4]'}`}
              style={{
                aspectRatio: m.width && m.height ? `${m.width} / ${m.height}` : undefined,
                maxHeight: '46vh',
                alignSelf: 'center',
                maxWidth: '100%',
              }}
            >
              <img src={m.src} alt={m.alt} draggable={false} className="block h-full w-full object-contain" style={{ objectPosition: m.focalPosition }} />
            </motion.div>
            <motion.div
              key={`t-${m.id}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.45 }}
              className="scroll-y selectable mt-3.5 min-h-0 flex-1 px-1 pb-1"
            >
              <h3 className={`font-display text-[26px] font-normal leading-tight tracking-[-0.01em] ${blue ? 'text-[#2F4C6E]' : 'text-wine'}`}>{m.title}</h3>
              {m.date && <p className={`mt-1 font-label text-[13px] tracking-[0.22em] ${blue ? 'text-[#6FA8CE]' : 'text-gold'}`}>{formatDate(m.date)}</p>}
              <p className={`mt-2 font-sans text-[14px] font-medium italic leading-relaxed ${blue ? 'text-[#456B91]' : 'text-maroon'}`}>{m.caption}</p>
              {m.description && <p className={`mt-2.5 font-sans text-[13.5px] font-normal leading-[1.7] ${blue ? 'text-[#2F4C6E]/80' : 'text-wine/80'}`}>{m.description}</p>}
            </motion.div>
            <div className={`mt-3 flex items-center justify-between border-t ${blue ? 'border-[#8FC4E3]/40' : 'border-[#A9D6F0]/25'} pt-2`}>
              <button type="button" aria-label="Previous photo" onClick={() => go.current(-1)} className={`grid h-11 w-11 place-items-center rounded-full transition-colors active:scale-90 ${blue ? 'text-[#456B91] hover:bg-[#D9F0FA]' : 'text-maroon hover:bg-[#EAF4FB]'}`}>
                <ChevronLeftIcon />
              </button>
              <span className={`font-label text-[15px] tabular-nums tracking-[0.22em] ${blue ? 'text-[#456B91]' : 'text-rose-maroon'}`}>{idx + 1} / {memories.length}</span>
              <button type="button" aria-label="Next photo" onClick={() => go.current(1)} className={`grid h-11 w-11 place-items-center rounded-full transition-colors active:scale-90 ${blue ? 'text-[#456B91] hover:bg-[#D9F0FA]' : 'text-maroon hover:bg-[#EAF4FB]'}`}>
                <ChevronRightIcon />
              </button>
            </div>
            <button
              ref={closeRef}
              type="button"
              aria-label="Close"
              onClick={() => close.current()}
              className={`absolute -right-2.5 -top-2.5 grid h-10 w-10 place-items-center rounded-full border shadow-lg ${blue ? 'border-[#8FC4E3] bg-[#456B91] text-white' : 'border-gold/50 bg-wine text-cream'} active:scale-90`}
            >
              <CloseIcon width={18} height={18} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
