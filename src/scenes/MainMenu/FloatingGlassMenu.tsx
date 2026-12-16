import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { useScene } from '../../app/sceneContext'
import { birthday } from '../../config/birthday'
import type { SceneId } from '../../types'
import { vibrate } from '../../utils/utils'

const stroke = { fill: 'none', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round' } as const
const Ico = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 48 48" width="34" height="34" aria-hidden focusable="false">{children}</svg>
)

interface Item { id: SceneId; num: string; label: string; sub: string; icon: ReactNode; pink?: boolean }

const ITEMS: Item[] = [
  { id: 'memories', num: '01', label: 'Memories', sub: 'Our photo album', icon: (
    <Ico><rect x="8" y="12" width="26" height="28" rx="3" {...stroke} stroke="#CBE9F8" /><rect x="14" y="8" width="26" height="28" rx="3" {...stroke} stroke="#F2B8C6" fill="rgba(242,184,198,0.12)" /><circle cx="22" cy="19" r="3" fill="#F2B8C6" /><path d="M16 32l7-7 5 5 4-4 6 6" {...stroke} stroke="#F2B8C6" /></Ico>) },
  { id: 'theday', num: '02', label: 'The Day', sub: 'Marked just for us', pink: true, icon: (
    <Ico><rect x="7" y="10" width="34" height="31" rx="5" {...stroke} stroke="#CBE9F8" /><path d="M7 19h34M15 6v7M33 6v7" {...stroke} stroke="#CBE9F8" /><path d="M24 35c-6-4-7.5-7.5-5.5-9.5 1.8-1.8 4.3-.8 5.5 1 1.2-1.8 3.7-2.8 5.5-1 2 2 .5 5.5-5.5 9.5z" fill="#F2B8C6" /></Ico>) },
  { id: 'playlist', num: '03', label: 'Playlist', sub: 'Songs like us', icon: (
    <Ico><path d="M18 34V12l20-4v22" {...stroke} stroke="#CBE9F8" /><ellipse cx="13.5" cy="34" rx="5.5" ry="4.4" fill="#F2B8C6" /><ellipse cx="33.5" cy="30" rx="5.5" ry="4.4" fill="#F2B8C6" /></Ico>) },
  { id: 'gift', num: '04', label: 'Gift', sub: 'Unwrap & bloom', pink: true, icon: (
    <Ico><rect x="8" y="20" width="32" height="21" rx="2.5" {...stroke} stroke="#CBE9F8" /><rect x="6" y="14" width="36" height="8" rx="2.5" {...stroke} stroke="#CBE9F8" /><path d="M24 14v27" {...stroke} stroke="#F2B8C6" /><path d="M24 14c-6-9-14-3-9 0 2 1.5 6 1 9 0zM24 14c6-9 14-3 9 0-2 1.5-6 1-9 0z" {...stroke} stroke="#F2B8C6" /></Ico>) },
]

/** Centered premium glass panel. It never moves with the photo wall (only a gentle CSS float). */
export function FloatingGlassMenu() {
  const { goTo } = useScene()
  return (
    <motion.div
      initial={{ opacity: 0, y: 28, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 1.1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 w-full max-w-[400px]"
    >
      <div className="hp-float">
        <div className="hp-glass">
          <span className="hp-glass-shine" aria-hidden />
          <span className="block text-center font-label text-[12.5px] tracking-[0.3em] text-[#CBE9F8]">Curated Chapters</span>
          <h1 className="mt-1.5 text-center font-display text-[clamp(32px,9.4vw,44px)] font-normal leading-[1.04] tracking-[-0.015em] text-white" style={{ textShadow: '0 6px 24px rgba(6,14,34,0.6)' }}>
            {birthday.texts.menuTitle}
          </h1>
          <p className="mt-2 text-center font-sans text-[13.5px] font-light tracking-[0.03em] text-white/80">{birthday.texts.menuSubtitle}</p>

          <div className="mt-5 grid grid-cols-2 gap-2.5">
            {ITEMS.map((it, i) => (
              <motion.button
                key={it.id}
                type="button"
                onClick={() => { vibrate(10); goTo(it.id) }}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.7 + i * 0.09, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.96 }}
                className={`hp-item ${it.pink ? 'hp-item-pink' : ''}`}
              >
                <span className="flex w-full items-start justify-between">
                  <span className="font-label text-[13px] tracking-[0.2em] text-white/70">{it.num}</span>
                  {it.icon}
                </span>
                <span className="mt-3 block">
                  <span className="block font-display text-[21px] leading-none tracking-[-0.01em] text-white">{it.label}</span>
                  <span className="mt-1 block font-sans text-[11.5px] font-light text-white/70">{it.sub}</span>
                </span>
              </motion.button>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-6 font-sans text-[13px] text-white/85">
            <button type="button" onClick={() => goTo('letter')} className="min-h-[42px] border-b border-white/25 px-1 transition-colors hover:border-[#F2B8C6] hover:text-white active:opacity-60">A letter for you</button>
            <button type="button" onClick={() => goTo('feedback')} className="min-h-[42px] border-b border-white/25 px-1 transition-colors hover:border-[#CBE9F8] hover:text-white active:opacity-60">Tell me what you feel</button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
