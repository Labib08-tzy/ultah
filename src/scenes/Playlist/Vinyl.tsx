interface VinylProps {
  cover: string
  playing: boolean
}

/** Vinyl record with album art label + metallic gold & cream tonearm. */
export function Vinyl({ cover, playing }: VinylProps) {
  return (
    <div className="relative mx-auto" style={{ width: 'min(72vw, 290px)', aspectRatio: '1 / 1' }}>
      <div
        className={playing ? 'anim-spin-slow' : ''}
        style={{ animationDuration: '5.5s', width: '100%', height: '100%', filter: 'drop-shadow(0 22px 26px rgba(5,10,26,0.65))' }}
      >
        <svg viewBox="0 0 200 200" width="100%" height="100%" aria-hidden focusable="false">
          <defs>
            <radialGradient id="vinylBody" cx="50%" cy="50%" r="50%">
              <stop offset="0" stopColor="#26080F" />
              <stop offset="1" stopColor="#0D0306" />
            </radialGradient>
            <clipPath id="labelClip"><circle cx="100" cy="100" r="35" /></clipPath>
            <linearGradient id="sheen" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#EAF4FB" stopOpacity="0.0" />
              <stop offset="0.45" stopColor="#EAF4FB" stopOpacity="0.14" />
              <stop offset="0.55" stopColor="#EAF4FB" stopOpacity="0.0" />
              <stop offset="1" stopColor="#A9D6F0" stopOpacity="0.08" />
            </linearGradient>
          </defs>
          <circle cx="100" cy="100" r="98" fill="url(#vinylBody)" stroke="#A9D6F0" strokeOpacity="0.28" strokeWidth="1" />
          {[90, 84, 78, 72, 66, 60, 54, 48].map((r) => (
            <circle key={r} cx="100" cy="100" r={r} fill="none" stroke="#EAF4FB" strokeOpacity={r % 12 === 0 ? 0.1 : 0.045} strokeWidth="0.6" />
          ))}
          <circle cx="100" cy="100" r="98" fill="url(#sheen)" />
          <image href={cover} x="65" y="65" width="70" height="70" clipPath="url(#labelClip)" preserveAspectRatio="xMidYMid slice" />
          <circle cx="100" cy="100" r="35" fill="none" stroke="#A9D6F0" strokeOpacity="0.7" strokeWidth="1.2" />
          <circle cx="100" cy="100" r="4" fill="#0D0306" stroke="#A9D6F0" strokeOpacity="0.75" strokeWidth="1" />
        </svg>
      </div>
      {/* tonearm */}
      <svg
        viewBox="0 0 100 100"
        className="absolute -right-3 -top-3 h-[52%] w-[52%] overflow-visible"
        aria-hidden
        focusable="false"
        style={{ transformOrigin: '84% 14%', transform: `rotate(${playing ? 14 : -10}deg)`, transition: 'transform 1.1s cubic-bezier(.22,1,.36,1)' }}
      >
        <circle cx="84" cy="14" r="10" fill="#0B1A3A" stroke="#A9D6F0" strokeOpacity="0.65" strokeWidth="1.2" />
        <path d="M84 14 L 46 70 L 38 78" stroke="#EAF4FB" strokeWidth="3.6" strokeLinecap="round" fill="none" />
        <rect x="30" y="76" width="14" height="9" rx="2" transform="rotate(-38 37 80)" fill="#A9D6F0" />
      </svg>
    </div>
  )
}
