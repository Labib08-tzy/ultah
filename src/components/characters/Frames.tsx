import { cn } from '../../utils/utils'

/** Gambar per frame ditumpuk (sekaligus preload); hanya frame aktif yang terlihat. */
export function Frames({ name, count, index, className }: { name: string; count: number; index: number; className?: string }) {
  return (
    <span className={cn('grid', className)}>
      {Array.from({ length: count }, (_, i) => (
        <img
          key={i}
          src={`/assets/frames/${name}-${i}.webp`}
          alt=""
          draggable={false}
          className="h-full w-full select-none object-contain [grid-area:1/1]"
          style={{ visibility: i === index ? undefined : 'hidden' }}
        />
      ))}
    </span>
  )
}
