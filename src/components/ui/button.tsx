import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '../../lib/cn'

const variants = {
  sun: 'bg-sun text-ink hover:bg-sun-300 shadow-[0_8px_24px_-8px_rgba(247,166,0,.7)]',
  ink: 'bg-ink text-white hover:bg-ink-2',
  peacock: 'bg-peacock-600 text-white hover:bg-peacock',
  ghost: 'bg-white/10 text-white ring-1 ring-white/25 hover:bg-white/20 backdrop-blur',
  outline: 'bg-white text-ink ring-1 ring-line hover:ring-peacock-600',
  alert: 'bg-alert text-white hover:bg-[#a50d26]',
}
const sizes = { sm: 'h-10 px-4 text-sm', md: 'h-12 px-5 text-[15px]', lg: 'h-14 px-7 text-base' }

type Common = { variant?: keyof typeof variants; size?: keyof typeof sizes; children: ReactNode; className?: string }
const base = 'group/btn relative inline-flex items-center justify-center gap-2 rounded-full font-bold tracking-tight transition-[background,box-shadow,transform] duration-200 active:scale-[.97] whitespace-nowrap'

export function Button({ variant = 'sun', size = 'md', className, children, ...p }: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button className={cn(base, variants[variant], sizes[size], className)} {...p}>{children}</button>
}
export function LinkButton({ variant = 'sun', size = 'md', className, children, ...p }: Common & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a className={cn(base, variants[variant], sizes[size], className)} {...p}>{children}</a>
}
