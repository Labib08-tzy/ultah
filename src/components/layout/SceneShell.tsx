import type { CSSProperties, ReactNode } from 'react'
import type { Theme } from '../../types'
import { cn } from '../../utils/utils'

interface SceneShellProps {
  theme: Theme
  children: ReactNode
  className?: string
  style?: CSSProperties
  /** Accessible name for the scene region */
  label?: string
}

/**
 * Root wrapper of every scene: sets the theme tokens, handles 100dvh and
 * keeps everything inside the screen (no horizontal overflow).
 */
export function SceneShell({ theme, children, className, style, label }: SceneShellProps) {
  return (
    <main data-theme={theme} aria-label={label} className={cn('scene', className)} style={style}>
      {children}
    </main>
  )
}
