import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import type { Track } from '../../types'

interface AudioState {
  track: Track | null
  playing: boolean
  loading: boolean
  currentTime: number
  duration: number
  volume: number
  muted: boolean
  error: string | null
}

interface AudioApi extends AudioState {
  queue: Track[]
  /** Start (or resume) a track. Passing a queue enables next/previous. */
  play: (track: Track, queue?: Track[]) => Promise<void>
  /** Play/pause. If `track` differs from the current one it is started. */
  toggle: (track?: Track, queue?: Track[]) => Promise<void>
  pause: () => void
  next: () => void
  prev: () => void
  seek: (seconds: number) => void
  setVolume: (v: number) => void
  toggleMute: () => void
  getAnalyser: () => AnalyserNode | null
}

const AudioContextValue = createContext<AudioApi | null>(null)

/**
 * ONE audio element for the whole site. Starting any track stops the previous
 * one, music keeps playing across scenes and nothing autoplays (every `play`
 * is triggered by a tap).
 */
export function AudioProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const ctxRef = useRef<AudioContext | null>(null)
  const gainRef = useRef<GainNode | null>(null)
  const analyserRef = useRef<AnalyserNode | null>(null)
  const queueRef = useRef<Track[]>([])
  /** The looping main song; it comes back whenever another song is paused or ends. */
  const mainRef = useRef<{ track: Track; pos: number } | null>(null)
  const switchingRef = useRef(false)

  const [state, setState] = useState<AudioState>({
    track: null,
    playing: false,
    loading: false,
    currentTime: 0,
    duration: 0,
    volume: 0.8,
    muted: false,
    error: null,
  })
  const [queue, setQueue] = useState<Track[]>([])
  const stateRef = useRef(state)
  stateRef.current = state

  const patch = useCallback((p: Partial<AudioState>) => setState((s) => ({ ...s, ...p })), [])

  const getAudio = useCallback(() => {
    if (!audioRef.current) {
      const a = new Audio()
      a.preload = 'metadata'
      a.setAttribute('playsinline', '')
      audioRef.current = a
    }
    return audioRef.current
  }, [])

  /** Web Audio graph (analyser for the visualizer + gain for volume on iOS). Needs a user gesture. */
  const ensureGraph = useCallback(() => {
    if (ctxRef.current) return
    const audio = getAudio()
    try {
      const AC: typeof AudioContext | undefined =
        window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
      if (!AC) return
      const ctx = new AC()
      const source = ctx.createMediaElementSource(audio)
      const gain = ctx.createGain()
      const analyser = ctx.createAnalyser()
      analyser.fftSize = 128
      analyser.smoothingTimeConstant = 0.82
      gain.gain.value = stateRef.current.volume
      source.connect(gain)
      gain.connect(analyser)
      analyser.connect(ctx.destination)
      ctxRef.current = ctx
      gainRef.current = gain
      analyserRef.current = analyser
      audio.volume = 1 // volume is now controlled by the gain node
    } catch {
      ctxRef.current = null
    }
  }, [getAudio])

  // ---- wire up element events once ----
  useEffect(() => {
    const audio = getAudio()
    const onTime = () => patch({ currentTime: audio.currentTime })
    const onMeta = () => patch({ duration: Number.isFinite(audio.duration) ? audio.duration : 0 })
    const onWaiting = () => patch({ loading: true })
    const onCanPlay = () => patch({ loading: false })
    const onPlaying = () => patch({ playing: true, loading: false, error: null })
    const onPause = () => {
      patch({ playing: false })
      const cur = stateRef.current.track
      const main = mainRef.current
      if (switchingRef.current || !main || !cur || cur.id === main.track.id) return
      if (audio.ended && queueRef.current.length > 1) return // playlist moves on by itself
      // another song was paused (or finished): bring the main song back
      void startTrack(main.track)
    }
    const onError = () => patch({ playing: false, loading: false, error: 'Audio file not found. Add it to the folder shown in src/config/playlist.ts.' })
    const onEnded = () => {
      const q = queueRef.current
      const cur = stateRef.current.track
      if (q.length > 1 && cur) {
        const i = q.findIndex((t) => t.id === cur.id)
        void startTrack(q[(i + 1) % q.length])
      } else {
        patch({ playing: false, currentTime: 0 })
      }
    }
    audio.addEventListener('timeupdate', onTime)
    audio.addEventListener('loadedmetadata', onMeta)
    audio.addEventListener('durationchange', onMeta)
    audio.addEventListener('waiting', onWaiting)
    audio.addEventListener('canplay', onCanPlay)
    audio.addEventListener('playing', onPlaying)
    audio.addEventListener('pause', onPause)
    audio.addEventListener('error', onError)
    audio.addEventListener('ended', onEnded)
    return () => {
      audio.removeEventListener('timeupdate', onTime)
      audio.removeEventListener('loadedmetadata', onMeta)
      audio.removeEventListener('durationchange', onMeta)
      audio.removeEventListener('waiting', onWaiting)
      audio.removeEventListener('canplay', onCanPlay)
      audio.removeEventListener('playing', onPlaying)
      audio.removeEventListener('pause', onPause)
      audio.removeEventListener('error', onError)
      audio.removeEventListener('ended', onEnded)
      audio.pause()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const startTrack = useCallback(
    async (track: Track) => {
      const audio = getAudio()
      ensureGraph()
      try {
        await ctxRef.current?.resume()
      } catch {
        /* ignore */
      }
      const same = stateRef.current.track?.id === track.id && audio.src.endsWith(track.audioPath)
      if (track.loop) mainRef.current = { track, pos: mainRef.current?.track.id === track.id ? mainRef.current.pos : 0 }
      if (!same) {
        const m = mainRef.current
        if (m && stateRef.current.track?.id === m.track.id && track.id !== m.track.id) m.pos = audio.currentTime
        switchingRef.current = true
        audio.pause()
        // 'pause' is dispatched asynchronously; release the guard after it
        window.setTimeout(() => { switchingRef.current = false }, 200)
        audio.loop = !!track.loop
        audio.src = track.audioPath
        audio.load()
        if (track.loop && mainRef.current && mainRef.current.pos > 1) {
          const pos = mainRef.current.pos
          audio.addEventListener('loadedmetadata', () => { audio.currentTime = pos }, { once: true })
        }
        patch({ track, currentTime: 0, duration: 0, loading: true, error: null, playing: false })
      }
      try {
        await audio.play()
      } catch (err) {
        const name = (err as DOMException)?.name
        // Interrupted by a newer load() is normal when tapping quickly.
        if (name === 'NotSupportedError') {
          patch({ playing: false, loading: false, error: 'Audio file not found. Add it to the folder shown in src/config/playlist.ts.' })
        } else if (name !== 'AbortError') {
          patch({ playing: false, loading: false, error: 'Tap play to start the music.' })
        }
      }
    },
    [ensureGraph, getAudio, patch],
  )

  const play = useCallback(
    async (track: Track, q?: Track[]) => {
      if (q) {
        queueRef.current = q
        setQueue(q)
      } else if (!queueRef.current.some((t) => t.id === track.id)) {
        queueRef.current = [track]
        setQueue([track])
      }
      await startTrack(track)
    },
    [startTrack],
  )

  const pause = useCallback(() => getAudio().pause(), [getAudio])

  const toggle = useCallback(
    async (track?: Track, q?: Track[]) => {
      const cur = stateRef.current
      if (track && cur.track?.id !== track.id) return play(track, q)
      if (!cur.track && track) return play(track, q)
      const audio = getAudio()
      if (audio.paused) await startTrack(cur.track ?? track!)
      else audio.pause()
    },
    [getAudio, play, startTrack],
  )

  const step = useCallback(
    (dir: 1 | -1) => {
      const q = queueRef.current
      const cur = stateRef.current.track
      if (!cur || q.length < 2) return
      const i = q.findIndex((t) => t.id === cur.id)
      void startTrack(q[(i + dir + q.length) % q.length])
    },
    [startTrack],
  )

  const seek = useCallback(
    (t: number) => {
      const audio = getAudio()
      if (Number.isFinite(t)) {
        audio.currentTime = Math.max(0, Math.min(t, audio.duration || t))
        patch({ currentTime: audio.currentTime })
      }
    },
    [getAudio, patch],
  )

  const setVolume = useCallback(
    (v: number) => {
      const vol = Math.max(0, Math.min(1, v))
      if (gainRef.current) gainRef.current.gain.value = vol
      else getAudio().volume = vol
      patch({ volume: vol })
    },
    [getAudio, patch],
  )

  const toggleMute = useCallback(() => {
    const audio = getAudio()
    audio.muted = !audio.muted
    patch({ muted: audio.muted })
  }, [getAudio, patch])

  const getAnalyser = useCallback(() => analyserRef.current, [])

  const value = useMemo<AudioApi>(
    () => ({
      ...state,
      queue,
      play,
      toggle,
      pause,
      next: () => step(1),
      prev: () => step(-1),
      seek,
      setVolume,
      toggleMute,
      getAnalyser,
    }),
    [state, queue, play, toggle, pause, step, seek, setVolume, toggleMute, getAnalyser],
  )

  return <AudioContextValue.Provider value={value}>{children}</AudioContextValue.Provider>
}

export function useAudio(): AudioApi {
  const ctx = useContext(AudioContextValue)
  if (!ctx) throw new Error('useAudio must be used inside <AudioProvider>')
  return ctx
}
