import { AnimatePresence, motion } from 'motion/react'
import { AirplaneTilt, ArrowRight, ArrowUpRight, Check, CalendarPlus, FileArrowUp, Translate, Bed, Clock } from '@phosphor-icons/react'
import { useState } from 'react'
import { packages, articles } from '../data'
import { featuredDoctors, getDept, img } from '../content'
import { Eyebrow, Reveal } from '../components/ui/reveal'
import { Magnetic } from '../components/ui/magnetic'
import { LinkButton } from '../components/ui/button'
import { cn } from '../lib/cn'

const grads = ['from-peacock to-ink', 'from-chrome to-[#B45F00]', 'from-peacock-600 to-ink-2', 'from-sun to-chrome']

export function Doctors() {
  const [f, setF] = useState('All')
  const filters = ['All', ...new Set(featuredDoctors.map((d) => getDept(d.dept)!.name))]
  const list = featuredDoctors.filter((d) => f === 'All' || getDept(d.dept)!.name === f)
  return (
    <section id="doctors" className="scroll-mt-24 bg-white px-5 py-24 md:py-32">
      <div className="mx-auto max-w-[1320px]">
        <div className="mb-10 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <Reveal>
            <Eyebrow>Find a doctor</Eyebrow>
            <h2 className="max-w-[16ch] text-[clamp(2.2rem,5vw,4.2rem)] font-semibold leading-[1] tracking-[-0.035em] text-ink">Meet the doctors before you visit.</h2>
          </Reveal>
          <Reveal delay={0.1}><a href="#/doctors" className="inline-flex items-center gap-2 font-bold text-peacock-600 underline-offset-4 hover:underline">See all doctors <ArrowRight size={18} weight="bold" /></a></Reveal>
        </div>

        <div role="group" aria-label="Filter by speciality" className="-mx-5 mb-8 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none]">
          {filters.map((x) => (
            <button key={x} aria-pressed={f === x} onClick={() => setF(x)} className={cn('relative h-11 shrink-0 rounded-full px-5 text-[15px] font-bold transition-colors', f === x ? 'text-white' : 'bg-mist text-ink hover:bg-line')}>
              {f === x && <motion.span layoutId="doc-filter" className="absolute inset-0 rounded-full bg-ink" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />}
              <span className="relative">{x}</span>
            </button>
          ))}
        </div>

        <motion.ul layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {list.map((d, i) => {
              const initials = d.name.replace('Dr. ', '').split(' ').map((w) => w[0]).join('')
              return (
                <motion.li key={d.name} layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.35 }} className="group flex flex-col overflow-hidden rounded-[28px] bg-mist ring-1 ring-line">
                  <div className={cn('on-dark relative grid aspect-[4/3] place-items-center overflow-hidden bg-gradient-to-br text-white', grads[i % grads.length])}>
                    {d.photo
                      ? <img src={img(d.photo)} alt={d.name} loading="lazy" className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105" />
                      : <span aria-hidden className="font-display text-7xl font-semibold tracking-[-0.06em] opacity-90 transition-transform duration-700 group-hover:scale-110">{initials}</span>}
                    <span className="absolute left-4 top-4 z-10 rounded-full bg-ink/70 px-3 py-1 text-xs font-bold text-white backdrop-blur">{d.hospital}</span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-sans text-lg font-extrabold text-ink"><a href={`#/doctors/${d.slug}`} className="hover:text-peacock-600">{d.name}</a></h3>
                    <p className="font-semibold text-peacock-600">{d.area}</p>
                    <dl className="mt-3 space-y-1 text-sm text-muted">
                      <div className="flex gap-1"><dt>Experience:</dt><dd className="font-semibold text-ink">{d.exp} years</dd></div>
                      <div className="flex gap-1"><dt>Speaks:</dt><dd className="font-semibold text-ink">{d.langs}</dd></div>
                      <div className="flex gap-1"><dt>Reg. no.:</dt><dd className="font-semibold text-ink">{d.reg}</dd></div>
                    </dl>
                    <a href={`#/book?doctor=${d.slug}`} className="mt-5 inline-flex h-11 items-center justify-center gap-2 rounded-full bg-white font-bold text-ink ring-1 ring-line transition-colors hover:bg-sun hover:ring-sun">
                      <CalendarPlus size={18} weight="bold" /> Book <span className="sr-only">with {d.name}</span>
                    </a>
                  </div>
                </motion.li>
              )
            })}
          </AnimatePresence>
        </motion.ul>
        <p className="mt-6 text-sm text-muted">Profiles and photos copied from the existing Sunrise website. Registration numbers to be supplied.</p>
      </div>
    </section>
  )
}

export function International() {
  const steps = [
    { i: <FileArrowUp size={22} weight="bold" />, t: 'Send your reports', d: 'Upload scans and records; a coordinator replies with a plan.' },
    { i: <Translate size={22} weight="bold" />, t: 'Get a plan and estimate', d: 'Doctor’s opinion, treatment plan and cost estimate in writing.' },
    { i: <AirplaneTilt size={22} weight="bold" />, t: 'Travel with help', d: 'Medical visa letter, airport pickup and stay near the hospital.' },
    { i: <Bed size={22} weight="bold" />, t: 'Treatment & follow-up', d: 'A coordinator stays with you; video follow-ups after you fly home.' },
  ]
  return (
    <section id="international" className="on-dark relative scroll-mt-24 overflow-hidden bg-ink px-5 py-24 text-white md:py-32">
      <div aria-hidden className="grain absolute inset-0" />
      <Routes />
      <div className="relative mx-auto grid max-w-[1320px] gap-14 lg:grid-cols-[1fr_1.1fr]">
        <Reveal>
          <Eyebrow dark>International patients</Eyebrow>
          <h2 className="text-[clamp(2.2rem,5vw,4.2rem)] font-semibold leading-[1] tracking-[-0.035em]">Coming from the Gulf or abroad? We’ll plan it with you.</h2>
          <p className="mt-6 max-w-[48ch] text-lg leading-relaxed text-white/75">Kochi is a short flight from Dubai, Doha, Muscat and Riyadh. Our international desk handles everything from first opinion to flight home.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Magnetic><LinkButton href="#/book" size="lg">Request a treatment plan <ArrowRight size={18} weight="bold" /></LinkButton></Magnetic>
            <LinkButton href="https://wa.me/914842660000" variant="ghost" size="lg">WhatsApp the desk</LinkButton>
          </div>
        </Reveal>
        <ol className="grid gap-3 sm:grid-cols-2">
          {steps.map((s, i) => (
            <Reveal key={s.t} delay={i * 0.08}>
              <li className="h-full rounded-[24px] bg-ink-2/90 p-6 ring-1 ring-white/10 backdrop-blur transition-colors hover:bg-white/10">
                <div className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-sun text-ink">{s.i}</span>
                  <span className="font-display text-5xl font-semibold text-white/10">{i + 1}</span>
                </div>
                <h3 className="mt-6 font-sans text-xl font-extrabold">{s.t}</h3>
                <p className="mt-2 leading-relaxed text-white/70">{s.d}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Routes() {
  const cities = [{ x: 140, y: 90 }, { x: 220, y: 150 }, { x: 90, y: 200 }, { x: 260, y: 60 }]
  const kochi = { x: 1180, y: 420 }
  return (
    <svg aria-hidden viewBox="0 0 1440 600" preserveAspectRatio="xMidYMid slice" className="pointer-events-none absolute inset-0 h-full w-full opacity-25">
      {cities.map((c, i) => {
        const d = `M${c.x} ${c.y} Q ${(c.x + kochi.x) / 2} ${-60 + i * 40} ${kochi.x} ${kochi.y}`
        return (
          <g key={i}>
            <path d={d} fill="none" stroke="#ffffff" strokeOpacity=".15" strokeDasharray="4 8" />
            <motion.path d={d} fill="none" stroke="#FFCC00" strokeWidth="2" strokeLinecap="round" initial={{ pathLength: 0, opacity: 0 }} whileInView={{ pathLength: 1, opacity: 1 }} transition={{ duration: 2.4, delay: i * 0.3, ease: 'easeInOut' }} />
            <circle cx={c.x} cy={c.y} r="4" fill="#fff" />
          </g>
        )
      })}
      <circle cx={kochi.x} cy={kochi.y} r="9" fill="#FFCC00" />
      <circle cx={kochi.x} cy={kochi.y} r="22" fill="none" stroke="#FFCC00" strokeOpacity=".5" />
    </svg>
  )
}

export function Packages() {
  return (
    <section id="packages" className="scroll-mt-24 px-5 py-24 md:py-32">
      <div className="mx-auto max-w-[1320px]">
        <Reveal className="mb-12 max-w-[760px]">
          <Eyebrow>Health checks</Eyebrow>
          <h2 className="text-[clamp(2.2rem,5vw,4.2rem)] font-semibold leading-[1] tracking-[-0.035em] text-ink">A yearly check-up, done in one morning.</h2>
          <p className="mt-5 text-lg text-muted">Come in fasting by 8 AM; most results are ready the same day.</p>
        </Reveal>
        <div className="grid gap-4 lg:grid-cols-3">
          {packages.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08}>
              <article className={cn('flex h-full flex-col rounded-[28px] p-8 transition-transform duration-500 hover:-translate-y-1', p.featured ? 'on-dark bg-ink text-white' : 'bg-white ring-1 ring-line')}>
                <h3 className="font-sans text-xl font-extrabold">{p.name}</h3>
                <p className={cn('mt-1 text-[15px]', p.featured ? 'text-white/70' : 'text-muted')}>{p.for}</p>
                <p className="mt-6 font-display text-6xl font-semibold tracking-[-0.04em]"><span className="align-top text-3xl">₹</span>{p.price}</p>
                <ul className="mt-6 space-y-3 border-t border-current/10 pt-6">
                  {p.items.map((it) => (
                    <li key={it} className="flex gap-3"><Check size={20} weight="bold" className={cn('mt-0.5 shrink-0', p.featured ? 'text-sun' : 'text-peacock-600')} />{it}</li>
                  ))}
                </ul>
                <LinkButton href="#/book" variant={p.featured ? 'sun' : 'outline'} className="mt-8">Book this check</LinkButton>
              </article>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 text-sm text-muted">Sample prices for layout. Final prices and inclusions to be confirmed by Sunrise.</p>
      </div>
    </section>
  )
}

export function Hub() {
  const thumbs = ['from-sun to-chrome', 'from-peacock to-ink', 'from-peacock-100 to-peacock']
  return (
    <section id="hub" className="scroll-mt-24 bg-white px-5 py-24 md:py-32">
      <div className="mx-auto max-w-[1320px]">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <Eyebrow>Health Hub</Eyebrow>
            <h2 className="max-w-[18ch] text-[clamp(2.2rem,5vw,4.2rem)] font-semibold leading-[1] tracking-[-0.035em] text-ink">Plain answers from our doctors.</h2>
          </Reveal>
          <Reveal delay={0.1}><a href="#/health-hub" className="inline-flex items-center gap-2 font-bold text-peacock-600 underline-offset-4 hover:underline">All articles <ArrowRight size={18} weight="bold" /></a></Reveal>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {articles.map((a, i) => (
            <Reveal key={a.title} delay={i * 0.08}>
              <a href="#/health-hub" className="group block">
                <div className={cn('relative aspect-[4/3] overflow-hidden rounded-[24px] bg-gradient-to-br', thumbs[i])}>
                  <div aria-hidden className="absolute inset-0 scale-100 bg-[radial-gradient(circle_at_70%_30%,rgba(255,255,255,.35),transparent_55%)] transition-transform duration-700 group-hover:scale-125" />
                  <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-extrabold text-ink" lang={a.lang}>{a.tag}</span>
                  <span className="absolute bottom-4 right-4 grid h-11 w-11 translate-y-2 place-items-center rounded-full bg-white text-ink opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"><ArrowUpRight size={18} weight="bold" /></span>
                </div>
                <h3 lang={a.lang} className={cn('mt-5 text-2xl font-semibold leading-snug tracking-[-0.02em] text-ink underline-offset-4 group-hover:underline', a.lang === 'ml' && 'font-ml tracking-normal')}>{a.title}</h3>
                <p className="mt-2 flex items-center gap-1.5 text-sm font-semibold text-muted"><Clock size={16} /> {a.mins} min read · Reviewed by a Sunrise doctor</p>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
