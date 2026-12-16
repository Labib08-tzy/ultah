import type { CSSProperties, ReactNode } from 'react'

/** Box dimensions (px). The box is centred on the origin of the 3D space. */
export const BW = 220
export const BH = 130
export const BD = 220
const LW = 236
const LH = 44
const LD = 236
const HINGE_Z = -LD / 2
const HINGE_Y = -BH / 2

const WOOD = 'linear-gradient(160deg, #8E4F73 0%, #14295A 46%, #0B1A3A 100%)'
const WOOD_DARK = 'linear-gradient(160deg, #14295A 0%, #2B0710 100%)'
const SATIN = 'linear-gradient(90deg, #5E8FB5 0%, #A9D6F0 28%, #EAF4FB 50%, #A9D6F0 74%, #9C762B 100%)'
const SATIN_V = 'linear-gradient(180deg, #5E8FB5 0%, #A9D6F0 28%, #EAF4FB 50%, #A9D6F0 74%, #9C762B 100%)'
const LINING = 'linear-gradient(180deg, #F4FAFE 0%, #C7DFF0 100%)'

interface PlaneProps {
  w: number
  h: number
  x?: number
  y?: number
  z?: number
  rx?: number
  ry?: number
  bg: string
  style?: CSSProperties
  children?: ReactNode
  className?: string
}

/** One flat rectangle placed in 3D (origin = its top-left corner). */
function Plane({ w, h, x = 0, y = 0, z = 0, rx = 0, ry = 0, bg, style, children, className }: PlaneProps) {
  return (
    <div
      className={className}
      style={{
        position: 'absolute',
        left: 0,
        top: 0,
        width: w,
        height: h,
        background: bg,
        transformOrigin: '0 0',
        transform: `translate3d(${x}px, ${y}px, ${z}px) rotateX(${rx}deg) rotateY(${ry}deg)`,
        backfaceVisibility: 'visible',
        ...style,
      }}
    >
      {children}
    </div>
  )
}

const shade = 'inset 0 0 22px rgba(0,0,0,0.4)'

export interface GiftRefs {
  lid: HTMLDivElement | null
  bow: HTMLDivElement | null
  lidBands: HTMLDivElement | null
  frontBand: HTMLDivElement | null
  floorLight: HTMLDivElement | null
}

/** BACK half: back/side walls, inside floor, lid with metallic gold ribbon + bow. */
export function GiftBack({ setRef }: { setRef: (k: keyof GiftRefs, el: HTMLDivElement | null) => void }) {
  const L = LW / 2
  return (
    <div className="absolute left-1/2 top-1/2 h-0 w-0" style={{ transformStyle: 'preserve-3d' }}>
      <Plane w={BW} h={BH} x={-BW / 2} y={-BH / 2} z={-BD / 2} bg={WOOD_DARK} style={{ boxShadow: shade }} />
      <Plane w={BD} h={BH} x={-BW / 2} y={-BH / 2} z={-BD / 2} ry={-90} bg={WOOD} style={{ boxShadow: shade }} />
      <Plane w={BD} h={BH} x={BW / 2} y={-BH / 2} z={-BD / 2} ry={-90} bg={WOOD} style={{ boxShadow: shade }} />
      <Plane w={BW - 4} h={BD - 4} x={-BW / 2 + 2} y={BH / 2 - 8} z={-BD / 2 + 2} rx={90} bg={LINING} />
      <div
        ref={(el) => setRef('floorLight', el)}
        className="absolute left-0 top-0"
        style={{
          width: BW,
          height: BD,
          transformOrigin: '0 0',
          transform: `translate3d(${-BW / 2}px, ${BH / 2 - 10}px, ${-BD / 2}px) rotateX(90deg)`,
          background: 'radial-gradient(circle at 50% 50%, rgba(250,242,230,0.95) 0%, rgba(169,214,240,0.5) 45%, rgba(169,214,240,0) 75%)',
          opacity: 0,
        }}
      />

      <div
        ref={(el) => setRef('lid', el)}
        className="absolute left-0 top-0"
        style={{ transformStyle: 'preserve-3d', transform: `translate3d(0px, ${HINGE_Y}px, ${HINGE_Z}px)` }}
      >
        <Plane w={LW} h={LD} x={-L} y={-LH} rx={90} bg={WOOD} style={{ boxShadow: 'inset 0 0 30px rgba(0,0,0,0.34), inset 0 1px 0 rgba(169,214,240,0.28)' }} />
        <Plane w={LW} h={LH} x={-L} y={-LH} z={LD} bg={WOOD} style={{ boxShadow: 'inset 0 -10px 18px rgba(0,0,0,0.35), inset 0 1px 0 rgba(169,214,240,0.24)' }} />
        <Plane w={LW} h={LH} x={-L} y={-LH} bg={WOOD_DARK} />
        <Plane w={LD} h={LH} x={-L} y={-LH} ry={-90} bg={WOOD} />
        <Plane w={LD} h={LH} x={L} y={-LH} ry={-90} bg={WOOD} />
        <Plane w={LW - 6} h={LD - 6} x={-L + 3} y={-1} z={3} rx={90} bg={'linear-gradient(180deg, #14295A, #0B1A3A)'} style={{ boxShadow: 'inset 0 0 0 4px #A9D6F0' }} />

        <div ref={(el) => setRef('lidBands', el)} className="absolute left-0 top-0" style={{ transformStyle: 'preserve-3d' }}>
          <Plane w={34} h={LD} x={-17} y={-LH - 0.6} rx={90} bg={SATIN_V} />
          <Plane w={LW} h={34} x={-L} y={-LH - 0.8} z={LD / 2 - 17} rx={90} bg={SATIN} />
          <Plane w={34} h={LH} x={-17} y={-LH} z={LD + 0.6} bg={SATIN_V} />
        </div>
        <div
          ref={(el) => setRef('bow', el)}
          className="absolute left-0 top-0"
          style={{ width: 0, height: 0, transform: `translate3d(0px, ${-LH - 6}px, ${LD / 2}px) rotateX(-8deg)` }}
        >
          <Bow />
        </div>
      </div>
    </div>
  )
}

/** FRONT half: the front wall with its metallic gold ribbon. */
export function GiftFront({ setRef }: { setRef: (k: keyof GiftRefs, el: HTMLDivElement | null) => void }) {
  return (
    <div className="absolute left-1/2 top-1/2 h-0 w-0" style={{ transformStyle: 'preserve-3d' }}>
      <Plane
        w={BW}
        h={BH}
        x={-BW / 2}
        y={-BH / 2}
        z={BD / 2}
        bg={WOOD}
        style={{ boxShadow: 'inset 0 0 26px rgba(0,0,0,0.42), inset 0 1px 0 rgba(169,214,240,0.24)' }}
      />
      <div ref={(el) => setRef('frontBand', el)} className="absolute left-0 top-0" style={{ transformStyle: 'preserve-3d' }}>
        <Plane w={34} h={BH} x={-17} y={-BH / 2} z={BD / 2 + 0.6} bg={SATIN_V} style={{ boxShadow: '0 0 8px rgba(0,0,0,0.3)' }} />
      </div>
    </div>
  )
}

function Bow() {
  return (
    <svg width="150" height="96" viewBox="0 0 150 96" style={{ position: 'absolute', left: -75, top: -80, overflow: 'visible' }} aria-hidden focusable="false">
      <defs>
        <linearGradient id="bowSatin" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#DCEBFA" />
          <stop offset="0.5" stopColor="#A9D6F0" />
          <stop offset="1" stopColor="#8B6823" />
        </linearGradient>
        <linearGradient id="bowSatin2" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F4FAFE" />
          <stop offset="0.55" stopColor="#D6B15E" />
          <stop offset="1" stopColor="#946F27" />
        </linearGradient>
      </defs>
      <path d="M72 62 C 52 96, 40 100, 36 92 L 52 66 Z" fill="url(#bowSatin)" />
      <path d="M78 62 C 98 96, 110 100, 114 92 L 98 66 Z" fill="url(#bowSatin2)" />
      <path d="M75 52 C 52 6, 6 -2, 6 28 C 6 52, 44 62, 75 52 Z" fill="url(#bowSatin)" />
      <path d="M75 52 C 98 6, 144 -2, 144 28 C 144 52, 106 62, 75 52 Z" fill="url(#bowSatin2)" />
      <path d="M72 48 C 48 22, 24 22, 18 30" stroke="#234A78" strokeOpacity="0.35" strokeWidth="1.4" fill="none" />
      <path d="M78 48 C 102 22, 126 22, 132 30" stroke="#234A78" strokeOpacity="0.35" strokeWidth="1.4" fill="none" />
      <path d="M60 24 C 50 22, 34 24, 24 30" stroke="#F4FAFE" strokeOpacity="0.6" strokeWidth="2" fill="none" strokeLinecap="round" />
      <ellipse cx="75" cy="54" rx="13" ry="12" fill="#A9D6F0" />
      <ellipse cx="73" cy="51" rx="7" ry="6" fill="#DCEBFA" opacity="0.75" />
    </svg>
  )
}
