import { useRef } from 'react'
import { motion } from 'framer-motion'
import type { Memory } from '../../types'
import { Tape } from './Tape'

interface PolaroidPhotoProps {
  memory: Memory
  index: number
  scrollRoot: React.RefObject<HTMLElement>
  onOpen: (m: Memory, from: DOMRect | null) => void
}

/**
 * Editorial memory print: preserves original photo aspect ratio (never cropped),
 * framed in icy white with a blue hairline.
 */
export function PolaroidPhoto({ memory: m, index, scrollRoot, onOpen }: PolaroidPhotoProps) {
  const photoRef = useRef<HTMLDivElement>(null)
  const fromLeft = index % 2 === 0
  const ratio = m.width && m.height ? `${m.width} / ${m.height}` : undefined
  const tilt = m.rotation ?? (fromLeft ? -2 : 2)
  const num = String(index + 1).padStart(2, '0')

  return (
    <motion.article
      initial={{ opacity: 0, y: 40, x: fromLeft ? -20 : 20, rotate: tilt * 2.2 }}
      whileInView={{ opacity: 1, y: 0, x: 0, rotate: tilt }}
      viewport={{ root: scrollRoot, once: true, amount: 0.15 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: Math.min(index, 1) * 0.08 }}
      whileHover={{ rotate: 0, scale: 1.02, transition: { duration: 0.25 } }}
      className="relative"
      style={{
        width: 'min(78%, 310px)',
        alignSelf: fromLeft ? 'flex-start' : 'flex-end',
        marginLeft: fromLeft ? '2%' : 0,
        marginRight: fromLeft ? 0 : '2%',
      }}
    >
      <Tape tone={m.tape ?? 'ice'} rotate={fromLeft ? -5 : 5} className="absolute left-1/2 top-[-11px] z-10 -translate-x-1/2" />
      <div
        className="rounded-[4px] border border-[#8FC4E3]/55 bg-[#F8FCFF] p-[11px] pb-2.5"
        style={{
          boxShadow: '0 20px 36px -18px rgba(47,76,110,0.38), 0 2px 6px rgba(47,76,110,0.12)',
        }}
      >
        <div ref={photoRef} className="overflow-hidden border border-[#456B91]/10 bg-[#D9F0FA]" style={{ aspectRatio: ratio }}>
          <img
            src={m.src}
            alt={m.alt}
            width={m.width}
            height={m.height}
            loading={index < 2 ? 'eager' : 'lazy'}
            decoding="async"
            draggable={false}
            className="block h-auto w-full"
            style={{ objectPosition: m.focalPosition }}
          />
        </div>
        <button
          type="button"
          onClick={() => onOpen(m, photoRef.current?.getBoundingClientRect() ?? null)}
          aria-label={`Open the story: ${m.title}`}
          className="mt-2.5 w-full rounded px-1 py-1.5 text-left transition-colors active:bg-[#D9F0FA]"
        >
          <span className="flex items-baseline justify-between gap-2">
            <span className="block font-display text-[21px] font-normal leading-tight tracking-[-0.01em] text-[#2F4C6E]">{m.title}</span>
            <span className="shrink-0 font-label text-[13px] tracking-[0.16em] text-[#6FA8CE]">{num}</span>
          </span>
          <span className="mt-1 line-clamp-2 block font-sans text-[12.5px] font-normal leading-relaxed text-[#456B91]/90">{m.caption}</span>
          <span className="mt-2 flex items-center gap-1.5 font-label text-[13px] tracking-[0.2em] text-[#456B91]">
            Read story
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </span>
        </button>
      </div>
    </motion.article>
  )
}
