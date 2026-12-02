import { useEffect, useState } from 'react'
import { CalendarCheck, CheckCircle, Globe, Medal, Phone, Stethoscope, Timer } from '@phosphor-icons/react'
import { hospitals } from '../data'
import { allDoctors, getDept, GROUP_TEL, hosp, img, type Awards } from '../content'
import { Link } from '../router'
import { LinkButton } from '../components/ui/button'
import { Mark } from '../components/ui/logo'
import { Reveal } from '../components/ui/reveal'
import { Spotlight } from '../components/ui/spotlight'
import { Tabs } from '../components/ui/tabs'
import { Crumbs, DoctorCard, Grid, Page, Section } from '../components/page'
import { NotFound } from './Shared'
import { cn } from '../lib/cn'

/** "Title — body", "Title: body" or "Title:- body" → [title, body]. Items without a separator are title-only. */
function splitItem(t: string): [string, string] {
  const m = t.match(/^(.{4,110}?)(?: — |:- |: )(.+)$/s)
  return m ? [m[1], m[2]] : [t, '']
}

const AWARD_LABELS: [keyof Awards, string][] = [['core', 'Core specialty related'], ['admin', 'Administrative positions'], ['acad', 'Academic positions'], ['honours', 'Awards and honours']]
type Section = 'overview' | 'highlights' | 'awards'

export function DoctorProfile({ slug }: { slug: string }) {
  const d = allDoctors.find((x) => x.slug === slug)
  const [active, setActive] = useState<Section>('overview')
  const awardTabs = d ? AWARD_LABELS.filter(([k]) => d.awards[k]?.length).map(([id, label]) => ({ id, label })) : []
  const [award, setAward] = useState<keyof Awards>(awardTabs[0]?.id ?? 'core')
  useEffect(() => { setAward(awardTabs[0]?.id ?? 'core') /* reset when the doctor changes */ }, [slug]) // eslint-disable-line react-hooks/exhaustive-deps

  // Scroll-spy for the sticky section tabs.
  useEffect(() => {
    const els = (['overview', 'highlights', 'awards'] as Section[]).map((s) => document.getElementById(`p-${s}`)).filter(Boolean) as HTMLElement[]
    if (!els.length) return
    const io = new IntersectionObserver((entries) => { entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id.replace('p-', '') as Section) }) }, { rootMargin: '-35% 0px -55% 0px' })
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [slug])

  if (!d) return <NotFound />
  const dept = getDept(d.dept)
  const h = hospitals.find((x) => x.town === d.hospital)
  const tabs = [{ id: 'overview' as Section, label: 'Overview' }, ...(d.highlights.length ? [{ id: 'highlights' as Section, label: 'Highlights' }] : []), ...(awardTabs.length ? [{ id: 'awards' as Section, label: 'Awards' }] : [])]
  const go = (s: Section) => { setActive(s); document.getElementById(`p-${s}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }
  const more = allDoctors.filter((x) => x.dept === d.dept && x.slug !== d.slug).slice(0, 4)
  const facts: [React.ReactNode, string, string][] = [
    [<Timer size={18} weight="bold" key="e" />, 'Experience', `${d.exp} years`],
    [<Globe size={18} weight="bold" key="l" />, 'Languages', d.langs],
    [<Stethoscope size={18} weight="bold" key="h" />, 'Hospital', 'Sunrise Hospital, Seaport Airport Road, Kakkanad, Kochi'],
  ]

  return (
    <Page title={`${d.name} — ${dept?.name}`}>
      {/* Hero */}
      <section className="on-dark relative overflow-hidden bg-ink px-5 pb-14 pt-32 text-white md:pb-20 md:pt-40">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(70%_110%_at_85%_0%,rgba(247,166,0,.3),transparent_60%)]" />
        <Mark className="pointer-events-none absolute left-0 top-1/2 h-[120%] -translate-y-1/2 -scale-x-100 opacity-[.22]" />
        <div className="relative mx-auto grid max-w-[1320px] items-center gap-10 lg:grid-cols-[1fr_380px]">
          <div>
            <Crumbs items={[{ label: 'Find a doctor', to: '/doctors' }, { label: d.name }]} />
            {dept && <Link to="/specialities" className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-[13px] font-extrabold uppercase tracking-[.12em] text-sun ring-1 ring-white/15 hover:bg-white/15">{dept.name}</Link>}
            <h1 className="max-w-[18ch] text-[clamp(2.4rem,6vw,5rem)] font-semibold leading-[.98] tracking-[-0.04em]">{d.name}</h1>
            <p className="mt-4 max-w-[48ch] text-xl text-white/85">{d.area}</p>
            {d.quals && <p className="mt-2 max-w-[60ch] text-white/65">{d.quals}</p>}
            <dl className="mt-8 grid gap-3 sm:grid-cols-3">
              {facts.map(([icon, k, v]) => (
                <div key={k} className="rounded-2xl bg-white/[.07] p-4 ring-1 ring-white/10 backdrop-blur">
                  <dt className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[.12em] text-sun">{icon}{k}</dt>
                  <dd className="mt-1.5 text-[15px] font-semibold leading-snug">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 flex flex-wrap gap-3">
              <LinkButton href={`#/book?doctor=${d.slug}`} size="lg"><CalendarCheck size={18} weight="bold" /> Book an appointment</LinkButton>
              <LinkButton href={`tel:${GROUP_TEL}`} variant="ghost" size="lg"><Phone size={18} weight="fill" /> Call us</LinkButton>
            </div>
          </div>
          {d.photo && (
            <div className="relative mx-auto w-full max-w-[380px]">
              <div aria-hidden className="absolute -inset-3 rounded-[40px] bg-gradient-to-br from-sun/60 via-chrome/20 to-transparent blur-2xl" />
              <img src={img(d.photo)} alt={d.name} className="relative aspect-[4/5] w-full rounded-[32px] object-cover object-top ring-1 ring-white/20" />
              {h && <Link to={hosp(h.id)} className="absolute bottom-4 left-4 rounded-full bg-ink/80 px-4 py-2 text-sm font-bold ring-1 ring-white/15 backdrop-blur hover:bg-ink">Sunrise {h.town}</Link>}
            </div>
          )}
        </div>
      </section>

      {/* Sticky section tabs */}
      <div className="sticky top-0 z-30 border-b border-line bg-white/85 backdrop-blur">
        <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-4 px-5 py-2.5">
          <Tabs items={tabs} value={active} onChange={go} label="Profile sections" />
          <LinkButton href={`#/book?doctor=${d.slug}`} size="sm" className="hidden sm:inline-flex">Book</LinkButton>
        </div>
      </div>

      {/* Overview — full width; two columns on large screens so lines stay readable */}
      <section id="p-overview" className="scroll-mt-24 bg-white px-5 py-16 md:py-24">
        <div className="mx-auto w-full max-w-[1320px]">
          <Reveal><h2 className="mb-8 text-[clamp(1.8rem,4vw,3rem)] font-semibold tracking-[-0.03em] text-ink">Overview</h2></Reveal>
          {d.overview.length ? (
            <div className="w-full gap-14 text-[17px] leading-[1.8] text-muted lg:columns-2">
              {d.overview.map((p, i) => p.startsWith('- ')
                ? <p key={i} className="mb-3 flex break-inside-avoid gap-3 pl-1"><CheckCircle size={20} weight="fill" className="mt-1.5 shrink-0 text-peacock-600" />{p.slice(2)}</p>
                : <p key={i} className={cn('mb-5', i === 0 && 'text-xl leading-[1.65] text-ink')}>{p}</p>)}
            </div>
          ) : <p className="text-muted">No overview is published for this profile.</p>}
        </div>
      </section>

      {/* Highlights */}
      {d.highlights.length > 0 && (
        <section id="p-highlights" className="scroll-mt-24 px-5 py-16 md:py-24">
          <div className="mx-auto max-w-[1320px]">
            <Reveal><h2 className="mb-8 text-[clamp(1.8rem,4vw,3rem)] font-semibold tracking-[-0.03em] text-ink">Surgical Innovations and Highlights</h2></Reveal>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {d.highlights.map((x, i) => {
                const [t, body] = splitItem(x)
                return (
                  <Reveal key={i} delay={Math.min(i, 5) * 0.04} className="h-full">
                    <Spotlight className="flex h-full flex-col rounded-3xl bg-white p-6 ring-1 ring-line transition-shadow hover:shadow-[0_20px_50px_-30px_rgba(6,42,51,.5)]">
                      <span className="font-display text-sm font-semibold tabular-nums text-peacock-600">{String(i + 1).padStart(2, '0')}</span>
                      <h3 className="mt-3 text-lg font-semibold leading-snug tracking-tight text-ink">{t}</h3>
                      {body && <p className="mt-2 leading-relaxed text-muted">{body}</p>}
                    </Spotlight>
                  </Reveal>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {/* Awards and recognitions */}
      {awardTabs.length > 0 && (
        <section id="p-awards" className="scroll-mt-24 bg-ink px-5 py-16 text-white md:py-24 on-dark">
          <div className="mx-auto max-w-[1320px]">
            <Reveal><h2 className="mb-8 text-[clamp(1.8rem,4vw,3rem)] font-semibold tracking-[-0.03em]">Awards and recognitions</h2></Reveal>
            <Tabs items={awardTabs} value={award} onChange={setAward} label="Award categories" tone="dark" />
            <ul key={award} className="mt-8 grid gap-3 md:grid-cols-2">
              {(d.awards[award] ?? []).map((x, i) => (
                <li key={i} className="flex gap-4 rounded-2xl bg-white/[.06] p-5 leading-relaxed ring-1 ring-white/10">
                  <Medal size={22} weight="fill" className="mt-0.5 shrink-0 text-sun" />
                  <span className="text-white/90">{x}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {more.length > 0 && <Section title="Our doctors" intro={dept?.name}><Grid cols={4}>{more.map((x) => <DoctorCard key={x.slug} d={x} />)}</Grid></Section>}
    </Page>
  )
}
