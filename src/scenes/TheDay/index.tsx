import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { SceneShell } from '../../components/layout/SceneShell'
import { Backdrop } from '../../components/layout/Backdrop'
import { Particles } from '../../components/animations/Particles'
import { CardFrame } from '../../components/ui/CardFrame'
import { HeartIcon } from '../../components/ui/Icons'
import { birthday } from '../../config/birthday'

const WEEK = ['S', 'M', 'T', 'W', 'T', 'F', 'S']

/** "The Day": editorial calendar sheet of her birthday month. */
export function TheDayScene() {
  const { year, day, cells, monthName } = useMemo(() => {
    const [y, m, d] = birthday.birthdayDate.split('-').map(Number)
    const first = new Date(y, m - 1, 1).getDay()
    const count = new Date(y, m, 0).getDate()
    const grid: (number | null)[] = [...Array(first).fill(null), ...Array.from({ length: count }, (_, i) => i + 1)]
    while (grid.length % 7) grid.push(null)
    return { year: y, day: d, cells: grid, monthName: new Date(y, m - 1, 1).toLocaleString('en-US', { month: 'long' }) }
  }, [])

  return (
    <SceneShell theme="wine" label="The Day">
      <Backdrop variant="wine" />
      <Particles count={18} color="169,214,240" mode="sparkle" />
      <div className="scroll-y relative z-10 h-full">
        <div className="mx-auto flex min-h-full w-full max-w-[440px] flex-col items-center px-5 pt-safe" style={{ paddingBottom: 'calc(max(env(safe-area-inset-bottom), 14px) + 80px)' }}>
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.9 }}
            transition={{ duration: 0.8 }}
            className="mt-5 font-label text-[13px] tracking-[0.28em] text-gold"
          >
            Chapter 02 · Save The Date
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="mt-1 text-center font-display text-[clamp(42px,11.5vw,52px)] font-normal leading-none tracking-[-0.015em] text-cream"
            style={{ textShadow: '0 8px 26px rgba(5,10,26,0.6)' }}
          >
            {birthday.texts.theDayTitle}
          </motion.h2>

          <CardFrame className="mt-14" delay={0.25}>
            <div className="px-7 pb-14 pt-[68px] text-center text-wine">
              <p className="font-accent text-[26px] font-normal leading-none tracking-[0.02em] text-rose-maroon">{birthday.recipientName}</p>
              <p className="mt-3 font-label text-[19px] tracking-[0.34em] text-maroon">
                {monthName} {year}
              </p>

              <div className="mx-auto mt-4 grid max-w-[310px] grid-cols-7 gap-y-2 border-y border-gold/30 py-3.5" role="grid" aria-label={`${monthName} ${year}`}>
                {WEEK.map((w, i) => (
                  <span key={i} className="font-label text-[14px] tracking-[0.12em] text-rose-maroon/65">{w}</span>
                ))}
                {cells.map((c, i) =>
                  c === day ? (
                    <motion.span
                      key={i}
                      initial={{ scale: 0, rotate: -24 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: 'spring', stiffness: 170, damping: 12, delay: 1.3 }}
                      className="relative mx-auto grid h-9 w-9 place-items-center rounded-full bg-maroon font-sans text-[14px] font-semibold text-cream ring-2 ring-gold/75 shadow-[0_6px_14px_-4px_rgba(11,26,58,0.65)]"
                      aria-label={`${day} ${monthName}, the birthday`}
                    >
                      {c}
                      <HeartIcon width={11} height={11} className="absolute -right-1 -top-1.5 drop-shadow" style={{ fill: '#A9D6F0', stroke: '#14295A' }} />
                    </motion.span>
                  ) : (
                    <span key={i} className="grid h-9 place-items-center font-sans text-[13.5px] font-normal tabular-nums text-wine/80">{c ?? ''}</span>
                  ),
                )}
              </div>

              <p className="mx-auto mt-5 max-w-[275px] font-sans text-[14.5px] font-medium italic leading-relaxed text-maroon">{birthday.birthdayMessage}</p>
              <p className="mt-3 flex items-center justify-center gap-2 font-sans text-[12.5px] font-normal text-rose-maroon/80">
                <HeartIcon width={12} height={12} style={{ fill: '#A9D6F0', stroke: '#8E4F73' }} /> {birthday.calendarCaption}
              </p>
            </div>
          </CardFrame>
        </div>
      </div>
    </SceneShell>
  )
}
