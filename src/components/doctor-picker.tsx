import { CaretDown, CheckCircle, MagnifyingGlass, UserCirclePlus, X } from '@phosphor-icons/react'
import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { getDept, img, type BranchDoctor } from '../content'
import { cn } from '../lib/cn'

/**
 * Step-1 doctor choice for /book: the current choice is shown as a card (with a remove button),
 * and other doctors are found through a searchable combobox instead of a long list.
 * ARIA 1.2 combobox pattern: ↑/↓ move, Enter selects, Esc closes, Home/End jump.
 */
type Opt = { slug: string; name: string; sub: string; photo?: string }
export function DoctorPicker({ doctors, value, onChange, town }: { doctors: BranchDoctor[]; value: string; onChange: (slug: string) => void; town: string }) {
  const uid = useId()
  const listId = `${uid}-list`
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState('')
  const [active, setActive] = useState(0)
  const wrap = useRef<HTMLDivElement>(null)
  const chosen = doctors.find((d) => d.slug === value)

  // Options: "First available" (only when a doctor is chosen), then the other doctors matching the search.
  const options = useMemo<Opt[]>(() => {
    const term = q.trim().toLowerCase()
    const list = doctors.filter((d) => d.slug !== value && (!term || `${d.name} ${d.area} ${getDept(d.dept)?.name ?? ''}`.toLowerCase().includes(term)))
    const any = value && !term ? [{ slug: '', name: 'First available doctor', sub: 'We match you to the right department' }] : []
    return [...any, ...list.map((d) => ({ slug: d.slug, name: d.name, sub: getDept(d.dept)?.name ?? d.area, photo: d.photo }))]
  }, [doctors, value, q])

  useEffect(() => { setActive(0) }, [q, open])
  useEffect(() => { if (open) document.getElementById(`${uid}-opt-${active}`)?.scrollIntoView({ block: 'nearest' }) }, [active, open, uid])
  useEffect(() => {
    const onDown = (e: MouseEvent) => { if (wrap.current && !wrap.current.contains(e.target as Node)) setOpen(false) }
    document.addEventListener('mousedown', onDown)
    return () => document.removeEventListener('mousedown', onDown)
  }, [])

  const pick = (slug: string) => { onChange(slug); setQ(''); setOpen(false) }
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); if (!open) setOpen(true); else setActive((a) => Math.min(a + 1, options.length - 1)) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)) }
    else if (e.key === 'Home' && open) { e.preventDefault(); setActive(0) }
    else if (e.key === 'End' && open) { e.preventDefault(); setActive(options.length - 1) }
    else if (e.key === 'Enter' && open && options[active]) { e.preventDefault(); pick(options[active].slug) }
    else if (e.key === 'Escape' && open) { e.preventDefault(); setOpen(false) }
  }

  return (
    <fieldset className="min-w-0">
      <legend className="mb-2 text-sm font-bold text-ink">Doctor <span className="font-normal text-muted">(optional)</span></legend>

      {/* Current choice */}
      <div className="flex items-center gap-3 rounded-2xl bg-peacock-100 p-3 ring-1 ring-peacock-600" aria-live="polite">
        {chosen?.photo
          ? <img src={img(chosen.photo)} alt="" className="h-16 w-16 shrink-0 rounded-xl bg-mist object-cover object-top" />
          : <span className="grid h-16 w-16 shrink-0 place-items-center rounded-xl bg-white text-peacock-600"><UserCirclePlus size={32} weight="duotone" aria-hidden /></span>}
        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[.12em] text-peacock-600"><CheckCircle size={14} weight="fill" aria-hidden /> Selected</p>
          <p className="line-clamp-2 text-lg font-bold leading-tight text-ink">{chosen ? chosen.name : 'First available doctor'}</p>
          <p className="line-clamp-2 text-sm text-muted">{chosen ? `${getDept(chosen.dept)?.name} · Sunrise ${town}` : 'We match you to the right department'}</p>
        </div>
        {chosen && (
          <button type="button" onClick={() => onChange('')} aria-label={`Remove ${chosen.name}, use first available doctor`} className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-ink ring-1 ring-line transition hover:bg-ink hover:text-white">
            <X size={18} weight="bold" aria-hidden />
          </button>
        )}
      </div>

      {/* Search other doctors */}
      {doctors.length > 0 ? (
        <div ref={wrap} className="relative mt-4">
          <label htmlFor={`${uid}-input`} className="mb-1.5 block text-sm font-bold text-ink">{chosen ? 'Choose a different doctor' : 'Choose a doctor'}</label>
          <div className="relative">
            <MagnifyingGlass size={20} weight="bold" aria-hidden className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
            <input
              id={`${uid}-input`} role="combobox" aria-expanded={open} aria-controls={listId} aria-autocomplete="list" aria-haspopup="listbox"
              aria-activedescendant={open && options[active] ? `${uid}-opt-${active}` : undefined}
              value={q} autoComplete="off" placeholder="Search by name or speciality"
              onChange={(e) => { setQ(e.target.value); setOpen(true) }} onFocus={() => setOpen(true)} onKeyDown={onKey}
              className="h-14 w-full rounded-2xl bg-white pl-12 pr-14 text-[16px] font-semibold text-ink outline-none ring-1 ring-line transition placeholder:font-medium placeholder:text-muted focus:ring-2 focus:ring-peacock-600"
            />
            <button type="button" tabIndex={-1} aria-label={open ? 'Close doctor list' : 'Open doctor list'} onClick={() => setOpen((o) => !o)} className="absolute right-1.5 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-xl text-muted hover:text-ink">
              <CaretDown size={18} weight="bold" aria-hidden className={cn('transition-transform', open && 'rotate-180')} />
            </button>
          </div>
          {open && (
            <ul id={listId} role="listbox" aria-label="Doctors" className="absolute left-0 right-0 z-30 mt-2 max-h-72 overflow-y-auto overscroll-contain rounded-2xl bg-white p-1.5 shadow-[0_24px_60px_-24px_rgba(6,42,51,.45)] ring-1 ring-line">
              {options.length === 0 && <li role="presentation" className="px-4 py-5 text-center text-sm text-muted">No doctor matches “{q}”. Try a speciality, or keep “first available”.</li>}
              {options.map((o, i) => (
                <li
                  key={o.slug || 'any'} id={`${uid}-opt-${i}`} role="option" aria-selected={i === active}
                  onMouseDown={(e) => e.preventDefault()} onClick={() => pick(o.slug)} onMouseMove={() => setActive(i)}
                  className={cn('flex min-h-[56px] cursor-pointer items-center gap-3 rounded-xl px-3 py-2', i === active ? 'bg-mist' : 'bg-white')}
                >
                  {o.photo
                    ? <img src={img(o.photo)} alt="" className="h-10 w-10 shrink-0 rounded-lg bg-mist object-cover object-top" />
                    : <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-peacock-100 text-peacock-600"><UserCirclePlus size={22} weight="duotone" aria-hidden /></span>}
                  <span className="min-w-0"><span className="block truncate font-bold text-ink">{o.name}</span><span className="block truncate text-sm text-muted">{o.sub}</span></span>
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : (
        <p className="mt-4 rounded-2xl bg-mist p-4 text-sm text-muted">The doctor list for Sunrise {town} will be added soon. Continue and we’ll match you to the right doctor.</p>
      )}
    </fieldset>
  )
}
