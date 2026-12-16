/** Film grain + vignette overlay. Pure CSS, almost free on the GPU. */
export function FilmGrain({ vignette = true }: { vignette?: boolean }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden z-[5]">
      <div className="grain" />
      {vignette && <div className="vignette" />}
    </div>
  )
}
