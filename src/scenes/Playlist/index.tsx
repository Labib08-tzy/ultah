import { motion } from 'framer-motion'
import { SceneShell } from '../../components/layout/SceneShell'
import { Backdrop } from '../../components/layout/Backdrop'
import { Particles } from '../../components/animations/Particles'
import { MusicPlayer } from '../../components/audio/MusicPlayer'
import { useAudio } from '../../components/audio/AudioProvider'
import { Vinyl } from './Vinyl'
import { playlist, birthdaySong } from '../../config/playlist'
import { birthday } from '../../config/birthday'
import type { Track } from '../../types'
import { cn } from '../../utils/utils'

/** Stable row component (defined outside the scene so it never remounts when the playing song changes). */
function Row({ t, i, q, label }: { t: Track; i: number; q: Track[]; label?: string }) {
  const audio = useAudio()
  const active = audio.track?.id === t.id
  return (
    <motion.li initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.55, delay: 0.55 + i * 0.07 }}>
      <button
        type="button"
        onClick={() => void audio.toggle(t, q)}
        aria-current={active ? 'true' : undefined}
        aria-label={`${active && audio.playing ? 'Pause' : 'Play'} ${t.title} by ${t.artist}`}
        className={cn(
          'flex min-h-[62px] w-full items-center gap-3.5 rounded-xl border px-3.5 py-2 text-left transition-all active:scale-[0.99]',
          active
            ? 'border-gold/65 bg-wine/90 shadow-[0_10px_24px_-12px_rgba(5,10,26,0.7)]'
            : 'border-gold/15 bg-wine/45 hover:border-gold/35 hover:bg-wine/65',
        )}
      >
        <img src={t.artwork} alt="" width={46} height={46} loading="lazy" draggable={false} className="h-[46px] w-[46px] shrink-0 rounded-md border border-gold/25 object-cover" />
        <span className="min-w-0 flex-1">
          {label && <span className="block font-label text-[11px] tracking-[0.24em] text-gold">{label}</span>}
          <span className="block truncate font-display text-[20px] font-normal leading-tight tracking-[-0.01em] text-cream">{t.title}</span>
          <span className="mt-0.5 block truncate font-sans text-[12.5px] font-normal text-cream/70">{t.artist}</span>
        </span>
        <span className="grid w-8 shrink-0 place-items-center" aria-hidden>
          {active && audio.playing ? (
            <span className="flex h-4 items-end gap-[3px]">
              {[0, 0.25, 0.5].map((d) => (
                <span key={d} className="w-[3px] origin-bottom rounded-full bg-gold" style={{ height: '100%', animation: `eq 0.9s ease-in-out ${d}s infinite` }} />
              ))}
            </span>
          ) : active ? (
            <span className="h-2 w-2 rounded-full bg-gold" />
          ) : (
            <span className="font-label text-[15px] tracking-[0.14em] text-gold/65">{label ? '♥' : String(i + 1).padStart(2, '0')}</span>
          )}
        </span>
      </button>
    </motion.li>
  )
}

/** Playlist: Rose Maroon listening lounge, spinning vinyl with gold tonearm, tracklist + birthday track. */
export function PlaylistScene() {
  const audio = useAudio()
  const special = audio.track?.id === birthdaySong.id
  const inList = !!audio.track && playlist.some((t) => t.id === audio.track!.id)
  const queue = special ? [birthdaySong] : playlist
  const current = special ? birthdaySong : inList ? audio.track! : playlist[0]
  const spinning = (special || inList) && audio.playing

  return (
    <SceneShell theme="rose" label="Playlist">
      <Backdrop variant="rose" />
      <Particles count={16} color="169,214,240" mode="sparkle" />
      <div className="scroll-y relative z-10 h-full">
        <div className="mx-auto flex w-full max-w-[460px] flex-col items-stretch px-gutter pt-safe" style={{ paddingBottom: 'calc(max(env(safe-area-inset-bottom), 14px) + 84px)' }}>
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }} className="pt-6 text-center">
            <span className="font-label text-[13px] tracking-[0.28em] text-gold">Chapter 03 · Soundtrack</span>
            <h2 className="mt-1 font-display text-[clamp(38px,11vw,48px)] font-normal leading-none tracking-[-0.015em] text-cream" style={{ textShadow: '0 6px 24px rgba(5,10,26,0.55)' }}>
              {birthday.texts.playlistTitle}
            </h2>
            <p className="mt-2 font-sans text-[14px] font-light text-cream/85">{birthday.texts.playlistSub}</p>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: 0.15 }} className="mt-6">
            <Vinyl cover={current.artwork} playing={spinning} />
          </motion.div>

          {/* fixed-height slot: only the text inside changes, the layout below never moves */}
          <div className="mx-auto mt-4 flex min-h-[44px] max-w-[340px] items-start justify-center">
            <motion.p
              key={current.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.9 }}
              transition={{ duration: 0.4 }}
              className="text-center font-sans text-[13px] italic leading-relaxed text-cream/85"
            >
              {current.note ? `“${current.note}”` : '\u00A0'}
            </motion.p>
          </div>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.85, delay: 0.4 }} className="mt-4">
            <MusicPlayer tracks={queue} showNav hideCover />
          </motion.div>

          <ul className="mt-5 flex flex-col gap-2" aria-label="Songs">
            {playlist.map((t, i) => (
              <Row key={t.id} t={t} i={i} q={playlist} />
            ))}
          </ul>

          <div className="mb-2.5 mt-6 flex items-center justify-center gap-3">
            <span className="h-px w-12 bg-gold/40" />
            <p className="font-label text-[13px] tracking-[0.26em] text-gold">Special Birthday Song</p>
            <span className="h-px w-12 bg-gold/40" />
          </div>
          <ul className="flex flex-col gap-2" aria-label="Birthday song">
            <Row t={birthdaySong} i={playlist.length} q={[birthdaySong]} label="For your birthday" />
          </ul>
        </div>
      </div>
    </SceneShell>
  )
}
