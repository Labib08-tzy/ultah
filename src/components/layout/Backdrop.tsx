import { FilmGrain } from '../animations/FilmGrain'
import { VerticalPhotoWall } from '../photowall/VerticalPhotoWall'
import { BackgroundOverlay } from '../photowall/BackgroundOverlay'
import { AmbientGradientEffects } from '../photowall/AmbientGradientEffects'
import '../photowall/photowall.css'

export type BackdropVariant = 'wine' | 'maroon' | 'rose' | 'cream' | 'burgundy' | 'icy'

interface BackdropProps {
  variant?: BackdropVariant
  /** film grain + vignette (dark maroon/wine scenes) */
  cinematic?: boolean
  /** slow vertical photo wall behind the scene (dark variants only) */
  wall?: boolean
  /** overlay darkness multiplier for the wall */
  dim?: number
  /** black & white wall with a soft grey-white haze (a look back at the past) */
  faded?: boolean
}

const BACKGROUNDS: Record<BackdropVariant, string> = {
  wine:
    'radial-gradient(110% 78% at 50% 10%, #14295A 0%, #1B2F66 44%, #0B1A3A 76%, #060E24 100%)',
  burgundy:
    'radial-gradient(110% 78% at 50% 10%, #14295A 0%, #1B2F66 44%, #0B1A3A 76%, #060E24 100%)',
  maroon:
    'radial-gradient(115% 82% at 50% 14%, #8E4F73 0%, #14295A 48%, #0B1A3A 100%)',
  rose:
    'radial-gradient(120% 85% at 50% 12%, #3A3F86 0%, #8E4F73 42%, #14295A 78%, #0B1A3A 100%)',
  cream:
    'linear-gradient(180deg, #F4FAFE 0%, #EAF4FB 48%, #D3E7F4 100%)',
  icy:
    'linear-gradient(180deg, #F8FCFF 0%, #D9F0FA 42%, #BFE7F5 100%)',
}

/** Full-screen background of a scene with intentional Maroon/Wine/Cream depth. */
export function Backdrop({ variant = 'wine', cinematic = true, wall = true, dim = 1.55, faded = false }: BackdropProps) {
  const isLight = variant === 'cream' || variant === 'icy'

  if (variant === 'icy') {
    return (
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div className="absolute inset-0" style={{ background: BACKGROUNDS.icy }} />
        <div className="absolute -left-1/4 -top-1/4 h-[75%] w-[90%] rounded-full opacity-80" style={{ background: 'radial-gradient(circle, rgba(248,252,255,0.95) 0%, rgba(248,252,255,0) 64%)' }} />
        <div className="absolute -bottom-1/4 -right-1/4 h-[70%] w-[90%] rounded-full opacity-60" style={{ background: 'radial-gradient(circle, rgba(231,228,245,0.9) 0%, rgba(231,228,245,0) 65%)' }} />
        <div className="absolute inset-x-0 top-0 h-px opacity-60" style={{ background: 'linear-gradient(90deg, transparent, #8FC4E3, transparent)' }} />
      </div>
    )
  }

  if (isLight) {
    return (
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div className="absolute inset-0" style={{ background: BACKGROUNDS[variant] }} />
        <div
          className="absolute -left-1/4 -top-1/4 h-[75%] w-[85%] rounded-full opacity-70"
          style={{ background: 'radial-gradient(circle, rgba(255,252,246,0.9) 0%, rgba(255,252,246,0) 64%)' }}
        />
        <div
          className="absolute -bottom-1/4 -right-1/4 h-[70%] w-[85%] rounded-full opacity-55"
          style={{ background: 'radial-gradient(circle, rgba(169,214,240,0.14) 0%, rgba(169,214,240,0) 65%)' }}
        />
        <div
          className="absolute inset-x-0 top-0 h-px opacity-40"
          style={{ background: 'linear-gradient(90deg, transparent, #A9D6F0, transparent)' }}
        />
      </div>
    )
  }

  return (
    <>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0"
        style={{ background: BACKGROUNDS[variant] }}
      />
      {wall && (
        <div aria-hidden className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          <div className="absolute inset-0" style={faded ? { filter: 'grayscale(1) brightness(1.2) contrast(0.9)' } : undefined}>
            <VerticalPhotoWall />
          </div>
          <BackgroundOverlay strength={faded ? 0.7 : dim} />
          {faded ? (
            <div className="absolute inset-0 z-[1]" style={{ background: 'linear-gradient(180deg, rgba(232,234,238,0.45), rgba(190,194,202,0.3) 50%, rgba(232,234,238,0.45))' }} />
          ) : (
            <AmbientGradientEffects />
          )}
        </div>
      )}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 opacity-35"
        style={{
          background:
            'radial-gradient(55% 38% at 50% 0%, rgba(169,214,240,0.14) 0%, rgba(169,214,240,0) 70%)',
        }}
      />
      {cinematic && <FilmGrain />}
    </>
  )
}
