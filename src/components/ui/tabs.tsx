import { motion } from 'motion/react'
import { useId } from 'react'
import { cn } from '../../lib/cn'

/**
 * Segmented tabs with a sliding pill (21st.dev "tabs" / Skiper UI shared-layout pattern).
 * Controlled: pass `value` and `onChange`. `tone="dark"` is for use on ink backgrounds.
 */
export function Tabs<T extends string>({ items, value, onChange, label, tone = 'light', className }: {
  items: { id: T; label: string }[]; value: T; onChange: (v: T) => void; label: string; tone?: 'light' | 'dark'; className?: string
}) {
  const id = useId()
  return (
    <div role="tablist" aria-label={label} className={cn('inline-flex max-w-full gap-1 overflow-x-auto rounded-full p-1 [scrollbar-width:none]', tone === 'dark' ? 'bg-white/10 ring-1 ring-white/15' : 'bg-white ring-1 ring-line', className)}>
      {items.map((it) => {
        const on = it.id === value
        return (
          <button
            key={it.id} role="tab" aria-selected={on} onClick={() => onChange(it.id)}
            className={cn('relative h-10 shrink-0 rounded-full px-4 text-sm font-bold transition-colors', on ? (tone === 'dark' ? 'text-ink' : 'text-white') : tone === 'dark' ? 'text-white/80 hover:text-white' : 'text-ink hover:text-peacock-600')}
          >
            {on && <motion.span layoutId={`tab-pill-${id}`} className={cn('absolute inset-0 rounded-full', tone === 'dark' ? 'bg-sun' : 'bg-ink')} transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
            <span className="relative">{it.label}</span>
          </button>
        )
      })}
    </div>
  )
}
