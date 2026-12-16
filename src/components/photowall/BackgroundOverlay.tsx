/** Dark translucent overlay + soft vignette so the photos stay recognisable but content pops. */
export function BackgroundOverlay({ strength = 1 }: { strength?: number }) {
  const a = (v: number) => Math.min(0.92, v * strength).toFixed(2)
  return (
    <>
      <div aria-hidden className="pointer-events-none absolute inset-0 z-[1]" style={{ background: `linear-gradient(180deg, rgba(8,18,40,${a(0.42)}) 0%, rgba(10,22,48,${a(0.3)}) 45%, rgba(8,18,40,${a(0.5)}) 100%)` }} />
      <div aria-hidden className="pointer-events-none absolute inset-0 z-[1]" style={{ background: 'radial-gradient(120% 90% at 50% 50%, rgba(5,12,30,0) 38%, rgba(5,12,30,0.62) 100%)' }} />
    </>
  )
}
