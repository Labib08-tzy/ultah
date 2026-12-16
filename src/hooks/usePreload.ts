import { useEffect, useRef, useState } from 'react'

interface PreloadInput {
  images: string[]
  /** CSS font shorthand strings, e.g. '500 24px "Cormorant Garamond"' */
  fonts: string[]
  /** Hard stop so a slow asset never blocks the experience */
  timeoutMs?: number
}

function loadImage(src: string): Promise<void> {
  return new Promise((resolve) => {
    const img = new Image()
    img.onload = () => resolve()
    img.onerror = () => resolve() // a missing image must never block
    img.src = src
  })
}

function loadFont(spec: string): Promise<void> {
  if (!document.fonts || !document.fonts.load) return Promise.resolve()
  return document.fonts
    .load(spec)
    .then(() => undefined)
    .catch(() => undefined)
}

/**
 * Real loading progress: every critical asset that finishes bumps the value.
 * `progress` goes 0..1, `done` flips when everything is loaded (or timed out).
 */
export function usePreload({ images, fonts, timeoutMs = 8000 }: PreloadInput) {
  const [progress, setProgress] = useState(0)
  const [done, setDone] = useState(false)
  const started = useRef(false)

  useEffect(() => {
    if (started.current) return
    started.current = true

    const tasks = [...images.map(loadImage), ...fonts.map(loadFont)]
    const total = tasks.length || 1
    let finished = 0
    let closed = false

    const finish = () => {
      if (closed) return
      closed = true
      setProgress(1)
      setDone(true)
    }

    tasks.forEach((t) =>
      t.then(() => {
        finished += 1
        if (!closed) setProgress(finished / total)
        if (finished >= total) finish()
      }),
    )

    if (tasks.length === 0) finish()
    const timer = window.setTimeout(finish, timeoutMs)
    return () => window.clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return { progress, done }
}
