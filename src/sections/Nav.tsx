import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { CalendarPlus, CaretDown, List, MagnifyingGlass, Phone, X } from '@phosphor-icons/react'
import { useEffect, useRef, useState } from 'react'
import { Logo } from '../components/ui/logo'
import { LinkButton } from '../components/ui/button'
import { hospitals } from '../data'
import { footerCompanies, sectionOf, siteTree, type NavNode } from '../sitemap'
import { GROUP_PHONE, GROUP_TEL, hosp } from '../content'
import { cn } from '../lib/cn'

/** Primary nav = the yellow "patient journey" sections of site map v2; the rest live in the mega menu. */
const primary = ['/specialities', '/treatments', '/doctors', '/services', '/international']
const primaryNodes = primary.map((p) => siteTree.find((s) => s.path === p)!)
const moreNodes = siteTree.filter((s) => !primary.includes(s.path) && s.path !== '/hospitals')

type Lang = 'en' | 'ml'
type Menu = 'hospitals' | 'more' | null

export function Nav({ lang, setLang, path = '/', solidFromStart = false }: { lang: Lang; setLang: (l: Lang) => void; path?: string; solidFromStart?: boolean }) {
  const { scrollY } = useScroll()
  const [scrolledLight, setLight] = useState(false)
  const light = solidFromStart || scrolledLight
  const [open, setOpen] = useState(false)
  const [menu, setMenu] = useState<Menu>(null)
  const bar = useRef<HTMLDivElement>(null)

  useMotionValueEvent(scrollY, 'change', (y) => {
    setLight(y > window.innerHeight * 1.25)
    if (y > 8) setMenu(null)
  })

  // Close menus on outside click, Escape, or route change.
  useEffect(() => {
    const onDown = (e: MouseEvent) => { if (bar.current && !bar.current.contains(e.target as Node)) setMenu(null) }
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setMenu(null); setOpen(false) } }
    const onHash = () => { setMenu(null); setOpen(false) }
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    window.addEventListener('hashchange', onHash)
    return () => { document.removeEventListener('mousedown', onDown); document.removeEventListener('keydown', onKey); window.removeEventListener('hashchange', onHash) }
  }, [])

  // Which top-level section the current page belongs to (site map v2), e.g. /book → Find a Doctor, /symptoms → More.
  const current = sectionOf(path)?.path
  const inMore = path.startsWith('/companies') || (!!current && moreNodes.some((n) => n.path === current))
  const isOn = (key: string) => key === 'more' ? inMore : key === 'hospitals' ? current === '/hospitals' : current === key
  const linkCls = (on: boolean) => cn('relative rounded-full px-3 py-2 text-[15px] font-bold transition-colors', on ? (light ? 'text-white' : 'text-ink') : light ? 'text-ink hover:bg-mist' : 'text-white/90 hover:bg-white/10 hover:text-white')
  const pill = (on: boolean) => on && <motion.span layoutId="nav-active" aria-hidden className={cn('absolute inset-0 -z-10 rounded-full', light ? 'bg-ink' : 'bg-white')} transition={{ type: 'spring', stiffness: 420, damping: 34 }} />
  const toggle = (m: Exclude<Menu, null>) => setMenu((c) => (c === m ? null : m))
  const trigger = (m: Exclude<Menu, null>, label: string) => (
    <button aria-expanded={menu === m} aria-haspopup="true" aria-current={isOn(m) ? 'true' : undefined} onClick={() => toggle(m)} className={cn(linkCls(isOn(m)), 'isolate inline-flex items-center gap-1')}>
      {pill(isOn(m))}{label} <CaretDown size={14} weight="bold" className={cn('transition-transform', menu === m && 'rotate-180')} />
    </button>
  )

  return (
    <>
      <motion.header
        ref={bar}
        animate={{ y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-50"
      >
        {/* Utility bar — on every page */}
        <div className="on-dark hidden bg-ink/90 text-[13px] font-bold text-white backdrop-blur sm:block">
          <div className="mx-auto flex h-9 max-w-[1320px] items-center justify-between gap-4 px-5">
            <a href={`tel:${GROUP_TEL}`} className="inline-flex items-center gap-2 text-white hover:text-sun"><span className="h-2 w-2 animate-pulse rounded-full bg-alert" aria-hidden /> Emergency 24×7 · <Phone size={14} weight="fill" /> {GROUP_PHONE}</a>
            <div role="group" aria-label="Language" className="flex items-center gap-1">
              {(['en', 'ml'] as const).map((l) => (
                <button key={l} aria-pressed={lang === l} onClick={() => setLang(l)} lang={l} className={cn('h-7 rounded-full px-3 transition-colors', lang === l ? 'bg-sun text-ink' : 'text-white/80 hover:text-white')}>{l === 'en' ? 'EN' : 'മലയാളം'}</button>
              ))}
            </div>
          </div>
        </div>

        <div className="px-3 pt-2 md:px-6 md:pt-3">
          <div className={cn('relative mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-3 rounded-full pl-5 pr-2 transition-[background,box-shadow] duration-500', light ? 'bg-white/90 shadow-[0_10px_40px_-18px_rgba(6,42,51,.35)] ring-1 ring-line backdrop-blur-xl' : 'bg-ink/30 ring-1 ring-white/10 backdrop-blur-md on-dark')}>
            <a href="#/" className="flex h-11 shrink-0 items-center md:h-12" aria-label="Sunrise Group of Hospitals, home"><Logo variant={light ? 'color' : 'white'} className="h-11 md:h-12" /></a>

            <nav aria-label="Main" className="hidden xl:block">
              <ul className="flex items-center gap-0.5">
                <li>{trigger('hospitals', 'Hospitals')}</li>
                {primaryNodes.map((n) => <li key={n.path}><a href={`#${n.path}`} aria-current={isOn(n.path) ? 'page' : undefined} className={cn(linkCls(isOn(n.path)), 'isolate block')}>{pill(isOn(n.path))}{n.title}</a></li>)}
                <li>{trigger('more', 'More')}</li>
              </ul>
            </nav>

            <div className="flex items-center gap-2">
              <a href="#/search" aria-label="Search" className={cn('hidden h-12 w-12 place-items-center rounded-full sm:grid', light ? 'bg-mist text-ink' : 'bg-white/10 text-white')}><MagnifyingGlass size={20} weight="bold" /></a>
              <LinkButton href="#/book" size="sm" className="h-12 px-5"><CalendarPlus size={18} weight="bold" /> <span className="hidden sm:inline">Book appointment</span><span className="sm:hidden">Book</span></LinkButton>
              <button onClick={() => setOpen(true)} aria-label="Open menu" className={cn('grid h-12 w-12 place-items-center rounded-full xl:hidden', light ? 'bg-mist text-ink' : 'bg-white/10 text-white')}><List size={22} weight="bold" /></button>
            </div>

            <AnimatePresence>
              {menu && (
                <motion.div
                  key={menu}
                  initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.18 }}
                  className="absolute left-0 right-0 top-[72px] hidden rounded-[28px] bg-white p-6 text-ink shadow-[0_30px_80px_-30px_rgba(6,42,51,.5)] ring-1 ring-line xl:block"
                >
                  {menu === 'hospitals' ? (
                    <div className="grid gap-2 md:grid-cols-3">
                      {hospitals.map((h) => (
                        <a key={h.id} href={`#${hosp(h.id)}`} className="rounded-2xl p-4 transition-colors hover:bg-mist">
                          <span className="block font-display text-lg font-semibold">Sunrise {h.town}</span>
                          <span className="text-sm text-muted">{h.district}{h.nabh ? ' · NABH' : ''}</span>
                        </a>
                      ))}
                      <a href="#/hospitals" className="rounded-2xl bg-sun p-4 font-bold">All hospitals & map →</a>
                    </div>
                  ) : (
                    <div className="grid gap-6 md:grid-cols-4">
                      {moreNodes.map((s) => <MegaCol key={s.path} node={s} />)}
                      <div>
                        <a href="#/companies" className="font-display text-lg font-semibold hover:text-peacock-600">For companies</a>
                        <ul className="mt-2 space-y-1.5">{footerCompanies.map((c) => <li key={c.path}><a href={`#${c.path}`} className="text-[15px] text-muted hover:text-ink">{c.title}</a></li>)}</ul>
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog" aria-modal="true" aria-label="Menu"
            initial={{ clipPath: 'circle(0% at 100% 0%)' }} animate={{ clipPath: 'circle(150% at 100% 0%)' }} exit={{ clipPath: 'circle(0% at 100% 0%)' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="on-dark fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-ink px-6 pb-8 pt-6 text-white"
          >
            <div className="flex items-center justify-between">
              <Logo variant="white" className="h-9" />
              <button onClick={() => setOpen(false)} aria-label="Close menu" className="grid h-12 w-12 place-items-center rounded-full bg-white/10"><X size={22} weight="bold" /></button>
            </div>
            <ul className="mt-8 divide-y divide-white/10">
              <li><details className="group"><summary className={cn('flex cursor-pointer list-none items-center justify-between py-3 font-display text-2xl font-semibold', current === '/hospitals' && 'text-sun')}>Hospitals <CaretDown size={18} weight="bold" className="transition-transform group-open:rotate-180" /></summary>
                <ul className="pb-3 pl-1">{hospitals.map((h) => <li key={h.id}><a href={`#${hosp(h.id)}`} className="block py-1.5 text-white/80">Sunrise {h.town}</a></li>)}<li><a href="#/hospitals" className="block py-1.5 font-bold text-sun">All hospitals & map</a></li></ul></details></li>
              {siteTree.filter((s) => s.path !== '/hospitals').map((s) => (
                <li key={s.path}>
                  {s.children ? (
                    <details className="group"><summary className={cn('flex cursor-pointer list-none items-center justify-between py-3 font-display text-2xl font-semibold', current === s.path && 'text-sun')}>{s.title} <CaretDown size={18} weight="bold" className="transition-transform group-open:rotate-180" /></summary>
                      <ul className="pb-3 pl-1"><li><a href={`#${s.path}`} className="block py-1.5 font-bold text-sun">{s.title} overview</a></li>{s.children.map((c) => <li key={c.path}><a href={`#${c.path}`} className="block py-1.5 text-white/80">{c.title}</a></li>)}</ul></details>
                  ) : <a href={`#${s.path}`} aria-current={current === s.path ? 'page' : undefined} className={cn('block py-3 font-display text-2xl font-semibold', current === s.path && 'text-sun')}>{s.title}</a>}
                </li>
              ))}
              <li><a href="#/search" className="block py-3 font-display text-2xl font-semibold">Search</a></li>
            </ul>
            <div className="mt-8 flex flex-col gap-3">
              <div role="group" aria-label="Language" className="flex gap-2">
                {(['en', 'ml'] as const).map((l) => <button key={l} lang={l} aria-pressed={lang === l} onClick={() => setLang(l)} className={cn('h-11 flex-1 rounded-full font-bold', lang === l ? 'bg-sun text-ink' : 'bg-white/10')}>{l === 'en' ? 'English' : 'മലയാളം'}</button>)}
              </div>
              <LinkButton href={`tel:${GROUP_TEL}`} variant="alert" size="lg"><Phone size={18} weight="fill" /> Emergency 24×7</LinkButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

function MegaCol({ node }: { node: NavNode }) {
  return (
    <div>
      <a href={`#${node.path}`} className="font-display text-lg font-semibold hover:text-peacock-600">{node.title}</a>
      {node.children && <ul className="mt-2 space-y-1.5">{node.children.slice(0, 5).map((c) => <li key={c.path}><a href={`#${c.path}`} className="text-[15px] text-muted hover:text-ink">{c.title}</a></li>)}{node.children.length > 5 && <li><a href={`#${node.path}`} className="text-[15px] font-bold text-peacock-600">All {node.children.length} →</a></li>}</ul>}
    </div>
  )
}
