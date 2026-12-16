import type { WallPhoto } from '../../config/homepagePhotos'

interface PhotoTileProps {
  photo: WallPhoto
  ratio: number
  /** only the first copy is eagerly decoded; the duplicate copy is decorative */
  eager?: boolean
  hidden?: boolean
}

/** One rounded portrait photo (object-fit cover, face-aware object-position). */
export function PhotoTile({ photo, ratio, eager, hidden }: PhotoTileProps) {
  return (
    <div className="hp-tile" style={{ aspectRatio: String(ratio) }} aria-hidden={hidden || undefined}>
      <img
        src={photo.src}
        alt=""
        width={420}
        height={746}
        decoding="async"
        loading="eager"
        draggable={false}
        style={{ objectPosition: photo.focus }}
      />
    </div>
  )
}
