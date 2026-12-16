/** Dark translucent overlay + soft vignette so the photos stay recognisable but the menu pops. */
export function BackgroundOverlay() {
  return (
    <>
      <div aria-hidden className="pointer-events-none absolute inset-0 z-[1]" style={{ background: 'linear-gradient(180deg, rgba(8,18,40,0.42) 0%, rgba(10,22,48,0.30) 45%, rgba(8,18,40,0.50) 100%)' }} />
      <div aria-hidden className="pointer-events-none absolute inset-0 z-[1]" style={{ background: 'radial-gradient(120% 90% at 50% 50%, rgba(5,12,30,0) 38%, rgba(5,12,30,0.62) 100%)' }} />
    </>
  )
}
