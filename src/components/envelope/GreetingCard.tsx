import { birthday } from '../../config/birthday'

/**
 * Birthday card: the blue-paper reference photo with a short, simple greeting.
 * Text sizes use container-query units (cqw) so the card looks the same at any size.
 */
export function GreetingCard({ className = '', showText = true }: { className?: string; showText?: boolean }) {
  return (
    <div className={`relative overflow-hidden ${className}`} style={{ containerType: 'inline-size', aspectRatio: '740 / 493' }}>
      <img src="/assets/envelope/greeting-card-blue.webp" alt="" aria-hidden width={740} height={493} draggable={false} className="absolute inset-0 h-full w-full select-none object-cover" />
      {showText && (
        <div className="absolute flex flex-col items-center justify-center text-center" style={{ left: '24%', top: '30%', width: '56%', height: '50%', transform: 'rotate(2.2deg)' }}>
          <span className="font-brush leading-none text-[#1B3A6B]" style={{ fontSize: '6.6cqw' }}>Happy Birthday</span>
          <span className="font-brush leading-[1.05] text-[#B0587A]" style={{ fontSize: '12.5cqw', textShadow: '0 0.4cqw 0 rgba(255,255,255,0.55)' }}>{birthday.recipientName}</span>
          <span className="mt-[1.6cqw] font-label tracking-[0.2em] text-[#1B3A6B]/75" style={{ fontSize: '2.7cqw' }}>{birthday.recipientFullName.toUpperCase()}</span>
          <span className="mt-[1.8cqw] font-hand leading-tight text-[#1B3A6B]" style={{ fontSize: '3.3cqw' }}>Wishing you a day as sweet as you are.</span>
          <span className="mt-[1.4cqw] self-end font-brush text-[#B0587A]" style={{ fontSize: '4.6cqw' }}>{birthday.senderName}</span>
        </div>
      )}
    </div>
  )
}
