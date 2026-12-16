import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { birthday } from '../../config/birthday'
import { RibbonBow } from '../illustrations/RibbonBow'
import { cn } from '../../utils/utils'

interface CardFrameProps {
  children: ReactNode
  className?: string
  /** maroon & gold satin bow centred on the top edge */
  bow?: boolean
  /** rose clusters in the four corners */
  roses?: boolean
  delay?: number
}

/** Editorial Warm Cream heirloom card with double metallic gold rules, corner roses and bow. */
export function CardFrame({ children, className, bow = true, roses = false, delay = 0 }: CardFrameProps) {
  const r = birthday.chibi.roses
  const corner = 'pointer-events-none absolute z-[2] w-[32%] select-none'
  return (
    <motion.div
      initial={{ opacity: 0, y: 26, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1], delay }}
      className={cn('relative w-full', className)}
    >
      <div
        className="relative overflow-hidden rounded-[16px]"
        style={{
          background: 'linear-gradient(170deg, #F2F9FD 0%, #EAF4FB 62%, #E9D6BB 100%)',
          boxShadow:
            '0 30px 58px -22px rgba(5, 10, 26, 0.82), 0 0 0 1px rgba(169, 214, 240, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.72)',
        }}
      >
        <div aria-hidden className="pointer-events-none absolute inset-[9px] rounded-[10px] border border-[#A9D6F0]/45" />
        <div aria-hidden className="pointer-events-none absolute inset-[13px] rounded-[7px] border border-[#14295A]/15" />
        {roses && (
          <>
            {[
              { pos: { left: -14, bottom: -14 }, fx: 1, fy: 1, o: 0.92 },
              { pos: { right: -14, bottom: -14 }, fx: -1, fy: 1, o: 0.92 },
              { pos: { left: -14, top: -14 }, fx: 1, fy: -1, o: 0.86 },
              { pos: { right: -14, top: -14 }, fx: -1, fy: -1, o: 0.86 },
            ].map((c, i) => (
              <motion.img
                key={i}
                src={r}
                alt=""
                draggable={false}
                className={corner}
                style={{ ...c.pos, transformOrigin: i < 2 ? '50% 100%' : '50% 0%' }}
                initial={{ opacity: 0, scaleX: c.fx * 0.5, scaleY: c.fy * 0.5 }}
                animate={{ opacity: c.o, scaleX: c.fx, scaleY: c.fy }}
                transition={{ duration: 0.95, delay: delay + 0.35 + i * 0.16, ease: [0.22, 1, 0.36, 1] }}
              />
            ))}
          </>
        )}
        <div className="relative z-[3]">{children}</div>
      </div>
      {bow && (
        <div className="pointer-events-none absolute left-1/2 top-0 z-[4] -translate-x-1/2 -translate-y-[46%]">
          <RibbonBow width={128} />
        </div>
      )}
    </motion.div>
  )
}
