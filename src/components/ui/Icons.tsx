import type { SVGProps } from 'react'

type P = SVGProps<SVGSVGElement>

const base = (p: P): P => ({
  width: 24,
  height: 24,
  viewBox: '0 0 24 24',
  fill: 'currentColor',
  'aria-hidden': true,
  focusable: false,
  ...p,
})

export const PlayIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M8 5.5v13a1 1 0 0 0 1.53.85l10.2-6.5a1 1 0 0 0 0-1.7L9.53 4.65A1 1 0 0 0 8 5.5Z" />
  </svg>
)

export const PauseIcon = (p: P) => (
  <svg {...base(p)}>
    <rect x="6" y="5" width="4.2" height="14" rx="1.4" />
    <rect x="13.8" y="5" width="4.2" height="14" rx="1.4" />
  </svg>
)

export const NextIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M6 6.2v11.6a.9.9 0 0 0 1.4.75l8.2-5.8a.9.9 0 0 0 0-1.5L7.4 5.45A.9.9 0 0 0 6 6.2Z" />
    <rect x="16.8" y="5.4" width="2.4" height="13.2" rx="1.1" />
  </svg>
)

export const PrevIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M18 6.2v11.6a.9.9 0 0 1-1.4.75l-8.2-5.8a.9.9 0 0 1 0-1.5l8.2-5.8A.9.9 0 0 1 18 6.2Z" />
    <rect x="4.8" y="5.4" width="2.4" height="13.2" rx="1.1" />
  </svg>
)

export const VolumeIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M4 9.5v5h3.4l4.4 3.6a.8.8 0 0 0 1.3-.62V6.52a.8.8 0 0 0-1.3-.62L7.4 9.5H4Z" />
    <path
      d="M16 9a4.2 4.2 0 0 1 0 6M18.4 6.6a7.6 7.6 0 0 1 0 10.8"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>
)

export const MuteIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M4 9.5v5h3.4l4.4 3.6a.8.8 0 0 0 1.3-.62V6.52a.8.8 0 0 0-1.3-.62L7.4 9.5H4Z" />
    <path d="M16.5 9.5l5 5m0-5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
)

export const HeartIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 21c-.3 0-.6-.1-.8-.3C6.4 16.9 3 13.7 3 9.9 3 7.2 5.1 5 7.7 5c1.6 0 3.2.8 4.3 2.2C13.1 5.8 14.700 5 16.300 5 18.900 5 21 7.200 21 9.900c0 3.800-3.400 7-8.200 10.800-.2.200-.5.300-.8.300Z" />
  </svg>
)

export const CloseIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
)

export const ChevronLeftIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="m14.500 5-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2.200" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export const ChevronRightIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="m9.500 5 7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.200" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export const ArrowRightIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M5 12h14m-5-6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export const LockIcon = (p: P & { open?: boolean }) => {
  const { open, ...rest } = p
  return (
    <svg {...base(rest)}>
      <rect x="5" y="10.500" width="14" height="10" rx="2.500" />
      <path
        d={open ? 'M8.500 10.500V7.500a3.500 3.500 0 0 1 6.800-1.200' : 'M8.500 10.500V7.500a3.500 3.500 0 0 1 7 0v3'}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}

export const BackspaceIcon = (p: P) => (
  <svg {...base(p)}>
    <path
      d="M9 6h10a1.500 1.500 0 0 1 1.500 1.500v9A1.500 1.500 0 0 1 19 18H9l-5.500-6L9 6Z"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.800"
      strokeLinejoin="round"
    />
    <path d="m12 10 4 4m0-4-4 4" fill="none" stroke="currentColor" strokeWidth="1.800" strokeLinecap="round" />
  </svg>
)

export const SparkleIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 2.500c.4 4.600 2.900 7.100 7.500 7.500-4.600.4-7.100 2.900-7.500 7.500-.4-4.600-2.900-7.100-7.500-7.500 4.600-.4 7.100-2.900 7.500-7.500Z" />
    <path d="M19 15c.2 2 1.200 3 3.200 3.200-2 .2-3 1.200-3.200 3.200-.2-2-1.200-3-3.200-3.200 2-.2 3-1.200 3.200-3.200Z" opacity=".7" />
  </svg>
)

export const SendIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M3.400 11.200 19.800 3.700a.8.800 0 0 1 1.100.9l-3.100 15.200a.8.800 0 0 1-1.300.5l-4-3.100-2.500 2.700a.6.600 0 0 1-1-.4v-4.200L3.300 12.300a.6.600 0 0 1 .1-1.100Z" />
  </svg>
)

export const PaperPlaneIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M2.500 11.300 21 3 14.300 21l-3.200-7.600-8.600-2.100Z" />
    <path d="M11.100 13.400 21 3" fill="none" stroke="rgb(0 0 0 / .25)" strokeWidth="1.200" />
  </svg>
)
