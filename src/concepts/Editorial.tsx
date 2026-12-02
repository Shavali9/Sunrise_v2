import { ArrowRight, ArrowUpRight, CalendarPlus, MagnifyingGlass, Phone } from '@phosphor-icons/react'
import { useState, type ReactNode } from 'react'
import { Link } from '../router'
import { Logo } from '../components/ui/logo'
import { allPackages, departments, facilityList, GROUP_PHONE, GROUP_TEL, img, posts } from '../content'
import { SplineKnot } from './SplineKnot'
import { hospitals } from '../data'
import { cn } from '../lib/cn'
import { ConceptFooter, MenuButton, mainNav, MobileMenu, Shell, useConceptTitle } from './shell'

/**
 * Concept 3 — Editorial Authority.
 * Principle: specialist work deserves room. Large type, full-bleed photography, one idea per screen,
 * stories (a procedure, a centre, a department) as the entry points rather than a menu of boxes.
 */

export function EditorialHeader({ flush }: { flush?: boolean } = {}) {
  const [open, setOpen] = useState(false)
  return (
    <header className={cn('on-dark absolute inset-x-0 z-40 text-white', flush ? 'top-0' : 'top-[44px]')}>
      <div className="mx-auto flex h-20 max-w-[1440px] items-center gap-8 px-5 md:px-10">
        <Link to="/concepts/editorial" aria-label="Sunrise Group of Hospitals, home" className="flex shrink-0 items-center"><Logo variant="white" className="h-11" /></Link>
        <nav aria-label="Main" className="ml-6 hidden items-center gap-7 lg:flex">
          {mainNav.slice(0, 5).map((n) => <Link key={n.to} to={n.to} className="whitespace-nowrap py-2 text-[15px] font-bold text-white/85 underline-offset-8 hover:text-white hover:underline">{n.label}</Link>)}
        </nav>
        <div className="ml-auto flex items-center gap-3">
          <Link to="/book" className="hidden h-12 items-center gap-2 whitespace-nowrap border-b-2 border-sun px-1 font-bold hover:text-sun sm:flex">Book appointment <ArrowUpRight size={18} weight="bold" /></Link>
          <MenuButton onClick={() => setOpen(true)} className="text-white hover:bg-white/10" />
        </div>
      </div>
      <MobileMenu open={open} onClose={() => setOpen(false)} dark />
    </header>
  )
}

function HeroSearch() {
  const [q, setQ] = useState('')
  return (
    <form role="search" onSubmit={(e) => { e.preventDefault(); window.location.hash = `#/search?q=${encodeURIComponent(q.trim())}` }} className="flex max-w-[560px] items-center border-b-2 border-white/60 focus-within:border-sun">
      <MagnifyingGlass size={22} aria-hidden className="shrink-0 text-white/70" />
      <label className="sr-only" htmlFor="ed-q">Find a specialist, treatment or condition</label>
      <input id="ed-q" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Find a specialist, treatment or condition" className="h-14 min-w-0 flex-1 bg-transparent px-3 text-lg font-semibold text-white outline-none placeholder:text-white/60" />
      <button className="h-11 shrink-0 px-2 font-bold text-sun hover:underline">Search</button>
    </form>
  )
}

const Kicker = ({ children, dark }: { children: ReactNode; dark?: boolean }) => (
  <p className={cn('mb-5 text-[13px] font-extrabold uppercase tracking-[.18em]', dark ? 'text-sun' : 'text-peacock-600')}>{children}</p>
)

type Story = { to: string; kicker: string; title: string; photo: string; alt: string }
const stories: Story[] = [
  { to: '/treatments/hernia-surgery', kicker: 'Treatment', title: 'Hernia surgery: how it is diagnosed, repaired and recovered from', photo: 'surgery', alt: 'A surgical team operating (illustrative photo)' },
  { to: '/specialities/gynaecology', kicker: 'Department', title: 'Gynaecology, obstetrics and infertility under one roof', photo: 'gynae/hero', alt: 'A doctor consulting an expectant mother (illustrative photo)' },
  { to: '/specialities/centres-of-excellence', kicker: 'Centres of excellence', title: 'Where Sunrise concentrates its specialist teams', photo: 'centres/heart', alt: 'A cardiologist reviewing an ECG (illustrative photo)' },
]

export function EditorialHome() {
  useConceptTitle('Concept 3 · Editorial Authority')
  const ch = posts.slice(0, 4)
  return (
    <Shell id="editorial">
      <EditorialHeader />

      <section className="on-dark relative flex min-h-[min(100svh,860px)] flex-col justify-end overflow-hidden bg-ink px-5 pb-12 pt-40 text-white md:px-10 md:pb-16">
        <img src={img('surgery')} alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover opacity-55" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/20" />
        <div className="relative mx-auto w-full max-w-[1440px]">
          <h1 className="max-w-[13ch] text-[clamp(3rem,9vw,8rem)] font-bold leading-[.92] tracking-[-0.045em]">Specialist care, close to home.</h1>
          <div className="mt-10 grid items-end gap-8 md:grid-cols-[1fr_auto]">
            <HeroSearch />
            <p className="max-w-[34ch] text-[15px] leading-relaxed text-white/75">Six hospitals across Kerala. The flagship at Kochi is NABH accredited. Emergency care is open 24×7.</p>
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-[1440px]">
          <Kicker>Start here</Kicker>
          <div className="grid gap-x-8 gap-y-14 lg:grid-cols-[1.4fr_1fr]">
            <Link to={stories[0].to} className="group block">
              <div className="overflow-hidden"><img src={img(stories[0].photo)} alt={stories[0].alt} loading="lazy" className="aspect-[16/10] w-full object-cover transition duration-700 group-hover:scale-[1.03] motion-reduce:group-hover:scale-100" /></div>
              <p className="mt-6 text-[13px] font-extrabold uppercase tracking-[.16em] text-peacock-600">{stories[0].kicker}</p>
              <h2 className="mt-3 max-w-[22ch] text-[clamp(1.9rem,3.6vw,3rem)] font-bold leading-[1.05] tracking-[-0.025em] text-ink group-hover:underline decoration-sun decoration-4 underline-offset-8">{stories[0].title}</h2>
            </Link>
            <div className="grid content-start gap-12">
              {stories.slice(1).map((s) => (
                <Link key={s.to} to={s.to} className="group block">
                  <div className="overflow-hidden"><img src={img(s.photo)} alt={s.alt} loading="lazy" className="aspect-[16/10] w-full object-cover transition duration-700 group-hover:scale-[1.03] motion-reduce:group-hover:scale-100" /></div>
                  <p className="mt-5 text-[13px] font-extrabold uppercase tracking-[.16em] text-peacock-600">{s.kicker}</p>
                  <h3 className="mt-2 text-[clamp(1.4rem,2.2vw,1.85rem)] font-bold leading-[1.1] tracking-[-0.02em] text-ink group-hover:underline decoration-sun decoration-4 underline-offset-8">{s.title}</h3>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-5 pb-20 md:px-10 md:pb-28">
        <div className="mx-auto grid max-w-[1440px] overflow-hidden rounded-[2rem] bg-mist lg:grid-cols-[minmax(0,1fr)_1.25fr]">
          <div className="flex flex-col justify-between gap-10 p-8 md:p-12">
            <div>
              <Kicker>Health checks</Kicker>
              <h2 className="max-w-[12ch] text-[clamp(2rem,4vw,3.4rem)] font-bold leading-[1] tracking-[-0.035em] text-ink">Know where you stand.</h2>
              <ul className="mt-8">
                {allPackages.slice(0, 4).map((p) => (
                  <li key={p.name} className="border-t border-ink/15 last:border-b">
                    <Link to="/services/health-checks" className="group flex min-h-[64px] items-center justify-between gap-4 py-3">
                      <span><span className="block text-xl font-bold leading-tight text-ink transition group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0">{p.name}</span><span className="block text-sm text-muted">{p.for}</span></span>
                      <ArrowRight size={20} weight="bold" className="shrink-0 text-peacock-600" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <Link to="/services/health-checks" className="inline-flex h-14 w-fit items-center gap-3 rounded-full bg-ink px-7 font-bold text-white hover:bg-ink-2">All health checks <ArrowRight size={18} weight="bold" /></Link>
          </div>
          <SplineKnot className="relative min-h-[360px] bg-gradient-to-br from-[#f7f7f5] to-[#e9eeee] lg:min-h-[560px]" />
        </div>
      </section>

      <section className="bg-mist px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-[1440px]">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div><Kicker>Departments</Kicker><h2 className="max-w-[16ch] text-[clamp(2.2rem,5vw,4.2rem)] font-bold leading-[1] tracking-[-0.035em] text-ink">Every speciality, in one index.</h2></div>
            <Link to="/specialities" className="inline-flex min-h-11 items-center gap-2 font-bold text-peacock-600 hover:underline">Search departments <ArrowRight size={18} weight="bold" /></Link>
          </div>
          <ul className="mt-12 grid gap-x-16 md:grid-cols-2">
            {departments.map((d) => (
              <li key={d.slug} className="border-t border-ink/15">
                <Link to={`/specialities/${d.slug}`} className="group flex min-h-[64px] items-center justify-between gap-6 py-3">
                  <span className="min-w-0 text-[clamp(1.2rem,2vw,1.7rem)] font-bold leading-tight tracking-[-0.015em] text-ink transition group-hover:translate-x-2 motion-reduce:group-hover:translate-x-0">{d.name}</span>
                  <ArrowRight size={22} weight="bold" className="shrink-0 text-peacock-600 opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="on-dark bg-ink py-20 text-white md:py-28">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10">
          <Kicker dark>Facilities</Kicker>
          <h2 className="max-w-[18ch] text-[clamp(2.2rem,5vw,4.2rem)] font-bold leading-[1] tracking-[-0.035em]">The rooms where care happens.</h2>
        </div>
        <ul className="mt-12 flex snap-x gap-5 overflow-x-auto px-5 pb-4 md:px-10">
          {facilityList.map((f) => (
            <li key={f.slug} className="w-[82vw] max-w-[520px] shrink-0 snap-start">
              <img src={img(f.img)} alt={`${f.name} (illustrative photo)`} loading="lazy" className="aspect-[4/3] w-full object-cover" />
              <h3 className="mt-5 text-2xl font-bold">{f.name}</h3>
              <p className="mt-2 max-w-[44ch] text-[15px] leading-relaxed text-white/70">{f.blurb}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-white px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-[1440px] items-center gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <img src={img('about/chairman')} alt="The chairman of Sunrise Group of Hospitals" loading="lazy" className="aspect-[4/5] w-full max-w-[520px] object-cover object-top" />
          <div>
            <Kicker>Leadership</Kicker>
            <h2 className="max-w-[16ch] text-[clamp(2.2rem,5vw,4.2rem)] font-bold leading-[1] tracking-[-0.035em] text-ink">The people behind Sunrise.</h2>
            <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-muted">Read the chairman’s message, meet the leadership team and follow the milestones that shaped the group.</p>
            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-2">
              {[['Chairman’s message', '/about/chairman'], ['Leadership team', '/about/leadership'], ['Our history', '/about/history']].map(([l, t]) => (
                <Link key={t} to={t} className="inline-flex min-h-11 items-center gap-2 border-b-2 border-sun font-bold text-ink hover:text-peacock-600">{l} <ArrowUpRight size={18} weight="bold" /></Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-mist px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-[1440px]">
          <Kicker>Network</Kicker>
          <ul>
            {hospitals.map((h) => (
              <li key={h.id} className="border-t border-ink/15 last:border-b">
                <Link to={`/hospitals/${h.id}`} className="group grid items-baseline gap-2 py-6 md:grid-cols-[1.4fr_1fr_auto] md:gap-8">
                  <span className="text-[clamp(2rem,5.5vw,4.6rem)] font-bold leading-none tracking-[-0.04em] text-ink transition group-hover:text-peacock-600">{h.town}</span>
                  <span className="text-[15px] text-muted">{h.district} · {h.note}</span>
                  <span className="inline-flex items-center gap-2 font-bold text-peacock-600">View hospital <ArrowRight size={18} weight="bold" /></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-[1440px]">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div><Kicker>Health hub</Kicker><h2 className="max-w-[14ch] text-[clamp(2.2rem,5vw,4.2rem)] font-bold leading-[1] tracking-[-0.035em] text-ink">Clear answers to common questions.</h2></div>
            <Link to="/health-hub" className="inline-flex min-h-11 items-center gap-2 font-bold text-peacock-600 hover:underline">All articles <ArrowRight size={18} weight="bold" /></Link>
          </div>
          <ul className="mt-10">
            {ch.map((p) => (
              <li key={p.slug} className="border-t border-ink/15 last:border-b">
                <Link to={`/health-hub/${p.slug}`} className="group grid gap-2 py-6 md:grid-cols-[180px_1fr_auto] md:items-baseline md:gap-8">
                  <span className="text-[13px] font-extrabold uppercase tracking-[.14em] text-peacock-600">{p.cat}</span>
                  <span className="text-[clamp(1.4rem,2.6vw,2.2rem)] font-bold leading-tight tracking-[-0.02em] text-ink group-hover:underline decoration-sun decoration-4 underline-offset-8">{p.title}</span>
                  <span className="text-[15px] text-muted">{p.mins} min read</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="on-dark bg-ink px-5 py-20 text-white md:px-10 md:py-28">
        <div className="mx-auto max-w-[1440px]">
          <h2 className="max-w-[16ch] text-[clamp(2.6rem,7vw,6rem)] font-bold leading-[.95] tracking-[-0.045em]">See a specialist this week.</h2>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link to="/book" className="flex h-14 items-center gap-2 rounded-full bg-sun px-8 text-base font-bold text-ink hover:bg-sun-300"><CalendarPlus size={20} weight="bold" /> Book appointment</Link>
            <a href={`tel:${GROUP_TEL}`} className="flex h-14 items-center gap-2 rounded-full px-8 text-base font-bold ring-2 ring-white/40 hover:ring-white"><Phone size={20} weight="bold" /> {GROUP_PHONE}</a>
          </div>
        </div>
      </section>

      <ConceptFooter tone="dark" />
    </Shell>
  )
}
