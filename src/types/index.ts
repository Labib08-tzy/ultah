export type Theme = 'wine' | 'maroon' | 'rose' | 'cream' | 'burgundy' | 'icy'

export type SceneId =
  | 'loading'
  | 'opening'
  | 'birthday'
  | 'menu'
  | 'memories'
  | 'theday'
  | 'playlist'
  | 'gift'
  | 'letter'
  | 'feedback'
  | 'closing'

/** How the camera moves from one scene to the next */
export type TransitionStyle = 'fade' | 'zoom' | 'light' | 'frost'

export interface Track {
  id: string
  title: string
  artist: string
  /** Local file inside /public, e.g. /audio/playlist/01.mp3 */
  audioPath: string
  /** Album artwork inside /public */
  artwork: string
  album?: string
  note?: string
  /** Repeat this track until something else is played */
  loop?: boolean
}

export interface Memory {
  id: string
  /** Local photo inside /public/assets/photos */
  src: string
  /** Required, for accessibility */
  alt: string
  title: string
  caption: string
  /** ISO date, e.g. 2024-05-12 */
  date?: string
  /** The story / memory behind the photo (shown when it is pressed) */
  description?: string
  /** CSS object-position of the photo, e.g. '50% 30%' */
  focalPosition?: string
  /** Slight tilt in degrees */
  rotation?: number
  /** Real pixel size of the photo. The original proportion is always kept. */
  width?: number
  height?: number
  /** Decorative tape color on the polaroid */
  tape?: 'ice' | 'lavender' | 'silver'
}
