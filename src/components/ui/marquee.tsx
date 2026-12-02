import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

export function Marquee({ children, className, duration = 40, reverse }: { children: ReactNode; className?: string; duration?: number; reverse?: boolean }) {
  return (
    <div className={cn('group flex overflow-hidden [--gap:1rem] [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]', className)} style={{ ['--duration' as string]: `${duration}s` }}>
      {[0, 1].map((k) => (
        <div key={k} aria-hidden={k === 1} className={cn('flex shrink-0 gap-[var(--gap)] pr-[var(--gap)] animate-marquee group-hover:[animation-play-state:paused]', reverse && '[animation-direction:reverse]')}>
          {children}
        </div>
      ))}
    </div>
  )
}
