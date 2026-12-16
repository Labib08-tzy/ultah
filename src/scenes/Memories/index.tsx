import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { SceneShell } from '../../components/layout/SceneShell'
import { Backdrop } from '../../components/layout/Backdrop'
import { Particles } from '../../components/animations/Particles'
import { Snowflake, IceDivider } from '../../components/scrapbook/IceDecor'
import { PolaroidPhoto } from '../../components/scrapbook/PolaroidPhoto'
import { PhotoLightbox } from '../../components/scrapbook/PhotoLightbox'
import { RunningChibi } from '../../components/characters/RunningChibi'
import { HeartIcon, SparkleIcon } from '../../components/ui/Icons'
import { TapSparkleLayer, type SparkleBurst } from './MemoriesAtmosphere'
import { memories } from '../../config/memories'
import { birthday } from '../../config/birthday'
import { useDeviceTier } from '../../hooks/useDeviceTier'
import { vibrate } from '../../utils/utils'

/** Scene 07: Frozen Ice Blue scrapbook gallery — real photos, original aspect ratios. */
export function MemoriesScene() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const tier = useDeviceTier()
  const [openId, setOpenId] = useState<string | null>(null)
  const [zoom, setZoom] = useState<{ id: string; rect: DOMRect } | null>(null)
  const [dateOpen, setDateOpen] = useState(false)
  const [bursts, setBursts] = useState<SparkleBurst[]>([])
  const burstSeq = useRef(0)
  const timers = useRef<number[]>([])

  useEffect(() => () => timers.current.forEach(window.clearTimeout), [])

  const spawnSparkle = useCallback((x: number, y: number) => {
    const id = ++burstSeq.current
    setBursts((prev) => [...prev.slice(-3), { id, x, y }])
    const t = window.setTimeout(() => {
      setBursts((prev) => prev.filter((b) => b.id !== id))
    }, 860)
    timers.current.push(t)
  }, [])

  const handleBackgroundTap = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement | null
    if (!target) return
    // Preserve Polaroids, buttons, and interactive badges without extra interference
    if (target.closest('button, a, article, [data-no-sparkle]')) return
    spawnSparkle(e.clientX, e.clientY)
  }

  const handleSpecialDateTap = (e: React.MouseEvent<HTMLButtonElement>) => {
    vibrate(10)
    setDateOpen((v) => !v)
    const rect = e.currentTarget.getBoundingClientRect()
    spawnSparkle(rect.left + rect.width / 2, rect.top + rect.height / 2)
  }

  return (
    <SceneShell theme="maroon" label="Photo memories">
      <Backdrop variant="maroon" faded />
      <Particles count={tier === 'low' ? 10 : 22} color="255,255,255" mode="sparkle" />
      <TapSparkleLayer bursts={bursts} />

      <div ref={scrollRef} onClick={handleBackgroundTap} className="scroll-y relative z-10 h-full">
        <div
          className="mx-auto flex w-full max-w-[460px] flex-col px-5 pt-safe"
          style={{ paddingBottom: 'calc(max(env(safe-area-inset-bottom), 14px) + 124px)' }}
        >
          <motion.header
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95 }}
            className="relative mt-4 rounded-[24px] border border-white/20 bg-[#0B1A3A]/80 px-4 pb-6 pt-8 text-center mb-7 backdrop-blur-md"
          >
            <motion.button
              type="button"
              aria-label="Sparkle header ornament"
              onClick={(e) => {
                vibrate(8)
                const rect = e.currentTarget.getBoundingClientRect()
                spawnSparkle(rect.left + rect.width / 2, rect.top + rect.height / 2)
              }}
              whileHover={{ scale: 1.2, rotate: 20 }}
              whileTap={{ scale: 0.88 }}
              className="absolute left-2 top-6 grid h-9 w-9 place-items-center rounded-full"
            >
              <Snowflake size={24} color="#8FC4E3" opacity={0.85} rotate={14} />
            </motion.button>

            <motion.button
              type="button"
              aria-label="Sparkle corner ornament"
              onClick={(e) => {
                vibrate(8)
                const rect = e.currentTarget.getBoundingClientRect()
                spawnSparkle(rect.left + rect.width / 2, rect.top + rect.height / 2)
              }}
              whileHover={{ scale: 1.2, rotate: -20 }}
              whileTap={{ scale: 0.88 }}
              className="absolute right-4 top-14 grid h-8 w-8 place-items-center rounded-full"
            >
              <Snowflake size={18} color="#456B91" opacity={0.5} rotate={-10} />
            </motion.button>

            <span className="font-label text-[13px] tracking-[0.28em] text-gold">Throwback</span>
            <h2 className="mt-1.5 font-display text-[clamp(42px,11.5vw,52px)] font-normal leading-none tracking-[-0.015em] text-cream">
              {birthday.texts.memoriesTitle}
            </h2>
            <p className="mt-2.5 font-sans text-[14px] font-normal text-cream/85">{birthday.texts.memoriesSub}</p>

            {/* Special Date: 20 Desember */}
            <div className="mt-4 flex flex-col items-center">
              <motion.button
                type="button"
                onClick={handleSpecialDateTap}
                aria-expanded={dateOpen}
                aria-label={`Special date ${birthday.texts.memoriesSpecialDate}`}
                whileHover={{ y: -1, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="group relative inline-flex items-center gap-2.5 rounded-full border border-[#8FC4E3]/70 bg-[#F8FCFF]/95 px-4 py-1.5 shadow-[0_12px_24px_-14px_rgba(47,76,110,0.4)] transition-colors hover:border-[#6FA8CE]"
              >
                <SparkleIcon width={13} height={13} className="text-[#6FA8CE] transition-transform duration-300 group-hover:rotate-12" />
                <span className="font-label text-[11px] tracking-[0.24em] text-[#456B91]/85">Special Date</span>
                <span className="h-3 w-px bg-[#8FC4E3]/70" aria-hidden />
                <span className="font-display text-[19px] font-normal leading-none tracking-[-0.01em] text-[#2F4C6E]">
                  {birthday.texts.memoriesSpecialDate}
                </span>
                <HeartIcon width={11} height={11} className="text-[#6FA8CE]" />
              </motion.button>

              <AnimatePresence>
                {dateOpen && (
                  <motion.p
                    initial={{ opacity: 0, height: 0, y: -4 }}
                    animate={{ opacity: 1, height: 'auto', y: 0 }}
                    exit={{ opacity: 0, height: 0, y: -4 }}
                    transition={{ duration: 0.28 }}
                    className="mt-2 max-w-[280px] overflow-hidden font-sans text-[12px] italic leading-relaxed text-cream/85"
                  >
                    {birthday.texts.memoriesDateNote}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            <IceDivider className="mt-5" color="#8FC4E3" />
          </motion.header>

          <div className="flex flex-col gap-9 pb-4">
            {memories.map((m, i) => {
              const fromLeft = i % 2 === 0
              return (
                <div key={m.id} className="relative flex flex-col">
                  {/* Interactive floating charm tucked into the open editorial margin beside each staggered polaroid */}
                  <motion.button
                    type="button"
                    aria-label="Sparkle memory charm"
                    onClick={(e) => {
                      vibrate(8)
                      const rect = e.currentTarget.getBoundingClientRect()
                      spawnSparkle(rect.left + rect.width / 2, rect.top + rect.height / 2)
                    }}
                    whileHover={{ scale: 1.28, rotate: 18 }}
                    whileTap={{ scale: 0.85 }}
                    className="mem-float absolute top-1/2 z-[1] grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full text-[#8FC4E3] transition-colors hover:text-[#6FA8CE]"
                    style={{
                      [fromLeft ? 'right' : 'left']: '2%',
                      animationDelay: `${-i * 1.4}s`,
                    }}
                  >
                    {i % 2 === 0 ? (
                      <SparkleIcon width={14} height={14} />
                    ) : (
                      <HeartIcon width={12} height={12} className="text-[#8FC4E3]" />
                    )}
                  </motion.button>

                  <PolaroidPhoto
                    memory={m}
                    index={i}
                    scrollRoot={scrollRef}
                    onOpen={(mm, rect) => {
                      setZoom(rect ? { id: mm.id, rect } : null)
                      setOpenId(mm.id)
                    }}
                  />
                </div>
              )
            })}
          </div>

          <div className="mt-8 flex flex-col items-center gap-2.5 rounded-[20px] bg-[#0B1A3A]/80 py-4 text-center">
            <IceDivider color="#8FC4E3" />
            <p className="font-label text-[12.5px] tracking-[0.28em] text-cream/85">
              {birthday.texts.memoriesSpecialDate} · Forever in Our Story
            </p>
          </div>
        </div>
      </div>

      {/* Looping interactive running chibi companion above bottom navigation */}
      <RunningChibi />

      <PhotoLightbox tone="blue" memories={memories} openId={openId} onChange={setOpenId} zoom={zoom} />
    </SceneShell>
  )
}
