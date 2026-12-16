import { AnimatePresence, motion } from 'framer-motion'
import { useAudio } from './AudioProvider'
import { MuteIcon, VolumeIcon } from '../ui/Icons'

/** Floating global mute button, visible once music has been started. */
export function AudioDock() {
  const { track, playing, muted, toggleMute } = useAudio()
  return (
    <AnimatePresence>
      {track && (
        <motion.button
          key="dock"
          type="button"
          aria-label={muted ? 'Unmute music' : 'Mute music'}
          aria-pressed={muted}
          onClick={toggleMute}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.6 }}
          whileTap={{ scale: 0.9 }}
          className="fixed right-3.5 z-[70] grid h-11 w-11 place-items-center rounded-full border border-gold/45 bg-wine/85 text-cream shadow-[0_10px_24px_-8px_rgba(12,2,5,0.85)] backdrop-blur-sm transition-colors hover:border-gold"
          style={{ top: 'max(env(safe-area-inset-top), 12px)' }}
        >
          {muted ? <MuteIcon width={19} height={19} /> : <VolumeIcon width={19} height={19} />}
          {playing && !muted && (
            <span className="absolute inset-0 rounded-full border border-gold/60" style={{ animation: 'pulse-ring 2.2s ease-out infinite' }} />
          )}
        </motion.button>
      )}
    </AnimatePresence>
  )
}
