import { memo } from 'react'
import { tileRatios, type WallPhoto } from '../../config/homepagePhotos'
import { PhotoTile } from './PhotoTile'

interface VerticalPhotoColumnProps {
  photos: WallPhoto[]
  index: number
  /** seconds for one full loop */
  duration: number
  reverse: boolean
}

/**
 * One column. The photo list is rendered twice and the track slides by exactly -50%,
 * so the loop is seamless (no jump). Pure CSS transform animation.
 */
export const VerticalPhotoColumn = memo(function VerticalPhotoColumn({ photos, index, duration, reverse }: VerticalPhotoColumnProps) {
  const copy = (hidden: boolean) =>
    photos.map((p, i) => <PhotoTile key={`${hidden ? 'b' : 'a'}-${p.id}`} photo={p} ratio={tileRatios[(i + index * 2) % tileRatios.length]} eager={!hidden && i < 4} hidden={hidden} />)
  return (
    <div className="hp-col">
      <div
        className="hp-track"
        style={{ animationDuration: `${duration}s`, animationDirection: reverse ? 'reverse' : 'normal', animationDelay: `-${(index * 7) % duration}s` }}
      >
        <div className="hp-set">{copy(false)}</div>
        <div className="hp-set" aria-hidden>{copy(true)}</div>
      </div>
    </div>
  )
})
