import { createContext, useContext } from 'react'
import type { SceneId, TransitionStyle } from '../types'

export interface SceneApi {
  id: SceneId
  index: number
  total: number
  /** Go to the next scene in the journey */
  next: () => void
  goTo: (id: SceneId, style?: TransitionStyle) => void
  busy: boolean
}

export const SceneContext = createContext<SceneApi | null>(null)

export function useScene(): SceneApi {
  const c = useContext(SceneContext)
  if (!c) throw new Error('useScene must be used inside <SceneProvider>')
  return c
}
