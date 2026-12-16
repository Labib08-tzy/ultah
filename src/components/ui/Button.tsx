import { forwardRef } from 'react'
import { motion, type HTMLMotionProps } from 'framer-motion'
import { cn } from '../../utils/utils'

type Variant = 'primary' | 'cream' | 'ghost' | 'solid' | 'gold'

interface ButtonProps extends HTMLMotionProps<'button'> {
  variant?: Variant
  size?: 'md' | 'lg'
}

const variants: Record<Variant, string> = {
  primary:
    'bg-gradient-to-b from-[#8E4F73] via-[#14295A] to-[#0B1A3A] text-cream border border-gold/45 shadow-[0_14px_30px_-14px_rgba(18,3,7,0.85),inset_0_1px_0_rgba(234,244,251,0.18)]',
  cream:
    'bg-cream text-wine border border-gold/55 shadow-[0_14px_28px_-14px_rgba(18,3,7,0.65),inset_0_1px_0_rgba(255,255,255,0.7)]',
  gold:
    'bg-gradient-to-b from-[#D4B05D] to-[#B68D36] text-wine border border-[#EAF4FB]/50 shadow-[0_12px_26px_-12px_rgba(18,3,7,0.7)]',
  solid:
    'bg-ink text-bg border border-gold/30',
  ghost:
    'bg-wine/65 text-cream border border-gold/35 backdrop-blur-sm',
}

/** Touch-friendly editorial button (min 48px tall) with tactile press feedback. */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'primary', size = 'md', className, children, ...rest },
  ref,
) {
  return (
    <motion.button
      ref={ref}
      whileTap={{ scale: 0.96 }}
      whileHover={{ y: -1.5, scale: 1.015 }}
      transition={{ type: 'spring', stiffness: 380, damping: 24 }}
      className={cn(
        'inline-flex items-center justify-center gap-2.5 rounded-full font-sans font-medium tracking-[0.03em]',
        'select-none transition-shadow disabled:pointer-events-none disabled:opacity-45',
        size === 'lg' ? 'min-h-[54px] px-8 text-[15.5px]' : 'min-h-[48px] px-6 text-[14.5px]',
        variants[variant],
        className,
      )}
      {...rest}
    >
      {children}
    </motion.button>
  )
})
