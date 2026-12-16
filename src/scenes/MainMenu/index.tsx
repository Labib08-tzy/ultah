import { SceneShell } from '../../components/layout/SceneShell'
import { VerticalPhotoWall } from '../../components/photowall/VerticalPhotoWall'
import { BackgroundOverlay } from '../../components/photowall/BackgroundOverlay'
import { AmbientGradientEffects } from '../../components/photowall/AmbientGradientEffects'
import { FloatingGlassMenu } from './FloatingGlassMenu'
import '../../components/photowall/photowall.css'

/**
 * HomePage (main menu): cinematic vertical infinite photo slideshow with a
 * floating glass menu in the centre. Navigation targets are unchanged.
 */
export function HomePage() {
  return (
    <SceneShell theme="maroon" label="Main menu">
      <div className="hp-root">
        <VerticalPhotoWall />
        <BackgroundOverlay />
        <AmbientGradientEffects />
        <div className="scroll-y relative z-10 h-full">
          <div className="mx-auto flex min-h-full w-full max-w-[460px] items-center justify-center px-5 pt-safe" style={{ paddingBottom: 'max(env(safe-area-inset-bottom), 20px)', paddingTop: 'max(env(safe-area-inset-top), 20px)' }}>
            <FloatingGlassMenu />
          </div>
        </div>
      </div>
    </SceneShell>
  )
}

export { HomePage as MainMenuScene }
