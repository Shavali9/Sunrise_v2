import { ArrowRight, CalendarPlus, Globe, MapPin, MagnifyingGlass, Phone, Siren, TestTube } from '@phosphor-icons/react'
import { useId, useMemo, useRef, useState, type ReactNode } from 'react'
import { Link } from '../router'
import { Logo } from '../components/ui/logo'
import { DeptIcon } from '../components/med-icons'
import { allDoctors, departments, featuredDoctors, GROUP_PHONE, GROUP_TEL, img, posts, symptoms, treatments } from '../content'
import { hospitals } from '../data'
import { cn } from '../lib/cn'
import { ConceptFooter, MenuButton, mainNav, MobileMenu, SearchLink, Shell, useConceptTitle } from './shell'

/**
 * Concept 1 — Clinical Clarity.
 * Principle: a patient arrives with a task. The page answers "find a doctor / department / treatment" before anything else.
 * White canvas, one action colour (peacock), Sunrise yellow only for the primary button and focus. No scroll tricks.
 */

export function ClarityHeader() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur">
      <div className="hidden bg-mist text-[13px] font-bold text-ink/80 lg:block">
        <div className="mx-auto flex h-9 max-w-[1320px] items-center gap-6 px-5">
          <a href={`tel:${GROUP_TEL}`} className="flex items-center gap-2 text-alert"><Siren size={16} weight="fill" /> Emergency 24×7 · {GROUP_PHONE}</a>
          <Link to="/contact/locations" className="hover:underline">Locations</Link>
          <Link to="/international" className="hover:underline">International patients</Link>
          <Link to="/health-hub" className="hover:underline">Health hub</Link>
          <span className="ml-auto">English · മലയാളം</span>
        </div>
      </div>
      <div className="mx-auto flex h-[72px] max-w-[1320px] items-center gap-6 px-5">
        <Link to="/concepts/clarity" aria-label="Sunrise Group of Hospitals, home" className="flex shrink-0 items-center"><Logo className="h-11" /></Link>
        <nav aria-label="Main" className="ml-4 hidden items-center gap-1 lg:flex">
          {mainNav.slice(0, 4).map((n) => <Link key={n.to} to={n.to} className="whitespace-nowrap rounded-lg px-3 py-2 text-[15px] font-bold text-ink hover:bg-mist hover:text-peacock-600">{n.label}</Link>)}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <SearchLink className="text-ink hover:bg-mist" />
          <Link to="/book" className="hidden h-12 items-center gap-2 whitespace-nowrap rounded-full bg-sun px-5 font-bold text-ink hover:bg-sun-300 sm:flex"><CalendarPlus size={20} weight="bold" /> Book appointment</Link>
          <MenuButton onClick={() => setOpen(true)} className="text-ink hover:bg-mist" />
        </div>
      </div>
      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </header>
  )
}

type Kind = 'Doctor' | 'Department' | 'Treatment' | 'Symptom'
const kinds: Kind[] = ['Doctor', 'Department', 'Treatment', 'Symptom']
type Opt = { label: string; sub?: string; to: string }
const optionsFor = (k: Kind): Opt[] => {
  switch (k) {
    case 'Doctor': return allDoctors.map((d) => ({ label: d.name, sub: d.area, to: `/doctors/${d.slug}` }))
    case 'Department': return departments.map((d) => ({ label: d.name, sub: d.blurb, to: `/specialities/${d.slug}` }))
    case 'Treatment': return treatments.map((t) => ({ label: t.name, sub: t.summary.slice(0, 80) + '…', to: `/treatments/${t.slug}` }))
    case 'Symptom': return symptoms.map((s) => ({ label: s.name, sub: s.hint, to: `/symptoms/${s.slug}` }))
  }
}

/** Tabbed search with an ARIA combobox: type to filter, ↑/↓ to move, Enter to open, Esc to close. */
function FinderSearch() {
  const [kind, setKind] = useState<Kind>('Doctor')
  const [q, setQ] = useState('')
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const listId = useId()
  const inputRef = useRef<HTMLInputElement>(null)
  const all = useMemo(() => optionsFor(kind), [kind])
  const shown = useMemo(() => {
    const t = q.trim().toLowerCase()
    return (t ? all.filter((o) => o.label.toLowerCase().includes(t) || o.sub?.toLowerCase().includes(t)) : all).slice(0, 7)
  }, [all, q])
  const go = (o?: Opt) => { window.location.hash = o ? `#${o.to}` : `#/search?q=${encodeURIComponent(q.trim())}` }

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setOpen(true); setActive((a) => Math.min(a + 1, shown.length - 1)) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)) }
    else if (e.key === 'Enter') { e.preventDefault(); go(open && shown[active] ? shown[active] : undefined) }
    else if (e.key === 'Escape') setOpen(false)
  }

  return (
    <div className="rounded-3xl bg-white p-3 shadow-[0_24px_60px_-24px_rgba(6,42,51,.35)] ring-1 ring-line">
      <div role="tablist" aria-label="Search by" className="flex gap-1 overflow-x-auto p-1">
        {kinds.map((k) => (
          <button key={k} role="tab" aria-selected={kind === k} onClick={() => { setKind(k); setActive(0); inputRef.current?.focus() }}
            className={cn('h-11 shrink-0 rounded-full px-4 text-[15px] font-bold', kind === k ? 'bg-ink text-white' : 'text-ink/70 hover:bg-mist')}>{k}</button>
        ))}
      </div>
      <div className="relative mt-2">
        <MagnifyingGlass size={22} aria-hidden className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
        <input
          ref={inputRef} role="combobox" aria-expanded={open && shown.length > 0} aria-controls={listId} aria-autocomplete="list"
          aria-activedescendant={open && shown[active] ? `${listId}-${active}` : undefined}
          aria-label={`Search ${kind.toLowerCase()}`}
          value={q} onChange={(e) => { setQ(e.target.value); setActive(0); setOpen(true) }} onFocus={() => setOpen(true)} onBlur={() => setTimeout(() => setOpen(false), 120)} onKeyDown={onKey}
          placeholder={kind === 'Doctor' ? 'Name or speciality' : kind === 'Department' ? 'For example, Orthopaedics' : kind === 'Treatment' ? 'For example, hernia surgery' : 'For example, chest pain'}
          className="h-16 w-full rounded-2xl bg-mist pl-12 pr-28 text-[16px] sm:pr-32 sm:text-[17px] font-bold text-ink outline-none ring-2 ring-transparent placeholder:font-semibold placeholder:text-muted focus:bg-white focus:ring-peacock-600"
        />
        <button onClick={() => go(open && shown[active] ? shown[active] : undefined)} className="absolute right-2 top-2 h-12 rounded-xl bg-peacock-600 px-4 sm:px-5 font-bold text-white hover:bg-peacock">Search</button>
        {open && shown.length > 0 && (
          <ul id={listId} role="listbox" aria-label={`${kind} suggestions`} className="absolute inset-x-0 top-full z-20 mt-2 max-h-80 overflow-y-auto rounded-2xl bg-white p-2 shadow-[0_24px_60px_-20px_rgba(6,42,51,.4)] ring-1 ring-line">
            {shown.map((o, i) => (
              <li key={o.to} id={`${listId}-${i}`} role="option" aria-selected={i === active} onMouseDown={(e) => { e.preventDefault(); go(o) }} onMouseEnter={() => setActive(i)}
                className={cn('flex min-h-12 cursor-pointer flex-col justify-center rounded-xl px-4 py-2', i === active && 'bg-mist')}>
                <span className="font-bold text-ink">{o.label}</span>
                {o.sub && <span className="line-clamp-1 text-sm text-muted">{o.sub}</span>}
              </li>
            ))}
          </ul>
        )}
      </div>
      <p className="px-2 pb-1 pt-3 text-sm font-semibold text-muted">Not sure where to start? <Link to="/contact" className="text-peacock-600 underline">Ask our care team</Link></p>
    </div>
  )
}

function Tile({ to, icon, title, sub, tone }: { to: string; icon: ReactNode; title: string; sub: string; tone?: 'alert' }) {
  const body = (
    <>
      <span className={cn('flex h-12 w-12 items-center justify-center rounded-xl', tone === 'alert' ? 'bg-alert text-white' : 'bg-peacock-100 text-peacock-600')}>{icon}</span>
      <span className="mt-4 block text-lg font-extrabold text-ink">{title}</span>
      <span className="mt-1 block text-[15px] leading-snug text-muted">{sub}</span>
    </>
  )
  const cls = 'group block min-h-[44px] rounded-2xl bg-white p-5 ring-1 ring-line transition hover:ring-2 hover:ring-peacock-600'
  return to.startsWith('tel:') ? <a href={to} className={cls}>{body}</a> : <Link to={to} className={cls}>{body}</Link>
}

const H2 = ({ children }: { children: ReactNode }) => <h2 className="text-[clamp(1.7rem,3.2vw,2.5rem)] font-bold leading-tight tracking-[-0.02em] text-ink">{children}</h2>

export function ClarityHome() {
  useConceptTitle('Concept 1 · Clinical Clarity')
  const popular = ['general-surgery', 'gynaecology', 'orthopaedics', 'cardiology', 'paediatrics', 'urology', 'nephrology', 'neurology', 'gastroenterology', 'ent', 'dermatology', 'emergency-medicine']
    .map((s) => departments.find((d) => d.slug === s)!)
  return (
    <Shell id="clarity">
      <ClarityHeader />

      <section className="bg-gradient-to-b from-mist to-white px-5 pb-14 pt-10 md:pb-20 md:pt-16">
        <div className="mx-auto grid max-w-[1320px] items-center gap-10 lg:grid-cols-[1.1fr_.9fr] lg:gap-14">
          <div className="min-w-0">
            <p className="mb-4 text-[15px] font-extrabold text-peacock-600">Sunrise Group of Hospitals · Kerala</p>
            <h1 className="max-w-[16ch] text-[clamp(2.4rem,5.2vw,4.2rem)] font-bold leading-[1.02] tracking-[-0.03em] text-ink">Find the right care, faster.</h1>
            <p className="mt-5 max-w-[48ch] text-lg leading-relaxed text-muted">Search for a doctor, department, treatment or symptom across our six hospitals. Emergency care is open 24×7.</p>
            <div className="mt-8"><FinderSearch /></div>
          </div>
          <div className="relative">
            <img src={img('consult')} alt="A doctor and nurse reviewing a patient's file (illustrative photo)" className="aspect-[4/3] w-full rounded-3xl object-cover lg:aspect-[4/4.2]" />
            <a href={`tel:${GROUP_TEL}`} className="absolute -bottom-5 left-4 flex items-center gap-3 rounded-2xl bg-white p-4 pr-6 shadow-[0_16px_40px_-16px_rgba(6,42,51,.5)] ring-1 ring-line sm:left-8">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-alert text-white"><Siren size={24} weight="fill" /></span>
              <span><span className="block text-sm font-bold text-muted">Emergency, 24×7</span><span className="block text-lg font-extrabold text-ink">{GROUP_PHONE}</span></span>
            </a>
          </div>
        </div>
      </section>

      <section aria-label="Quick actions" className="px-5 pb-16 pt-10 md:pb-24">
        <div className="mx-auto grid max-w-[1320px] gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Tile to="/book" icon={<CalendarPlus size={26} weight="duotone" />} title="Book an appointment" sub="Choose a hospital, department and doctor." />
          <Tile to="/services/health-checks" icon={<TestTube size={26} weight="duotone" />} title="Health check packages" sub="Plans by age and need." />
          <Tile to="/international" icon={<Globe size={26} weight="duotone" />} title="International patients" sub="Travel, visa and virtual consultation support." />
          <Tile to="/contact/locations" icon={<MapPin size={26} weight="duotone" />} title="Locations and hours" sub="Six hospitals across Kerala." />
        </div>
      </section>

      <section className="bg-white px-5 py-16 md:py-24">
        <div className="mx-auto max-w-[1320px]">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <H2>Browse by department</H2>
            <Link to="/specialities" className="inline-flex min-h-11 items-center gap-2 font-bold text-peacock-600 hover:underline">All {departments.length} departments <ArrowRight size={18} weight="bold" /></Link>
          </div>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {popular.map((d) => (
              <li key={d.slug}>
                <Link to={`/specialities/${d.slug}`} className="group flex min-h-[72px] items-center gap-4 rounded-2xl bg-mist p-4 transition hover:bg-peacock-100">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-peacock-600">{<DeptIcon slug={d.slug} size={26} />}</span>
                  <span className="min-w-0 text-[16px] font-bold leading-snug text-ink">{d.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-5 py-16 md:py-24">
        <div className="mx-auto max-w-[1320px]">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <H2>Meet our doctors</H2>
            <Link to="/doctors" className="inline-flex min-h-11 items-center gap-2 font-bold text-peacock-600 hover:underline">Find a doctor <ArrowRight size={18} weight="bold" /></Link>
          </div>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featuredDoctors.slice(0, 4).map((d) => (
              <li key={d.slug} className="flex flex-col rounded-2xl bg-white p-4 ring-1 ring-line">
                <img src={img(d.photo!)} alt={d.name} loading="lazy" className="aspect-[4/4] w-full rounded-xl bg-mist object-cover object-top" />
                <h3 className="mt-4 text-lg font-extrabold leading-snug text-ink">{d.name}</h3>
                <p className="mt-1 line-clamp-2 text-[15px] text-muted">{d.area}</p>
                <div className="mt-auto flex gap-2 pt-4">
                  <Link to={`/doctors/${d.slug}`} className="flex h-11 flex-1 items-center justify-center rounded-full font-bold text-ink ring-1 ring-line hover:ring-peacock-600">Profile</Link>
                  <Link to={`/book?doctor=${d.slug}`} className="flex h-11 flex-1 items-center justify-center rounded-full bg-sun font-bold text-ink hover:bg-sun-300">Book</Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-ink px-5 py-16 text-white md:py-20">
        <dl className="mx-auto grid max-w-[1320px] gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {[['6', 'hospitals across Kerala'], ['24×7', 'emergency care'], ['NABH', 'accredited flagship in Kochi'], ['300+', 'doctors across the group']].map(([n, l]) => (
            <div key={l} className="border-l-2 border-sun pl-5">
              <dt className="text-[clamp(2.2rem,4vw,3.2rem)] font-bold leading-none tracking-[-0.02em]">{n}</dt>
              <dd className="mt-2 text-[15px] text-white/75">{l}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="px-5 py-16 md:py-24">
        <div className="mx-auto max-w-[1320px]">
          <H2>Our hospitals</H2>
          <ul className="mt-8 divide-y divide-line overflow-hidden rounded-3xl bg-white ring-1 ring-line">
            {hospitals.map((h) => (
              <li key={h.id}>
                <Link to={`/hospitals/${h.id}`} className="grid min-h-[72px] items-center gap-2 px-5 py-4 hover:bg-mist md:grid-cols-[1fr_1.2fr_auto] md:gap-6">
                  <span className="text-lg font-extrabold text-ink">Sunrise {h.town}</span>
                  <span className="text-[15px] text-muted">{h.district} · {h.note}</span>
                  <span className="flex items-center gap-2 font-bold text-peacock-600"><Phone size={18} weight="bold" /> {h.phone ?? GROUP_PHONE}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white px-5 py-16 md:py-24">
        <div className="mx-auto max-w-[1320px]">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <H2>From the health hub</H2>
            <Link to="/health-hub" className="inline-flex min-h-11 items-center gap-2 font-bold text-peacock-600 hover:underline">All articles <ArrowRight size={18} weight="bold" /></Link>
          </div>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {posts.slice(0, 3).map((p) => (
              <li key={p.slug}>
                <Link to={`/health-hub/${p.slug}`} className="block h-full rounded-2xl bg-mist p-6 transition hover:bg-peacock-100">
                  <p className="text-sm font-extrabold text-peacock-600">{p.cat} · {p.mins} min read</p>
                  <h3 className="mt-3 text-xl font-bold leading-snug text-ink">{p.title}</h3>
                  <p className="mt-3 line-clamp-3 text-[15px] leading-relaxed text-muted">{p.intro}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-5 py-16 md:py-24">
        <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-6 rounded-3xl bg-peacock-600 p-8 text-white md:p-12">
          <div>
            <h2 className="max-w-[24ch] text-[clamp(1.6rem,3vw,2.4rem)] font-bold leading-tight">Coming from abroad? Share your reports before you travel.</h2>
            <p className="mt-3 max-w-[56ch] text-white/80">A Sunrise doctor reviews your case and our team helps with the visa letter, travel and arrival.</p>
          </div>
          <Link to="/international" className="flex h-14 items-center gap-2 rounded-full bg-sun px-7 font-bold text-ink hover:bg-sun-300">International patients <ArrowRight size={18} weight="bold" /></Link>
        </div>
      </section>

      <ConceptFooter tone="light" />
    </Shell>
  )
}
