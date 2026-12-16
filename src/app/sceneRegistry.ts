import type { ComponentType } from 'react'
import type { SceneId, TransitionStyle } from '../types'
import { LoadingScene } from '../scenes/Loading'
import { OpeningScene } from '../scenes/Opening'
import { BirthdayScene } from '../scenes/Birthday'
import { MainMenuScene } from '../scenes/MainMenu'
import { MemoriesScene } from '../scenes/Memories'
import { TheDayScene } from '../scenes/TheDay'
import { PlaylistScene } from '../scenes/Playlist'
import { GiftScene } from '../scenes/Gift'
import { LetterScene } from '../scenes/Letter'
import { FeedbackScene } from '../scenes/Feedback'
import { ClosingScene } from '../scenes/Closing'

export interface SceneDef {
  id: SceneId
  Component: ComponentType
  /** How this scene is entered (the transition from the previous scene) */
  enter: TransitionStyle
}

/**
 * Journey:  Loading -> Opening (envelope) -> Birthday card -> Main menu
 * From the menu every section can be visited freely (see sections.ts).
 * Scene 01 (QR code) is simply the URL the QR points to.
 */
export const scenes: SceneDef[] = [
  { id: 'loading', Component: LoadingScene, enter: 'fade' },
  { id: 'opening', Component: OpeningScene, enter: 'fade' },
  { id: 'birthday', Component: BirthdayScene, enter: 'zoom' },
  { id: 'menu', Component: MainMenuScene, enter: 'fade' },
  { id: 'memories', Component: MemoriesScene, enter: 'frost' },
  { id: 'theday', Component: TheDayScene, enter: 'fade' },
  { id: 'playlist', Component: PlaylistScene, enter: 'fade' },
  { id: 'gift', Component: GiftScene, enter: 'fade' },
  { id: 'letter', Component: LetterScene, enter: 'fade' },
  { id: 'feedback', Component: FeedbackScene, enter: 'fade' },
  { id: 'closing', Component: ClosingScene, enter: 'zoom' },
]

export type { SceneId }
