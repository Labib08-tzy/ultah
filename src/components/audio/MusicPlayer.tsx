import { useAudio } from './AudioProvider'
import { Visualizer } from './Visualizer'
import { formatTime, cn } from '../../utils/utils'
import type { Track } from '../../types'
import { MuteIcon, NextIcon, PauseIcon, PlayIcon, PrevIcon, VolumeIcon } from '../ui/Icons'

interface MusicPlayerProps {
  tracks: Track[]
  /** Show previous / next buttons (playlist) */
  showNav?: boolean
  /** Hide the small round cover (when a big vinyl is shown elsewhere) */
  hideCover?: boolean
  className?: string
}

/**
 * Editorial maroon audio console on top of the global AudioProvider.
 */
export function MusicPlayer({ tracks, showNav = false, hideCover = false, className }: MusicPlayerProps) {
  const audio = useAudio()
  const current: Track = audio.track && tracks.some((t) => t.id === audio.track!.id) ? audio.track : tracks[0]
  const isCurrent = audio.track?.id === current.id
  const playing = isCurrent && audio.playing
  const loading = isCurrent && audio.loading
  const duration = isCurrent ? audio.duration : 0
  const time = isCurrent ? audio.currentTime : 0
  const pct = duration > 0 ? Math.min(100, (time / duration) * 100) : 0

  return (
    <section
      aria-label={`Music player: ${current.title}`}
      className={cn(
        'w-full rounded-2xl border border-gold/30 bg-wine/85 p-4 text-cream shadow-editorial backdrop-blur-sm',
        className,
      )}
    >
      <div className="flex items-center gap-3.5">
        {!hideCover && (
          <div className="relative h-[68px] w-[68px] shrink-0">
            <img
              src={current.artwork}
              alt={`Cover of ${current.title}`}
              width={68}
              height={68}
              draggable={false}
              className={cn('h-full w-full rounded-full border border-gold/40 object-cover shadow-lg', playing && 'anim-spin-slow')}
            />
            <span className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-wine ring-2 ring-gold/60" />
          </div>
        )}
        <div className="min-w-0 flex-1">
          <p className="truncate font-display text-[23px] font-normal leading-tight tracking-[-0.01em] text-cream">{current.title}</p>
          <p className="mt-0.5 truncate font-sans text-[13.5px] font-normal text-cream/70">{current.artist}</p>
          <p className="mt-0.5 h-4 font-sans text-[12px] text-gold/90" aria-live="polite">
            {audio.error && isCurrent ? audio.error : loading ? 'Loading audio...' : '\u00A0'}
          </p>
        </div>
      </div>

      <Visualizer playing={playing} className="mt-2 h-9 w-full text-gold" />

      <div className="mt-1">
        <input
          type="range"
          className="range"
          aria-label="Seek"
          min={0}
          max={Math.max(1, Math.floor(duration))}
          step={1}
          value={Math.floor(time)}
          disabled={!isCurrent || duration === 0}
          style={{ ['--pct' as string]: `${pct}%` }}
          onChange={(e) => audio.seek(Number(e.target.value))}
        />
        <div className="-mt-1 flex justify-between font-label text-[13px] tracking-[0.14em] tabular-nums text-cream/65">
          <span>{formatTime(time)}</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>

      <div className="mt-2 flex items-center justify-between gap-3">
        <div className="flex min-w-0 flex-1 items-center gap-1.5">
          <button
            type="button"
            aria-label={audio.muted ? 'Unmute' : 'Mute'}
            onClick={audio.toggleMute}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-cream/75 transition-colors hover:text-gold active:scale-90"
          >
            {audio.muted || audio.volume === 0 ? <MuteIcon /> : <VolumeIcon />}
          </button>
          <input
            type="range"
            className="range max-w-[92px]"
            aria-label="Volume"
            min={0}
            max={100}
            value={Math.round(audio.volume * 100)}
            style={{ ['--pct' as string]: `${Math.round(audio.volume * 100)}%` }}
            onChange={(e) => audio.setVolume(Number(e.target.value) / 100)}
          />
        </div>

        <div className="flex items-center gap-1.5">
          {showNav && (
            <button
              type="button"
              aria-label="Previous song"
              onClick={audio.prev}
              className="grid h-11 w-11 place-items-center rounded-full text-cream/85 transition-colors hover:text-gold active:scale-90"
            >
              <PrevIcon />
            </button>
          )}
          <button
            type="button"
            aria-label={playing ? 'Pause' : 'Play'}
            onClick={() => void audio.toggle(current, tracks)}
            className="grid h-14 w-14 place-items-center rounded-full border border-gold/55 bg-gradient-to-b from-[#8E4F73] to-[#14295A] text-cream shadow-[0_10px_24px_-8px_rgba(12,2,5,0.85)] transition-transform active:scale-95"
          >
            {playing ? <PauseIcon width={24} height={24} /> : <PlayIcon width={24} height={24} className="ml-0.5" />}
          </button>
          {showNav && (
            <button
              type="button"
              aria-label="Next song"
              onClick={audio.next}
              className="grid h-11 w-11 place-items-center rounded-full text-cream/85 transition-colors hover:text-gold active:scale-90"
            >
              <NextIcon />
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
