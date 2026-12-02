import { CalendarPlus, List, MagnifyingGlass, Phone, X } from '@phosphor-icons/react'
import { useEffect, type ReactNode } from 'react'
import { Link } from '../router'
import { Logo } from '../components/ui/logo'
import { GROUP_PHONE, GROUP_TEL } from '../content'
import { hospitals } from '../data'
import { cn } from '../lib/cn'

export const concepts = [
  { id: 'clarity', n: 1, name: 'Clinical Clarity', line: 'Search first. Calm, white, and built for finding things fast.', refs: 'Cleveland Clinic · Mediclinic · First Response' },
  { id: 'warmth', n: 2, name: 'Human Warmth', line: 'People first. Plain words, rounded shapes, and the Sunrise yellow used generously.', refs: 'Maven Clinic · Baby Memorial · Burjeel' },
  { id: 'editorial', n: 3, name: 'Editorial Authority', line: 'Big type and big photography that gives specialist work room.', refs: 'NYU Langone · Cleveland Clinic Abu Dhabi' },
] as const
export type ConceptId = (typeof concepts)[number]['id']

/** A thin strip that stays above every concept so stakeholders can flip between directions. */
export function ConceptBar({ current, page = 'home' }: { current?: ConceptId; page?: 'home' | 'department' }) {
  return (
    <div className="relative z-[70] bg-night text-white">
      <div className="mx-auto flex h-11 max-w-[1320px] items-center gap-1 overflow-x-auto whitespace-nowrap px-3 text-[13px] font-bold">
        <span className="mr-2 hidden text-white/60 sm:inline">Design concepts</span>
        <Link to="/concepts" className={cn('shrink-0 rounded-full px-3 py-1.5 hover:bg-white/10', !current && 'bg-white/15')}>Overview</Link>
        {concepts.map((c) => (
          <Link key={c.id} to={`/concepts/${c.id}`} aria-current={current === c.id ? 'page' : undefined} className={cn('shrink-0 rounded-full px-3 py-1.5 hover:bg-white/10', current === c.id && 'bg-sun text-ink hover:bg-sun')}>
            {c.n}. {c.name}
          </Link>
        ))}
        {current && <Link to={page === 'home' ? `/concepts/${current}/department` : `/concepts/${current}`} className="shrink-0 rounded-full px-3 py-1.5 text-sun hover:bg-white/10">{page === 'home' ? 'Department page →' : '← Homepage'}</Link>}
        <Link to="/" className="rounded-full px-3 py-1.5 text-white/70 hover:bg-white/10 hover:text-white ml-auto shrink-0">Current design →</Link>
      </div>
    </div>
  )
}

export function useConceptTitle(title: string) {
  useEffect(() => { document.title = `${title} · Sunrise Group of Hospitals` }, [title])
}

export type NavItem = { label: string; to: string }
export const mainNav: NavItem[] = [
  { label: 'Find a doctor', to: '/doctors' },
  { label: 'Departments', to: '/specialities' },
  { label: 'Treatments', to: '/treatments' },
  { label: 'Hospitals', to: '/hospitals' },
  { label: 'International patients', to: '/international' },
  { label: 'Health hub', to: '/health-hub' },
  { label: 'About', to: '/about' },
]

/** Hamburger sheet used by all three headers below the lg breakpoint. */
export function MobileMenu({ open, onClose, dark }: { open: boolean; onClose: () => void; dark?: boolean }) {
  useEffect(() => {
    if (!open) return
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = prev }
  }, [open, onClose])
  if (!open) return null
  return (
    <div role="dialog" aria-modal="true" aria-label="Menu" className={cn('fixed inset-0 z-[80] overflow-y-auto px-5 pb-10 pt-5', dark ? 'bg-ink text-white' : 'bg-white text-ink')}>
      <div className="flex items-center justify-between">
        <Logo variant={dark ? 'white' : 'color'} className="h-10" />
        <button onClick={onClose} aria-label="Close menu" className="flex h-12 w-12 items-center justify-center rounded-full ring-1 ring-current/20"><X size={22} weight="bold" /></button>
      </div>
      <ul className="mt-8 divide-y divide-current/10">
        {mainNav.map((n) => (
          <li key={n.to}><Link to={n.to} onClick={onClose} className="flex min-h-14 items-center text-xl font-bold">{n.label}</Link></li>
        ))}
      </ul>
      <div className="mt-8 grid gap-3">
        <Link to="/book" onClick={onClose} className="flex h-14 items-center justify-center gap-2 rounded-full bg-sun font-bold text-ink"><CalendarPlus size={20} weight="bold" /> Book appointment</Link>
        <a href={`tel:${GROUP_TEL}`} className="flex h-14 items-center justify-center gap-2 rounded-full font-bold ring-1 ring-current/30"><Phone size={20} weight="bold" /> {GROUP_PHONE}</a>
      </div>
    </div>
  )
}

export function MenuButton({ onClick, className }: { onClick: () => void; className?: string }) {
  return <button onClick={onClick} aria-label="Open menu" className={cn('flex h-12 w-12 items-center justify-center rounded-full lg:hidden', className)}><List size={24} weight="bold" /></button>
}

export function SearchLink({ className }: { className?: string }) {
  return <Link to="/search" aria-label="Search" className={cn('flex h-12 w-12 items-center justify-center rounded-full', className)}><MagnifyingGlass size={22} weight="bold" /></Link>
}

/** Shared footer skeleton; each concept passes its own tone. */
export function ConceptFooter({ tone = 'light' }: { tone?: 'light' | 'dark' | 'sun' }) {
  const dark = tone === 'dark'
  return (
    <footer className={cn('px-5 pb-28 pt-16 lg:pb-16', dark ? 'on-dark bg-ink text-white' : tone === 'sun' ? 'bg-sun text-ink' : 'bg-mist text-ink')}>
      <div className="mx-auto grid max-w-[1320px] gap-10 md:grid-cols-[1.2fr_1fr_1fr_1fr]">
        <div>
          <Logo variant={dark ? 'white' : 'color'} className="h-12" />
          <p className={cn('mt-4 max-w-[34ch] text-[15px] leading-relaxed', dark ? 'text-white/70' : 'text-ink/70')}>Sunrise Group of Hospitals, Kerala. Emergency care is open 24×7.</p>
          <a href={`tel:${GROUP_TEL}`} className="mt-4 inline-flex min-h-11 items-center gap-2 text-lg font-extrabold"><Phone size={20} weight="bold" /> {GROUP_PHONE}</a>
        </div>
        <nav aria-label="Patients" className="text-[15px]">
          <h2 className="mb-3 text-[13px] font-extrabold uppercase tracking-[.12em] opacity-70">Patients</h2>
          <ul className="space-y-1">
            {mainNav.slice(0, 5).map((n) => <li key={n.to}><Link to={n.to} className="inline-flex min-h-9 items-center font-semibold hover:underline">{n.label}</Link></li>)}
            <li><Link to="/book" className="inline-flex min-h-9 items-center font-semibold hover:underline">Book appointment</Link></li>
          </ul>
        </nav>
        <nav aria-label="Hospitals" className="text-[15px]">
          <h2 className="mb-3 text-[13px] font-extrabold uppercase tracking-[.12em] opacity-70">Hospitals</h2>
          <ul className="space-y-1">{hospitals.map((h) => <li key={h.id}><Link to={`/hospitals/${h.id}`} className="inline-flex min-h-9 items-center font-semibold hover:underline">{h.town}</Link></li>)}</ul>
        </nav>
        <nav aria-label="About" className="text-[15px]">
          <h2 className="mb-3 text-[13px] font-extrabold uppercase tracking-[.12em] opacity-70">About</h2>
          <ul className="space-y-1">
            {[['About Sunrise', '/about'], ['Leadership', '/about/leadership'], ['Awards', '/about/awards'], ['Contact', '/contact']].map(([l, t]) => <li key={t}><Link to={t} className="inline-flex min-h-9 items-center font-semibold hover:underline">{l}</Link></li>)}
          </ul>
        </nav>
      </div>
      <p className={cn('mx-auto mt-12 max-w-[1320px] border-t pt-6 text-sm', dark ? 'border-white/15 text-white/60' : 'border-ink/10 text-ink/60')}>Design concept for review. Photographs are illustrative; copy and figures are from the current site.</p>
    </footer>
  )
}

/** Fixed bottom bar for phones: the three actions people need most. */
export function ConceptMobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-[60] grid grid-cols-2 gap-2 border-t border-ink/10 bg-white/95 p-2 backdrop-blur lg:hidden">
      <a href={`tel:${GROUP_TEL}`} className="flex h-12 items-center justify-center gap-2 rounded-full bg-alert font-bold text-white"><Phone size={18} weight="bold" /> Emergency 24×7</a>
      <Link to="/book" className="flex h-12 items-center justify-center gap-2 rounded-full bg-sun font-bold text-ink"><CalendarPlus size={18} weight="bold" /> Book</Link>
    </div>
  )
}

export function Shell({ id, page = 'home', children }: { id: ConceptId; page?: 'home' | 'department'; children: ReactNode }) {
  return (
    <>
      <ConceptBar current={id} page={page} />
      <main id="main" tabIndex={-1} className="outline-none">{children}</main>
      <ConceptMobileBar />
    </>
  )
}
