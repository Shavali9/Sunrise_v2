import { ArrowRight, Baby, CalendarPlus, FirstAid, Globe, HeartStraight, Phone, Siren, TestTube, WhatsappLogo } from '@phosphor-icons/react'
import { useState, type ReactNode } from 'react'
import { Link } from '../router'
import { Logo, Mark } from '../components/ui/logo'
import { featuredDoctors, GROUP_PHONE, GROUP_TEL, GROUP_WA, img, posts } from '../content'
import { hospitals } from '../data'
import { cn } from '../lib/cn'
import { ConceptFooter, MenuButton, mainNav, MobileMenu, SearchLink, Shell, useConceptTitle } from './shell'

/**
 * Concept 2 — Human Warmth.
 * Principle: people arrive worried. Start from their situation, in plain words, with people in the pictures.
 * Signature: the arch ("sunrise window") crop for every photo, on a generous Sunrise-yellow field.
 */

export function WarmthHeader() {
  const [open, setOpen] = useState(false)
  return (
    <header className="absolute inset-x-0 top-[44px] z-40 px-3 pt-3 sm:px-5">
      <div className="mx-auto flex h-[68px] max-w-[1320px] items-center gap-4 rounded-full bg-white pl-6 pr-2 shadow-[0_10px_30px_-14px_rgba(6,42,51,.35)]">
        <Link to="/concepts/warmth" aria-label="Sunrise Group of Hospitals, home" className="flex shrink-0 items-center"><Logo className="h-10" /></Link>
        <nav aria-label="Main" className="mx-auto hidden items-center lg:flex">
          {mainNav.slice(0, 4).map((n) => <Link key={n.to} to={n.to} className="whitespace-nowrap rounded-full px-3 py-2.5 text-[15px] font-bold text-ink hover:bg-sun/40 xl:px-4">{n.label}</Link>)}
        </nav>
        <div className="ml-auto flex items-center gap-1 lg:ml-0">
          <SearchLink className="text-ink hover:bg-mist" />
          <Link to="/book" className="hidden h-12 items-center gap-2 whitespace-nowrap rounded-full bg-ink px-5 font-bold text-white hover:bg-ink-2 sm:flex"><CalendarPlus size={20} weight="bold" /> Book a visit</Link>
          <MenuButton onClick={() => setOpen(true)} className="text-ink hover:bg-mist" />
        </div>
      </div>
      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </header>
  )
}

const Arch = ({ src, alt, className }: { src: string; alt: string; className?: string }) => (
  <img src={img(src)} alt={alt} loading="lazy" className={cn('w-full rounded-t-[999px] rounded-b-[2rem] object-cover', className)} />
)

type Need = { to: string; title: string; sub: string; icon: ReactNode; bg: string }
const needs: Need[] = [
  { to: '/specialities/gynaecology', title: 'I’m expecting', sub: 'Pregnancy, birth and women’s health', icon: <Baby size={30} weight="duotone" />, bg: 'bg-white' },
  { to: '/specialities/paediatrics', title: 'My child is unwell', sub: 'Newborns to teenagers', icon: <HeartStraight size={30} weight="duotone" />, bg: 'bg-peacock-100' },
  { to: '/symptoms', title: 'I have a symptom', sub: 'Find out who to see', icon: <FirstAid size={30} weight="duotone" />, bg: 'bg-sun-300' },
  { to: '/services/health-checks', title: 'I want a health check', sub: 'Packages for every age', icon: <TestTube size={30} weight="duotone" />, bg: 'bg-white' },
  { to: '/international', title: 'I’m coming from abroad', sub: 'We help with travel and visas', icon: <Globe size={30} weight="duotone" />, bg: 'bg-peacock-100' },
  { to: `tel:${GROUP_TEL}`, title: 'It’s an emergency', sub: `Call ${GROUP_PHONE}, 24×7`, icon: <Siren size={30} weight="fill" />, bg: 'bg-alert text-white' },
]

const centres = [
  { name: 'Heart care', photo: 'centres/heart' }, { name: 'Kidney care', photo: 'centres/kidney-care' }, { name: 'Mother and child', photo: 'centres/mother-child' },
  { name: 'Bones and joints', photo: 'centres/ortho' }, { name: 'Keyhole surgery', photo: 'centres/minimal-access' }, { name: 'Fertility', photo: 'centres/ivf' },
]

export function WarmthHome() {
  useConceptTitle('Concept 2 · Human Warmth')
  return (
    <Shell id="warmth">
      <WarmthHeader />

      <section className="relative overflow-hidden bg-sun px-5 pb-0 pt-[150px] md:pt-[170px]">
        <Mark className="pointer-events-none absolute -right-10 top-24 h-[520px] opacity-[.18]" />
        <div className="relative mx-auto grid max-w-[1320px] items-end gap-6 lg:grid-cols-[1.05fr_.95fr]">
          <div className="min-w-0 pb-12 md:pb-20">
            <p className="mb-5 inline-flex rounded-full bg-white/60 px-4 py-2 text-[15px] font-extrabold text-ink">Sunrise Group of Hospitals, Kerala</p>
            <h1 className="max-w-[14ch] text-[clamp(2.6rem,6vw,5rem)] font-bold leading-[1] tracking-[-0.035em] text-ink">Care that feels close to home.</h1>
            <p className="mt-6 max-w-[44ch] text-xl leading-relaxed text-ink/80">Tell us what you need. We’ll help you find the right doctor, at the hospital nearest to you.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/book" className="flex h-14 items-center gap-2 rounded-full bg-ink px-7 text-base font-bold text-white hover:bg-ink-2"><CalendarPlus size={20} weight="bold" /> Book an appointment</Link>
              <a href={`tel:${GROUP_TEL}`} className="flex h-14 items-center gap-2 rounded-full bg-white px-7 text-base font-bold text-ink hover:bg-white/80"><Phone size={20} weight="bold" /> {GROUP_PHONE}</a>
            </div>
          </div>
          <div className="grid grid-cols-[1fr_1.2fr_1fr] items-end gap-3 sm:gap-4">
            <Arch src="centres/ortho" alt="A physiotherapist helping a patient with their leg (illustrative photo)" className="aspect-[3/5]" />
            <Arch src="centres/mother-child" alt="A smiling mother holding her newborn (illustrative photo)" className="aspect-[3/6.2]" />
            <Arch src="centres/womens" alt="A doctor talking with an expectant mother (illustrative photo)" className="aspect-[3/4.4]" />
          </div>
        </div>
      </section>

      <section className="bg-mist px-5 py-16 md:py-24">
        <div className="mx-auto max-w-[1320px]">
          <h2 className="max-w-[18ch] text-[clamp(2rem,4vw,3.2rem)] font-bold leading-[1.05] tracking-[-0.03em] text-ink">How can we help today?</h2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {needs.map((n) => {
              const cls = cn('group flex min-h-[148px] items-center gap-5 rounded-[2rem] p-6 transition hover:-translate-y-1 motion-reduce:hover:translate-y-0', n.bg)
              const inner = (
                <>
                  <span className={cn('flex h-16 w-16 shrink-0 items-center justify-center rounded-full', n.bg.includes('alert') ? 'bg-white/20' : 'bg-sun text-ink')}>{n.icon}</span>
                  <span className="min-w-0">
                    <span className="block text-[22px] font-bold leading-tight">{n.title}</span>
                    <span className={cn('mt-1 block text-[16px] leading-snug', n.bg.includes('alert') ? 'text-white/85' : 'text-ink/70')}>{n.sub}</span>
                  </span>
                  <ArrowRight size={22} weight="bold" className="ml-auto shrink-0 transition group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0" />
                </>
              )
              return <li key={n.title}>{n.to.startsWith('tel:') ? <a href={n.to} className={cls}>{inner}</a> : <Link to={n.to} className={cls}>{inner}</Link>}</li>
            })}
          </ul>
        </div>
      </section>

      <section className="px-5 py-16 md:py-24">
        <div className="mx-auto grid max-w-[1320px] gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
          <div>
            <h2 className="max-w-[12ch] text-[clamp(2rem,4vw,3.2rem)] font-bold leading-[1.05] tracking-[-0.03em] text-ink">What to expect when you visit</h2>
            <p className="mt-5 max-w-[40ch] text-lg leading-relaxed text-muted">No jargon and no guesswork. Here is how a visit works.</p>
          </div>
          <ol className="grid gap-4 sm:grid-cols-3">
            {[
              ['Reach us your way', 'Book online, call the hospital, or message us on WhatsApp.'],
              ['Meet your doctor', 'Pick the hospital and doctor, then come in at the time you chose.'],
              ['Get your reports on your phone', 'Results are shared by SMS or WhatsApp link, or you can collect them at the hospital.'],
            ].map(([t, d], i) => (
              <li key={t} className="rounded-[2rem] bg-sun-300/50 p-6">
                <span aria-hidden className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-lg font-bold text-white">{i + 1}</span>
                <h3 className="mt-5 text-xl font-bold leading-snug text-ink">{t}</h3>
                <p className="mt-2 text-[16px] leading-relaxed text-ink/75">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-ink px-5 py-16 text-white md:py-24">
        <div className="mx-auto max-w-[1320px]">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="max-w-[16ch] text-[clamp(2rem,4vw,3.2rem)] font-bold leading-[1.05] tracking-[-0.03em]">The people who will care for you</h2>
            <Link to="/doctors" className="inline-flex min-h-11 items-center gap-2 font-bold text-sun hover:underline">See all doctors <ArrowRight size={18} weight="bold" /></Link>
          </div>
          <ul className="-mx-5 mt-10 flex snap-x gap-5 overflow-x-auto px-5 pb-4">
            {featuredDoctors.map((d) => (
              <li key={d.slug} className="w-[240px] shrink-0 snap-start sm:w-[270px]">
                <Link to={`/doctors/${d.slug}`} className="group block">
                  <img src={img(d.photo!)} alt="" loading="lazy" className="aspect-[3/4] w-full rounded-t-[999px] rounded-b-[2rem] bg-white/10 object-cover object-top transition group-hover:brightness-110" />
                  <span className="mt-4 block text-xl font-bold leading-snug">{d.name}</span>
                  <span className="mt-1 line-clamp-2 block text-[15px] text-white/70">{d.area}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-5 py-16 md:py-24">
        <div className="mx-auto max-w-[1320px]">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="max-w-[16ch] text-[clamp(2rem,4vw,3.2rem)] font-bold leading-[1.05] tracking-[-0.03em] text-ink">Centres of excellence</h2>
            <Link to="/specialities/centres-of-excellence" className="inline-flex min-h-11 items-center gap-2 font-bold text-peacock-600 hover:underline">Explore the centres <ArrowRight size={18} weight="bold" /></Link>
          </div>
          <ul className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
            {centres.map((c) => (
              <li key={c.name}>
                <Link to="/specialities/centres-of-excellence" className="group block text-center">
                  <img src={img(c.photo)} alt="" loading="lazy" className="aspect-[3/4] w-full rounded-t-[999px] rounded-b-[1.5rem] object-cover transition group-hover:scale-[1.02] motion-reduce:group-hover:scale-100" />
                  <span className="mt-3 block text-[17px] font-bold text-ink">{c.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-peacock-100 px-5 py-16 md:py-24">
        <div className="mx-auto max-w-[1320px]">
          <h2 className="max-w-[16ch] text-[clamp(2rem,4vw,3.2rem)] font-bold leading-[1.05] tracking-[-0.03em] text-ink">Find a Sunrise near you</h2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {hospitals.map((h) => (
              <li key={h.id}>
                <Link to={`/hospitals/${h.id}`} className="group flex h-full min-h-[132px] flex-col justify-between rounded-[2rem] bg-white p-6 transition hover:-translate-y-1 motion-reduce:hover:translate-y-0">
                  <span>
                    <span className="block text-2xl font-bold text-ink">{h.town}</span>
                    <span className="mt-1 block text-[16px] text-muted">{h.district}</span>
                  </span>
                  <span className="mt-4 flex items-center justify-between text-[15px] font-bold text-peacock-600"><span>{h.note}</span><ArrowRight size={20} weight="bold" /></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-5 py-16 md:py-24">
        <div className="mx-auto max-w-[1320px]">
          <h2 className="max-w-[16ch] text-[clamp(2rem,4vw,3.2rem)] font-bold leading-[1.05] tracking-[-0.03em] text-ink">Good to know</h2>
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {posts.slice(0, 3).map((p, i) => (
              <li key={p.slug}>
                <Link to={`/health-hub/${p.slug}`} className={cn('flex h-full min-h-[220px] flex-col rounded-[2rem] p-7 transition hover:-translate-y-1 motion-reduce:hover:translate-y-0', ['bg-sun-300/60', 'bg-mist', 'bg-peacock-100'][i])}>
                  <span className="text-sm font-extrabold text-peacock-600">{p.cat} · {p.mins} min read</span>
                  <span className="mt-3 text-2xl font-bold leading-snug text-ink">{p.title}</span>
                  <span className="mt-auto inline-flex items-center gap-2 pt-6 font-bold text-ink">Read <ArrowRight size={18} weight="bold" /></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="relative overflow-hidden bg-sun px-5 py-16 md:py-24">
        <Mark className="pointer-events-none absolute -left-16 top-1/2 h-[480px] -translate-y-1/2 -scale-x-100 opacity-[.2]" />
        <div className="relative mx-auto max-w-[1000px] text-center">
          <h2 className="text-[clamp(2.2rem,5vw,4rem)] font-bold leading-[1.02] tracking-[-0.03em] text-ink">Not sure where to start? Talk to us.</h2>
          <p className="mx-auto mt-5 max-w-[46ch] text-xl leading-relaxed text-ink/80">Our care team will point you to the right doctor and hospital.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={`tel:${GROUP_TEL}`} className="flex h-14 items-center gap-2 rounded-full bg-ink px-7 font-bold text-white hover:bg-ink-2"><Phone size={20} weight="bold" /> Call {GROUP_PHONE}</a>
            <a href={GROUP_WA} className="flex h-14 items-center gap-2 rounded-full bg-white px-7 font-bold text-ink hover:bg-white/80"><WhatsappLogo size={20} weight="bold" /> WhatsApp us</a>
            <Link to="/book" className="flex h-14 items-center gap-2 rounded-full px-7 font-bold text-ink ring-2 ring-ink hover:bg-ink hover:text-white"><CalendarPlus size={20} weight="bold" /> Book online</Link>
          </div>
        </div>
      </section>

      <ConceptFooter tone="dark" />
    </Shell>
  )
}
