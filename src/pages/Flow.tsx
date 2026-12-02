import { useMemo, useState, type FormEvent } from 'react'
import { ArrowLeft, ArrowRight, CheckCircle, MagnifyingGlass, Phone } from '@phosphor-icons/react'
import { hospitals } from '../data'
import { allDoctors, departments, getDept, posts, symptoms, treatments } from '../content'
import { footerCompanies, footerUtility, siteTree } from '../sitemap'
import { getQuery, Link } from '../router'
import { Button, LinkButton } from '../components/ui/button'
import { Card, CardLink, Field, fieldCls, Grid, Page, PageHero, Section } from '../components/page'
import { DoctorPicker } from '../components/doctor-picker'
import { cn } from '../lib/cn'

/* ------------------------- /book — 4-step flow -------------------------- */
const STEPS = ['Choose doctor & hospital', 'Pick date & slot', 'Details + consent', 'Confirmation']
const SLOTS = ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '12:00', '15:00', '15:30', '16:00', '16:30', '17:00']

export function BookFlow() {
  const q = getQuery()
  const preDoc = allDoctors.find((d) => d.slug === q.doctor)
  const [step, setStep] = useState(0)
  const [hospital, setHospital] = useState(preDoc ? preDoc.hospital.toLowerCase() : q.hospital && hospitals.some((h) => h.id === q.hospital) ? q.hospital : 'kochi')
  const [doctor, setDoctor] = useState(preDoc?.slug ?? '')
  const [dayIdx, setDayIdx] = useState(0)
  const [slot, setSlot] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [reason, setReason] = useState('')
  const [consent, setConsent] = useState(false)

  const h = hospitals.find((x) => x.id === hospital)!
  const docs = allDoctors.filter((d) => d.hospital === h.town)
  const chosen = allDoctors.find((d) => d.slug === doctor)
  const days = useMemo(() => Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() + i + 1); return d }), [])
  const day = days[dayIdx]
  const dayLabel = day.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })

  const next = () => {
    const er: Record<string, string> = {}
    if (step === 1 && !slot) er.slot = 'Pick a time slot.'
    if (step === 2) {
      if (!name.trim()) er.name = 'Enter your name.'
      if (!/^[6-9]\d{9}$/.test(phone.replace(/\D/g, '').slice(-10))) er.phone = 'Enter a 10-digit mobile number.'
      if (!consent) er.consent = 'Tick the box so we can confirm your appointment.'
    }
    setErrors(er)
    if (!Object.keys(er).length) setStep((s) => s + 1)
  }
  const onSubmit = (e: FormEvent) => { e.preventDefault(); next() }

  return (
    <Page title="Book appointment">
      <PageHero eyebrow="Find a doctor" title="Book an appointment" intro="Four short steps. We confirm by SMS or WhatsApp." image="consult" crumbs={[{ label: 'Find a doctor', to: '/doctors' }, { label: 'Book appointment' }]} />
      <Section>
        <div className="mx-auto max-w-3xl">
          <ol aria-label="Progress" className="mb-8 grid grid-cols-4 gap-2">
            {STEPS.map((s, i) => (
              <li key={s} aria-current={i === step ? 'step' : undefined} className="min-w-0">
                <div className={cn('h-1.5 rounded-full', i <= step ? 'bg-peacock-600' : 'bg-line')} />
                <p className={cn('mt-2 hidden text-sm font-bold sm:block', i === step ? 'text-ink' : 'text-muted')}>{i + 1}. {s}</p>
                <p className={cn('mt-2 text-xs font-bold sm:hidden', i === step ? 'text-ink' : 'text-muted')}>{i + 1}</p>
              </li>
            ))}
          </ol>
          <form noValidate onSubmit={onSubmit} className="rounded-[28px] bg-white p-6 ring-1 ring-line md:p-8">
            <h2 className="text-2xl font-semibold tracking-tight text-ink">{STEPS[step]}</h2>

            {step === 0 && (
              <div className="mt-6 space-y-6">
                <fieldset>
                  <legend className="mb-2 text-sm font-bold text-ink">Hospital</legend>
                  <div className="flex flex-wrap gap-2">{hospitals.map((x) => <button type="button" key={x.id} aria-pressed={hospital === x.id} onClick={() => { setHospital(x.id); setDoctor('') }} className={cn('h-10 rounded-full px-4 text-sm font-bold transition-colors', hospital === x.id ? 'bg-ink text-white' : 'bg-mist text-ink hover:bg-line')}>{x.town}</button>)}</div>
                </fieldset>
                <DoctorPicker doctors={docs} value={doctor} onChange={setDoctor} town={h.town} />
              </div>
            )}

            {step === 1 && (
              <div className="mt-6 space-y-6">
                <fieldset>
                  <legend className="mb-2 text-sm font-bold text-ink">Date</legend>
                  <div className="flex flex-wrap gap-2">{days.map((d, i) => <button type="button" key={i} aria-pressed={dayIdx === i} onClick={() => setDayIdx(i)} className={cn('min-w-[4.5rem] rounded-2xl px-3 py-2 text-center text-sm font-bold ring-1 transition', dayIdx === i ? 'bg-ink text-white ring-ink' : 'bg-white text-ink ring-line hover:ring-peacock-600')}><span className="block text-xs font-semibold opacity-70">{d.toLocaleDateString('en-IN', { weekday: 'short' })}</span>{d.getDate()} {d.toLocaleDateString('en-IN', { month: 'short' })}</button>)}</div>
                </fieldset>
                <fieldset>
                  <legend className="mb-2 text-sm font-bold text-ink">Time</legend>
                  <div className="flex flex-wrap gap-2">{SLOTS.map((s) => <button type="button" key={s} aria-pressed={slot === s} onClick={() => setSlot(s)} className={cn('h-10 rounded-full px-4 text-sm font-bold transition-colors', slot === s ? 'bg-sun text-ink' : 'bg-mist text-ink hover:bg-line')}>{s}</button>)}</div>
                  {errors.slot && <p role="alert" className="mt-2 text-sm font-bold text-alert">{errors.slot}</p>}
                  <p className="mt-3 text-sm text-muted">Slots are placeholders; the live schedule will come from the hospital system.</p>
                </fieldset>
              </div>
            )}

            {step === 2 && (
              <div className="mt-6 grid gap-4">
                <p className="rounded-2xl bg-mist p-4 text-sm text-ink"><strong>{chosen?.name ?? 'First available doctor'}</strong> · Sunrise {h.town} · {dayLabel}, {slot}</p>
                <Field label="Full name" error={errors.name}><input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" className={fieldCls} aria-invalid={!!errors.name} /></Field>
                <Field label="Mobile number" error={errors.phone}><input value={phone} onChange={(e) => setPhone(e.target.value)} type="tel" inputMode="tel" autoComplete="tel" placeholder="98xxxxxxxx" className={fieldCls} aria-invalid={!!errors.phone} /></Field>
                <Field label="Reason for visit (optional)"><textarea value={reason} onChange={(e) => setReason(e.target.value)} rows={3} className={cn(fieldCls, 'h-auto py-3')} /></Field>
                <label className="flex gap-3 text-sm leading-relaxed text-muted">
                  <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1 h-5 w-5 shrink-0 accent-[#006B80]" aria-invalid={!!errors.consent} />
                  <span>I agree that Sunrise may use my name and number to confirm and manage this appointment, as described in the <Link to="/privacy" className="font-bold text-peacock-600 underline">privacy notice</Link>. (DPDP consent)</span>
                </label>
                {errors.consent && <p role="alert" className="-mt-2 text-sm font-bold text-alert">{errors.consent}</p>}
              </div>
            )}

            {step === 3 && (
              <div className="mt-6 text-center" role="status">
                <CheckCircle size={64} weight="fill" className="mx-auto text-peacock-600" />
                <h3 className="mt-3 text-2xl font-semibold tracking-tight text-ink">Request received</h3>
                <p className="mx-auto mt-2 max-w-[44ch] text-muted">Thank you, {name.split(' ')[0] || 'there'}. We will confirm your appointment by SMS or WhatsApp on the number you gave.</p>
                <dl className="mx-auto mt-6 max-w-sm space-y-2 rounded-2xl bg-mist p-5 text-left text-ink">
                  <div className="flex justify-between gap-4"><dt className="text-muted">Hospital</dt><dd className="font-bold">Sunrise {h.town}</dd></div>
                  <div className="flex justify-between gap-4"><dt className="text-muted">Doctor</dt><dd className="font-bold">{chosen?.name ?? 'First available'}</dd></div>
                  <div className="flex justify-between gap-4"><dt className="text-muted">When</dt><dd className="text-right font-bold">{dayLabel}, {slot}</dd></div>
                </dl>
                <p className="mt-4 text-sm text-muted">In an emergency, do not wait: call the hospital directly.</p>
                <LinkButton href="#/" variant="outline" className="mt-6">Back to home</LinkButton>
              </div>
            )}

            {step < 3 && (
              <div className="mt-8 flex items-center justify-between gap-3">
                <Button type="button" variant="outline" onClick={() => setStep((s) => Math.max(0, s - 1))} className={cn(step === 0 && 'invisible')}><ArrowLeft size={18} weight="bold" /> Back</Button>
                <Button type="submit">{step === 2 ? 'Confirm request' : 'Continue'} <ArrowRight size={18} weight="bold" /></Button>
              </div>
            )}
          </form>
        </div>
      </Section>
    </Page>
  )
}

/* -------------------------------- search -------------------------------- */
export function SearchPage() {
  const q = (getQuery().q ?? '').trim()
  const [text, setText] = useState(q)
  const onSubmit = (e: FormEvent) => { e.preventDefault(); window.location.hash = `#/search?q=${encodeURIComponent(text.trim())}` }
  const m = (s: string) => s.toLowerCase().includes(q.toLowerCase())
  type R = { to: string; t: string; d: string }
  const res: Record<string, R[]> = q ? {
    Doctors: allDoctors.filter((d) => m(`${d.name} ${d.area} ${getDept(d.dept)?.name ?? ''}`)).map((d) => ({ to: `/doctors/${d.slug}`, t: d.name, d: `${getDept(d.dept)?.name} · ${d.hospital}` })),
    Treatments: treatments.filter((t) => m(`${t.name} ${t.summary}`)).map((t) => ({ to: `/treatments/${t.slug}`, t: t.name, d: getDept(t.dept)?.name ?? '' })),
    Specialities: departments.filter((d) => m(`${d.name} ${d.blurb}`)).map((d) => ({ to: `/specialities/${d.slug}`, t: d.name, d: d.blurb })),
    Symptoms: symptoms.filter((s) => m(`${s.name} ${s.hint}`)).map((s) => ({ to: `/symptoms/${s.slug}`, t: s.name, d: s.hint })),
    Articles: posts.filter((p) => m(`${p.title} ${p.intro}`)).map((p) => ({ to: `/health-hub/${p.slug}`, t: p.title, d: p.cat })),
    Pages: [...siteTree.flatMap((s) => [s, ...(s.children ?? [])]), ...footerCompanies, ...footerUtility].filter((n) => m(n.title)).map((n) => ({ to: n.path, t: n.title, d: n.note ?? '' })),
  } : {}
  const total = Object.values(res).reduce((a, b) => a + b.length, 0)
  return (
    <Page title="Search">
      <PageHero eyebrow="Search" title={q ? `Results for “${q}”` : 'Search Sunrise'} crumbs={[{ label: 'Search' }]} />
      <Section>
        <form onSubmit={onSubmit} role="search" className="mb-10 flex max-w-2xl gap-2">
          <label className="relative flex-1"><span className="sr-only">Search the site</span><MagnifyingGlass size={20} weight="bold" className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" /><input value={text} onChange={(e) => setText(e.target.value)} placeholder="Doctor, treatment, symptom…" className={cn(fieldCls, 'pl-12')} /></label>
          <Button type="submit" size="lg">Search</Button>
        </form>
        {q && <p className="mb-6 text-sm font-bold text-muted" aria-live="polite">{total} result{total === 1 ? '' : 's'}</p>}
        <div className="space-y-10">
          {Object.entries(res).filter(([, r]) => r.length).map(([group, r]) => (
            <div key={group}><h2 className="mb-4 text-2xl font-semibold tracking-tight text-ink">{group}</h2><Grid>{r.slice(0, 6).map((x) => <CardLink key={x.to} to={x.to} title={x.t}>{x.d}</CardLink>)}</Grid></div>
          ))}
          {q && total === 0 && <Card title="No results">Try a shorter word, or call us on <a className="font-bold text-peacock-600" href="tel:+914842660000"><Phone className="inline" size={16} weight="fill" /> +91 484 266 0000</a>.</Card>}
        </div>
      </Section>
    </Page>
  )
}
