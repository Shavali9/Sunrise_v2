import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowRight, Quotes, Target, Eye } from '@phosphor-icons/react'
import { about, awards, chairman, mission, stats, team, timeline, values } from '../aboutData'
import { siteTree } from '../sitemap'
import { img } from '../content'
import { Link } from '../router'
import { CountUp } from '../components/ui/count-up'
import { Reveal } from '../components/ui/reveal'
import { Spotlight } from '../components/ui/spotlight'
import { ConnectCard, Page, PageHero, Section } from '../components/page'
import { ChildCards } from './Content'
import { cn } from '../lib/cn'

const a = (name: string) => img(`about/${name}`)
const aboutKids = siteTree.find((s) => s.path === '/about')!.children!

/* ---------------------------------- /about --------------------------------- */
export function AboutPage() {
  return (
    <Page title="About us">
      <PageHero eyebrow="Sunrise Group of Hospitals" title="About us" crumbs={[{ label: 'About Sunrise' }]} />

      <section className="bg-white px-5 py-16 md:py-24">
        <div className="mx-auto grid max-w-[1320px] items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
          <Reveal>
            <div className="relative mx-auto max-w-[560px] pb-16 pr-16 lg:mx-0">
              <img src={a('about-1')} alt="" className="aspect-[4/5] w-full rounded-[32px] object-cover" />
              <img src={a('about-2')} alt="" className="absolute -bottom-0 right-0 aspect-square w-[46%] rounded-[28px] object-cover ring-[10px] ring-white" />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="max-w-[18ch] text-[clamp(2rem,4.4vw,3.6rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-ink">{about.title}</h2>
            <div className="mt-6 space-y-5 text-[17px] leading-[1.8] text-muted">{about.paras.map((p, i) => <p key={i}>{p}</p>)}</div>
          </Reveal>
        </div>
      </section>

      <Stats />

      <Section eyebrow="Leadership & Vision" title={chairman.heading} tone="white">
        <div className="grid items-center gap-8 lg:grid-cols-[320px_1fr]">
          <img src={a('chairman')} alt={chairman.name} className="mx-auto aspect-[4/5] w-full max-w-[320px] rounded-[28px] object-cover object-top" />
          <div>
            <p className="max-w-[70ch] text-xl leading-relaxed text-ink">{chairman.paras[0]}</p>
            <p className="mt-5 font-bold text-ink">{chairman.name}</p>
            <p className="text-muted">{chairman.role}</p>
            <Link to="/about/chairman" className="mt-6 inline-flex items-center gap-2 font-bold text-peacock-600 hover:underline">Read the full message <ArrowRight size={16} weight="bold" /></Link>
          </div>
        </div>
      </Section>

      <Section title="Our Mission & Vision for Better Healthcare">
        <MissionCards />
      </Section>

      <Section tone="white" title="More about Sunrise"><ChildCards nodes={aboutKids} /><ConnectCard className="mt-6 max-w-xl" /></Section>
    </Page>
  )
}

function Stats() {
  return (
    <section className="on-dark relative overflow-hidden bg-ink px-5 py-14 text-white md:py-20">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(60%_140%_at_50%_0%,rgba(247,166,0,.22),transparent_65%)]" />
      <dl className="relative mx-auto grid max-w-[1320px] grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-5">
        {stats.map((s) => (
          <div key={s.label} className="text-center md:text-left">
            <dd className="order-1 font-display text-[clamp(2.4rem,5vw,4rem)] font-semibold leading-none tracking-[-0.04em] text-sun">{Number.isInteger(s.n) ? <CountUp to={s.n} suffix={s.suffix} /> : `${s.n}${s.suffix}`}</dd>
            <dt className="mt-2 text-sm font-bold uppercase tracking-[.12em] text-white/70">{s.label}</dt>
          </div>
        ))}
      </dl>
    </section>
  )
}

function MissionCards() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {[[Target, 'Our Mission', mission.mission], [Eye, 'Our Vision', mission.vision]].map(([I, t, d]) => {
        const Icon = I as typeof Target
        return (
          <Spotlight key={t as string} className="rounded-[28px] bg-white p-8 ring-1 ring-line md:p-10">
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-sun text-ink"><Icon size={28} weight="bold" /></span>
            <h3 className="mt-6 text-2xl font-semibold tracking-tight text-ink">{t as string}</h3>
            <p className="mt-3 text-lg leading-relaxed text-muted">{d as string}</p>
          </Spotlight>
        )
      })}
    </div>
  )
}

/* ------------------------------- /about/history ------------------------------ */
export function HistoryPage() {
  const [year, setYear] = useState(timeline[0].year)
  const reduce = useReducedMotion()
  useEffect(() => {
    const els = timeline.map((m) => document.getElementById(`y-${m.year}`)).filter(Boolean) as HTMLElement[]
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setYear(Number(e.target.id.slice(2)))), { rootMargin: '-40% 0px -50% 0px' })
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
  return (
    <Page title="Timeline">
      <PageHero eyebrow="Timeline" title="Sunrise Group of Hospital's Milestones" crumbs={[{ label: 'About Sunrise', to: '/about' }, { label: 'Our journey' }]} />
      <section className="bg-white px-5 py-16 md:py-24">
        <div className="mx-auto grid max-w-[1320px] gap-10 lg:grid-cols-[140px_1fr]">
          <nav aria-label="Years" className="hidden lg:block">
            <ol className="sticky top-28 space-y-1 border-l border-line pl-4">
              {timeline.map((m) => (
                <li key={m.year}>
                  <a href={`#/about/history`} onClick={(e) => { e.preventDefault(); document.getElementById(`y-${m.year}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' }) }} className={cn('relative block py-1 text-sm font-bold tabular-nums transition-colors', year === m.year ? 'text-ink' : 'text-muted hover:text-ink')}>
                    {year === m.year && <motion.span layoutId="year-dot" className="absolute -left-[21px] top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-chrome" />}
                    {m.year}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <ol className="space-y-8">
            {timeline.map((m) => (
              <motion.li key={m.year} id={`y-${m.year}`} initial={reduce ? false : { opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-10% 0px' }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} className="scroll-mt-32">
                <div className={cn('grid overflow-hidden rounded-[28px] bg-mist ring-1 ring-line', m.img && 'md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]')}>
                  {m.img && <img src={a(m.img)} alt="" loading="lazy" className="h-full max-h-[340px] w-full object-cover md:max-h-none" />}
                  <div className="p-6 md:p-9">
                    <p className="font-display text-5xl font-semibold tracking-[-0.04em] text-chrome">{m.year}</p>
                    <h2 className="mt-3 text-2xl font-semibold leading-tight tracking-tight text-ink">{m.t}</h2>
                    {m.d && <p className="mt-3 text-[17px] leading-relaxed text-muted">{m.d}</p>}
                  </div>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>
    </Page>
  )
}

/* ------------------------------ /about/chairman ------------------------------ */
export function ChairmanPage() {
  return (
    <Page title="Chairman's message">
      <PageHero eyebrow="Leadership & Vision" title={chairman.heading} crumbs={[{ label: 'About Sunrise', to: '/about' }, { label: chairman.heading }]} />
      <section className="bg-white px-5 py-16 md:py-24">
        <div className="mx-auto grid max-w-[1320px] gap-12 lg:grid-cols-[380px_1fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <img src={a('chairman')} alt={chairman.name} className="aspect-[4/5] w-full max-w-[380px] rounded-[32px] object-cover object-top" />
            <p className="mt-5 text-xl font-semibold tracking-tight text-ink">{chairman.name}</p>
            <p className="text-muted">{chairman.role}</p>
          </div>
          <div>
            <Quotes size={56} weight="fill" className="text-sun" aria-hidden />
            <div className="mt-4 space-y-6 text-[18px] leading-[1.85] text-muted">
              {chairman.paras.map((p, i) => <p key={i} className={cn(i === 0 && 'text-[clamp(1.4rem,2.6vw,2rem)] font-semibold leading-[1.35] tracking-tight text-ink')}>{p}</p>)}
            </div>
          </div>
        </div>
      </section>
    </Page>
  )
}

/* ------------------------------ /about/vision ------------------------------- */
export function VisionPage() {
  return (
    <Page title="Mission, vision & values">
      <PageHero eyebrow="Values" title="Our Mission & Vision for Better Healthcare" intro={mission.intro} crumbs={[{ label: 'About Sunrise', to: '/about' }, { label: 'Vision, mission & values' }]} />
      <Section><MissionCards /></Section>
      <Section tone="white" title="Values">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {values.map((v, i) => (
            <Reveal key={v.t} delay={i * 0.05} className={cn('h-full', i < 3 ? 'lg:col-span-2' : 'lg:col-span-3')}>
              <Spotlight className="flex h-full flex-col rounded-3xl bg-mist p-7 ring-1 ring-line">
                <span className="font-display text-sm font-semibold tabular-nums text-peacock-600">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight text-ink">{v.t}</h3>
                <p className="mt-2 leading-relaxed text-muted">{v.d}</p>
              </Spotlight>
            </Reveal>
          ))}
        </div>
      </Section>
    </Page>
  )
}

/* --------------------- /about/leadership, /about/management ------------------ */
export function TeamPage({ title, crumb }: { title: string; crumb: string }) {
  return (
    <Page title={title}>
      <PageHero eyebrow="Management Team" title={title} intro="Our Leaders & Board Members" crumbs={[{ label: 'About Sunrise', to: '/about' }, { label: crumb }]} />
      <Section>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((m, i) => (
            <Reveal key={m.name} delay={(i % 4) * 0.05} className="h-full">
              <li className="group relative isolate h-full overflow-hidden rounded-[28px] bg-ink">
                <img src={a(m.img)} alt={m.name} loading="lazy" className="aspect-[4/5] w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-105" />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
                <div className="on-dark absolute inset-x-0 bottom-0 p-5 text-white">
                  <h2 className="font-display text-xl font-semibold leading-tight tracking-tight">{m.name}</h2>
                  <p className="mt-1 text-sm leading-snug text-white/75">{m.role}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ul>
      </Section>
    </Page>
  )
}

/* ------------------------------- /about/awards ------------------------------ */
export function AwardsPage() {
  return (
    <Page title="Awards & achievements">
      <PageHero eyebrow="Awards & Achievements" title="Sunrise Group of Hospitals" crumbs={[{ label: 'About Sunrise', to: '/about' }, { label: 'Awards & achievements' }]} />
      <Section>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {awards.map((w, i) => (
            <Reveal key={w.t} delay={i * 0.05} className={cn('h-full', i < 2 ? 'lg:col-span-3' : 'lg:col-span-2')}>
              <li className="flex h-full flex-col overflow-hidden rounded-[28px] bg-white ring-1 ring-line">
                <img src={a(w.img)} alt={w.t} loading="lazy" className="aspect-[16/10] w-full bg-mist object-cover" />
                <h2 className="p-5 text-lg font-semibold leading-snug tracking-tight text-ink">{w.t}</h2>
              </li>
            </Reveal>
          ))}
        </ul>
      </Section>
    </Page>
  )
}

