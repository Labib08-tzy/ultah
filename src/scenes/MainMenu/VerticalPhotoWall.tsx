import { useEffect, useMemo, useState } from 'react'
import { wallPhotos } from '../../config/homepagePhotos'
import { VerticalPhotoColumn } from './VerticalPhotoColumn'

/** 3 columns on phones, 4 on tablets, 5–6 on desktop. */
function columnsFor(w: number) {
  if (w < 640) return 3
  if (w < 1024) return 4
  if (w < 1360) return 5
  return 6
}

/**
 * Full-screen wall of vertically scrolling photo columns.
 * Photos alternate Blue → Pink; each column starts at a different point of the
 * sequence, runs at its own speed and every other column moves the opposite way.
 */
export function VerticalPhotoWall() {
  const [cols, setCols] = useState(() => (typeof window === 'undefined' ? 3 : columnsFor(window.innerWidth)))
  useEffect(() => {
    const onResize = () => setCols(columnsFor(window.innerWidth))
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const columns = useMemo(
    () =>
      Array.from({ length: cols }, (_, c) => {
        const n = wallPhotos.length
        const offset = (c * 3 + (c % 2)) % n // neighbouring columns never show the same photo side by side
        const photos = Array.from({ length: n }, (_, i) => wallPhotos[(offset + i) % n])
        return { photos, duration: [95, 120, 80, 135, 105, 90][c % 6], reverse: c % 2 === 1 }
      }),
    [cols],
  )

  return (
    <div className="hp-wall" aria-hidden style={{ ['--hp-cols' as string]: cols }}>
      {columns.map((col, i) => (
        <VerticalPhotoColumn key={`${cols}-${i}`} index={i} {...col} />
      ))}
    </div>
  )
}
