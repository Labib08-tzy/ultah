import { useCallback, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import type { SceneId, TransitionStyle } from '../types'
import { SceneContext, type SceneApi } from './sceneContext'
import { scenes } from './sceneRegistry'
import { playEnter, playExit } from '../components/transitions/SceneTransition'
import { SectionNav } from '../components/navigation/SectionNav'
import { useDeviceTier } from '../hooks/useDeviceTier'
import { useReducedMotion } from '../hooks/useReducedMotion'

function initialScene(): SceneId {
  // Developer shortcut while running `npm run dev`:  /?scene=memories
  if (import.meta.env.DEV) {
    const q = new URLSearchParams(window.location.search).get('scene')
    if (q && scenes.some((s) => s.id === q)) return q as SceneId
  }
  return scenes[0].id
}

export function SceneProvider() {
  const [id, setId] = useState<SceneId>(initialScene)
  const stageRef = useRef<HTMLDivElement>(null)
  const overlayRef = useRef<HTMLDivElement>(null)
  const busyRef = useRef(false)
  const [busy, setBusy] = useState(false)
  const pendingStyle = useRef<TransitionStyle | null>(null)
  const idRef = useRef(id)
  idRef.current = id
  const tier = useDeviceTier()
  const reduced = useReducedMotion()
  const simple = tier === 'low' || reduced

  const goTo = useCallback(
    async (target: SceneId, style?: TransitionStyle) => {
      if (busyRef.current || target === idRef.current) return
      const stage = stageRef.current
      const overlay = overlayRef.current
      const def = scenes.find((s) => s.id === target)
      if (!stage || !overlay || !def) return
      busyRef.current = true
      setBusy(true)
      const st = style ?? def.enter
      await playExit({ stage, overlay }, st, simple)
      pendingStyle.current = st
      setId(target)
    },
    [simple],
  )

  // Runs after the new scene is mounted: play the "enter" half of the transition.
  useLayoutEffect(() => {
    const st = pendingStyle.current
    const stage = stageRef.current
    const overlay = overlayRef.current
    if (!st || !stage || !overlay) return
    pendingStyle.current = null
    void playEnter({ stage, overlay }, st, simple).then(() => {
      busyRef.current = false
      setBusy(false)
    })
  }, [id, simple])

  const index = scenes.findIndex((s) => s.id === id)
  const next = useCallback(() => {
    const n = scenes[Math.min(scenes.length - 1, idRef.current ? scenes.findIndex((s) => s.id === idRef.current) + 1 : 0)]
    void goTo(n.id)
  }, [goTo])

  const api = useMemo<SceneApi>(
    () => ({ id, index, total: scenes.length, next, goTo: (t, s) => void goTo(t, s), busy }),
    [id, index, next, goTo, busy],
  )

  const Current = scenes[index].Component

  return (
    <SceneContext.Provider value={api}>
      <div ref={stageRef} className="absolute inset-0 will-change-[opacity,transform]">
        <Current key={id} />
      </div>
      <SectionNav />
      <div ref={overlayRef} aria-hidden className="pointer-events-none absolute inset-0 z-[90] opacity-0" />
    </SceneContext.Provider>
  )
}
