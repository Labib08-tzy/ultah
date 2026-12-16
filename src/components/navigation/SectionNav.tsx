import { useScene } from '../../app/sceneContext'
import { SECTIONS } from '../../app/sections'
import { cn } from '../../utils/utils'

const btnBase =
  'grid h-10 w-10 shrink-0 place-items-center rounded-full border border-gold/30 bg-wine/90 text-cream shadow-[0_10px_24px_-10px_rgba(5,10,26,0.8)] backdrop-blur-sm transition-all hover:border-gold/65 active:scale-90 disabled:opacity-40'

/** Bottom editorial navigation bar on every section page: Previous, Home, progress dots, Next. */
export function SectionNav() {
  const { id, goTo, busy } = useScene()
  const idx = SECTIONS.indexOf(id)
  if (idx < 0) return null
  const prev = () => goTo(idx === 0 ? 'menu' : SECTIONS[idx - 1])
  const next = () => goTo(idx === SECTIONS.length - 1 ? 'closing' : SECTIONS[idx + 1])

  return (
    <nav
      aria-label="Page navigation"
      className="pointer-events-none absolute inset-x-0 bottom-0 z-[70] flex justify-center"
      style={{ paddingBottom: 'max(env(safe-area-inset-bottom), 14px)' }}
    >
      <div className="pointer-events-auto flex items-center gap-2">
        <button type="button" aria-label="Previous page" onClick={prev} disabled={busy} className={btnBase}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M15 6l-6 6 6 6" /></svg>
        </button>
        <button type="button" aria-label="Home, main menu" onClick={() => goTo('menu')} disabled={busy} className={btnBase}>
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z" /></svg>
        </button>
        <div
          className="flex h-10 items-center gap-2 rounded-full border border-gold/30 bg-wine/90 px-4 shadow-[0_10px_24px_-10px_rgba(5,10,26,0.8)] backdrop-blur-sm"
          role="group"
          aria-label="Active section"
        >
          {SECTIONS.map((s, i) => (
            <button
              key={s}
              type="button"
              aria-label={`Go to ${s}`}
              aria-current={i === idx ? 'page' : undefined}
              onClick={() => goTo(s)}
              disabled={busy}
              className="grid h-6 place-items-center"
            >
              <span
                className={cn(
                  'block h-[5px] rounded-full transition-all duration-300',
                  i === idx ? 'w-5 bg-gold opacity-100' : 'w-[5px] bg-cream opacity-40 hover:opacity-75',
                )}
              />
            </button>
          ))}
        </div>
        <button type="button" aria-label="Next page" onClick={next} disabled={busy} className={btnBase}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M9 6l6 6-6 6" /></svg>
        </button>
      </div>
    </nav>
  )
}
