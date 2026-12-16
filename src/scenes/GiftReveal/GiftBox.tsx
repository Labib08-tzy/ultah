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

const WOOD = 'linear-gradient(160deg, #8E1428 0%, #6A0F20 45%, #4A0A17 100%)'
const WOOD_DARK = 'linear-gradient(160deg, #6A0F20 0%, #3F0913 100%)'
const SATIN = 'linear-gradient(90deg, #9CC3DE 0%, #DDEEF8 30%, #F5FAFE 50%, #D0E5F3 72%, #93BAD6 100%)'
const SATIN_V = 'linear-gradient(180deg, #9CC3DE 0%, #DDEEF8 30%, #F5FAFE 50%, #D0E5F3 72%, #93BAD6 100%)'
const LINING = 'linear-gradient(180deg, #F6E9D2 0%, #C7DFF0 100%)'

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

const shade = 'inset 0 0 22px rgba(0,0,0,0.35)'

export interface GiftRefs {
  lid: HTMLDivElement | null
  bow: HTMLDivElement | null
  lidBands: HTMLDivElement | null
  frontBand: HTMLDivElement | null
  floorLight: HTMLDivElement | null
}

/** BACK half: back/side walls, inside floor, lid with ribbon + bow. Drawn behind the roses. */
export function GiftBack({ setRef }: { setRef: (k: keyof GiftRefs, el: HTMLDivElement | null) => void }) {
    const L = LW / 2
    return (
      <div className="absolute left-1/2 top-1/2 h-0 w-0" style={{ transformStyle: 'preserve-3d' }}>
        {/* walls */}
        <Plane w={BW} h={BH} x={-BW / 2} y={-BH / 2} z={-BD / 2} bg={WOOD_DARK} style={{ boxShadow: shade }} />
        <Plane w={BD} h={BH} x={-BW / 2} y={-BH / 2} z={-BD / 2} ry={-90} bg={WOOD} style={{ boxShadow: shade }} />
        <Plane w={BD} h={BH} x={BW / 2} y={-BH / 2} z={-BD / 2} ry={-90} bg={WOOD} style={{ boxShadow: shade }} />
        {/* inside floor + warm light */}
        <Plane w={BW - 4} h={BD - 4} x={-BW / 2 + 2} y={BH / 2 - 8} z={-BD / 2 + 2} rx={90} bg={LINING} />
        <div
          ref={(el) => setRef('floorLight', el)}
          className="absolute left-0 top-0"
          style={{
            width: BW,
            height: BD,
            transformOrigin: '0 0',
            transform: `translate3d(${-BW / 2}px, ${BH / 2 - 10}px, ${-BD / 2}px) rotateX(90deg)`,
            background: 'radial-gradient(circle at 50% 50%, rgba(255,248,230,0.95) 0%, rgba(255,235,190,0.55) 45%, rgba(255,235,190,0) 75%)',
            opacity: 0,
          }}
        />

        {/* LID (hinged on the back-top edge) */}
        <div
          ref={(el) => setRef('lid', el)}
          className="absolute left-0 top-0"
          style={{ transformStyle: 'preserve-3d', transform: `translate3d(0px, ${HINGE_Y}px, ${HINGE_Z}px)` }}
        >
          <Plane w={LW} h={LD} x={-L} y={-LH} rx={90} bg={WOOD} style={{ boxShadow: 'inset 0 0 30px rgba(0,0,0,0.3), inset 0 2px 0 rgba(255,255,255,0.12)' }} />
          <Plane w={LW} h={LH} x={-L} y={-LH} z={LD} bg={WOOD} style={{ boxShadow: 'inset 0 -10px 18px rgba(0,0,0,0.35), inset 0 2px 0 rgba(255,255,255,0.1)' }} />
          <Plane w={LW} h={LH} x={-L} y={-LH} bg={WOOD_DARK} />
          <Plane w={LD} h={LH} x={-L} y={-LH} ry={-90} bg={WOOD} />
          <Plane w={LD} h={LH} x={L} y={-LH} ry={-90} bg={WOOD} />
          {/* underside lining (visible when the lid is open) */}
          <Plane w={LW - 6} h={LD - 6} x={-L + 3} y={-1} z={3} rx={90} bg={'linear-gradient(180deg,#7A1426,#4A0A17)'} style={{ boxShadow: 'inset 0 0 0 5px #C7DFF0' }} />

          {/* ribbon on the lid */}
          <div ref={(el) => setRef('lidBands', el)} className="absolute left-0 top-0" style={{ transformStyle: 'preserve-3d' }}>
            <Plane w={34} h={LD} x={-17} y={-LH - 0.6} rx={90} bg={SATIN_V} />
            <Plane w={LW} h={34} x={-L} y={-LH - 0.8} z={LD / 2 - 17} rx={90} bg={SATIN} />
            <Plane w={34} h={LH} x={-17} y={-LH} z={LD + 0.6} bg={SATIN_V} />
          </div>
          {/* bow, standing up on the lid */}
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

/** FRONT half: the front wall with its ribbon, drawn in front of the roses. */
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
        style={{ boxShadow: 'inset 0 0 26px rgba(0,0,0,0.38), inset 0 2px 0 rgba(255,255,255,0.1)' }}
      />
      <div ref={(el) => setRef('frontBand', el)} className="absolute left-0 top-0" style={{ transformStyle: 'preserve-3d' }}>
        <Plane w={34} h={BH} x={-17} y={-BH / 2} z={BD / 2 + 0.6} bg={SATIN_V} style={{ boxShadow: '0 0 6px rgba(0,0,0,0.25)' }} />
      </div>
    </div>
  )
}

function Bow() {
  return (
    <svg width="150" height="96" viewBox="0 0 150 96" style={{ position: 'absolute', left: -75, top: -80, overflow: 'visible' }} aria-hidden focusable="false">
      <defs>
        <linearGradient id="bowSatin" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#E9F4FB" />
          <stop offset="0.5" stopColor="#E7D3AF" />
          <stop offset="1" stopColor="#BFA37B" />
        </linearGradient>
        <linearGradient id="bowSatin2" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F2F9FD" />
          <stop offset="0.55" stopColor="#E9D6B2" />
          <stop offset="1" stopColor="#B99C73" />
        </linearGradient>
      </defs>
      <path d="M72 62 C 52 96, 40 100, 36 92 L 52 66 Z" fill="url(#bowSatin)" />
      <path d="M78 62 C 98 96, 110 100, 114 92 L 98 66 Z" fill="url(#bowSatin2)" />
      <path d="M75 52 C 52 6, 6 -2, 6 28 C 6 52, 44 62, 75 52 Z" fill="url(#bowSatin)" />
      <path d="M75 52 C 98 6, 144 -2, 144 28 C 144 52, 106 62, 75 52 Z" fill="url(#bowSatin2)" />
      <path d="M72 48 C 48 22, 24 22, 18 30" stroke="#9A8058" strokeOpacity="0.35" strokeWidth="1.4" fill="none" />
      <path d="M78 48 C 102 22, 126 22, 132 30" stroke="#9A8058" strokeOpacity="0.35" strokeWidth="1.4" fill="none" />
      <path d="M60 24 C 50 22, 34 24, 24 30" stroke="#fff" strokeOpacity="0.55" strokeWidth="2" fill="none" strokeLinecap="round" />
      <ellipse cx="75" cy="54" rx="13" ry="12" fill="#D8C29C" />
      <ellipse cx="73" cy="51" rx="7" ry="6" fill="#E9F4FB" opacity="0.8" />
    </svg>
  )
}
