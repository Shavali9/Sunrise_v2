import { useRef, type ReactNode } from 'react'
import { cn } from '../../lib/cn'

/** Cursor-following glow card (21st.dev "spotlight card" pattern). */
export function Spotlight({ children, className, glow = 'rgba(255,204,0,.22)' }: { children: ReactNode; className?: string; glow?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  return (
    <div
      ref={ref}
      onPointerMove={(e) => {
        const r = ref.current!.getBoundingClientRect()
        ref.current!.style.setProperty('--mx', `${e.clientX - r.left}px`)
        ref.current!.style.setProperty('--my', `${e.clientY - r.top}px`)
      }}
      className={cn('group/spot relative isolate overflow-hidden', className)}
      style={{ ['--glow' as string]: glow }}
    >
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover/spot:opacity-100" style={{ background: 'radial-gradient(420px circle at var(--mx) var(--my), var(--glow), transparent 60%)' }} />
      {children}
    </div>
  )
}
