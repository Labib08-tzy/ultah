const DOTS = Array.from({ length: 16 }, (_, i) => ({
  left: (i * 37 + 11) % 96,
  size: 2 + (i % 3),
  delay: -((i * 1.7) % 14),
  dur: 11 + (i % 5) * 2.2,
  pink: i % 3 === 0,
}))

/** Blue + pink glows, soft blobs and CSS-only floating particles around the menu. */
export function AmbientGradientEffects() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-[2] overflow-hidden">
      <div className="hp-blob hp-breathe" style={{ left: '-20%', top: '-8%', width: '85%', aspectRatio: '1', background: 'radial-gradient(circle, rgba(143,196,227,0.55) 0%, rgba(143,196,227,0) 66%)' }} />
      <div className="hp-blob hp-breathe" style={{ right: '-25%', bottom: '-10%', width: '90%', aspectRatio: '1', background: 'radial-gradient(circle, rgba(214,140,160,0.5) 0%, rgba(214,140,160,0) 66%)', animationDelay: '-4s' }} />
      <div className="hp-blob hp-breathe" style={{ left: '30%', top: '38%', width: '50%', aspectRatio: '1', background: 'radial-gradient(circle, rgba(190,170,230,0.22) 0%, rgba(190,170,230,0) 68%)', animationDelay: '-7s' }} />
      {DOTS.map((d, i) => (
        <span
          key={i}
          className="hp-dot"
          style={{ left: `${d.left}%`, width: d.size, height: d.size, animationDuration: `${d.dur}s`, animationDelay: `${d.delay}s`, background: d.pink ? '#F2B8C6' : '#CBE9F8', boxShadow: `0 0 8px ${d.pink ? 'rgba(242,184,198,0.9)' : 'rgba(203,233,248,0.9)'}` }}
        />
      ))}
    </div>
  )
}
