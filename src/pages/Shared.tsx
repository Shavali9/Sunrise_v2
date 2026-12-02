import { useMemo, useState } from 'react'
import { ArrowRight, Clock, MapPin, MagnifyingGlass, Phone, Quotes, VideoCamera } from '@phosphor-icons/react'
import { hospitals } from '../data'
import {
  allDoctors, allPackages, hosp, branchDepts, branchInfo, branchPhone, branchTel, branchTreatments, branchWa, departments, facilityList, getBranch, getDept,
  getTreatment, GROUP_PHONE, treatments, type Aud, type Treatment,
} from '../content'
import { Link } from '../router'
import { Accordion } from '../components/ui/accordion'
import { DeptIcon, TreatmentIcon } from '../components/med-icons'
import { Reveal } from '../components/ui/reveal'
import {
  Bullets, Card, CardLink, BranchNav, Chips, ConnectCard, CtaBand, CtaButtons, DoctorCard, EnquiryForm, fieldCls, Grid, MapEmbed, Page, PageHero, PhotoCard, Section,
} from '../components/page'
import { LinkButton } from '../components/ui/button'
import { GynaecologyPage } from './DeptGynae'
import { HerniaPage } from './TreatmentHernia'

/** `branch` undefined = group (corporate) level; defined = that branch's mini-site. */
type B = { branch?: string }
const useCtx = (id?: string) => {
  const b = id ? getBranch(id) : undefined
  const base = b ? `/hospitals/${b.id}` : ''
  const crumbs = b ? [{ label: 'Our hospitals', to: '/hospitals' }, { label: `Sunrise ${b.town}`, to: base }] : []
  return { b, base, crumbs, name: b ? `Sunrise ${b.town}` : 'Sunrise Group' }
}

export function DoctorsPage({ branch }: B) {
  const { b, crumbs, name } = useCtx(branch)
  const [q, setQ] = useState('')
  const [dept, setDept] = useState('All')
  const [tr, setTr] = useState('All')
  const [g, setG] = useState('All')
  const pool = useMemo(() => allDoctors.filter((d) => !b || d.hospital === b.town), [b])
  const deptOpts = ['All', ...new Set(pool.map((d) => d.dept))]
  const trOpts = ['All', ...new Set(pool.flatMap((d) => d.treatments))]
  const list = pool.filter((d) =>
    (dept === 'All' || d.dept === dept) && (tr === 'All' || d.treatments.includes(tr)) &&
    (g === 'All' || (g === 'Female' ? d.gender === 'F' : d.gender === 'M')) &&
    (!q || `${d.name} ${d.area}`.toLowerCase().includes(q.toLowerCase())))
  const sel = 'h-12 rounded-2xl bg-white px-4 font-bold text-ink ring-1 ring-line'
  return (
    <Page title={`Doctors — ${name}`}>
      <PageHero eyebrow="Doctors" title={b ? `Doctors at Sunrise ${b.town}` : 'Find a doctor'} intro="Search by name, department or treatment, then send an enquiry directly." image="consult" crumbs={b ? [...crumbs, { label: 'Doctors' }] : [{ label: 'Find a doctor' }]} />
      {b && <BranchNav id={b.id} active="/doctors" />}
      <Section>
        <div className="mb-8 grid gap-3 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <label className="relative">
            <span className="sr-only">Search doctors</span>
            <MagnifyingGlass size={20} weight="bold" className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name or speciality" className={`${fieldCls} !h-12 bg-white pl-12 ring-line`} />
          </label>
          <label><span className="sr-only">Department</span>
            <select value={dept} onChange={(e) => setDept(e.target.value)} className={`${sel} w-full`}>{deptOpts.map((o) => <option key={o} value={o}>{o === 'All' ? 'All departments' : getDept(o)?.name}</option>)}</select></label>
          <label><span className="sr-only">Treatment</span>
            <select value={tr} onChange={(e) => setTr(e.target.value)} className={`${sel} w-full`}>{trOpts.map((o) => <option key={o} value={o}>{o === 'All' ? 'All treatments' : getTreatment(o)?.name}</option>)}</select></label>
          <label><span className="sr-only">Gender</span>
            <select value={g} onChange={(e) => setG(e.target.value)} className={`${sel} w-full`}>{['All', 'Female', 'Male'].map((o) => <option key={o} value={o}>{o === 'All' ? 'Any gender' : o}</option>)}</select></label>
        </div>
        <p className="mb-4 text-sm font-bold text-muted" aria-live="polite">{list.length} doctor{list.length === 1 ? '' : 's'}</p>
        {list.length ? <Grid>{list.map((d) => <DoctorCard key={d.slug} d={d} hospitalLink={!b} />)}</Grid> : <p className="rounded-3xl bg-white p-8 text-muted ring-1 ring-line">{pool.length ? 'No doctors match. Try clearing a filter.' : `The doctor list for Sunrise ${b?.town} will be added soon. Call the hospital to be directed to the right specialist.`}</p>}
        <p className="mt-6 text-sm text-muted">Profiles copied from the existing Sunrise website (Kochi). Registration numbers to be supplied.</p>
      </Section>
      <CtaBand tel={b ? branchTel(b) : undefined} wa={b ? branchWa(b) : undefined} phone={b ? branchPhone(b) : undefined} book={b ? `/hospitals/${b.id}/contact` : undefined} />
    </Page>
  )
}

export function TreatmentsPage({ branch }: B) {
  const { b, base, crumbs, name } = useCtx(branch)
  const list = b ? branchTreatments(b.id) : treatments
  const [dept, setDept] = useState('All')
  const depts = b ? branchDepts(b.id) : departments
  const shown = list.filter((t) => dept === 'All' || t.dept === dept)
  return (
    <Page title={`Treatments — ${name}`}>
      <PageHero eyebrow="Treatments" title={b ? `Treatments available in ${b.town}` : 'Treatments across Sunrise'} intro="Plain-language guides to common conditions and procedures. Pick one to see symptoms, options and doctors." image="surgery" crumbs={[...crumbs, { label: 'Treatments' }]} />
      {b && <BranchNav id={b.id} active="/treatments" />}
      <Section>
        <div className="mb-8"><Chips label="Filter by department" icons={Object.fromEntries(depts.map((d) => [d.name, <DeptIcon key={d.slug} slug={d.slug} size={18} />]))} value={dept === 'All' ? 'All' : getDept(dept)?.name ?? 'All'} onChange={(v) => setDept(v === 'All' ? 'All' : depts.find((d) => d.name === v)?.slug ?? 'All')} options={['All', ...depts.filter((d) => d.treatments.length).map((d) => d.name)]} /></div>
        <Grid>{shown.map((t) => <CardLink key={t.slug} to={`/treatments/${t.slug}`} icon={<TreatmentIcon slug={t.slug} dept={t.dept} />} title={t.name} meta={getDept(t.dept)?.name}>{t.summary.split('. ')[0] + '.'}</CardLink>)}</Grid>
      </Section>
      <CtaBand tel={b ? branchTel(b) : undefined} wa={b ? branchWa(b) : undefined} phone={b ? branchPhone(b) : undefined} book={b ? `${base}/contact` : undefined} />
    </Page>
  )
}

export function TreatmentDetail({ branch, slug }: B & { slug: string }) {
  const { b, base, crumbs, name } = useCtx(branch)
  const t = getTreatment(slug)
  if (!t) return <NotFound />
  if (t.slug === 'hernia-surgery' && (!b || b.id === 'kochi')) return <HerniaPage />
  const docs = allDoctors.filter((d) => d.treatments.includes(t.slug) && (!b || d.hospital === b.town))
  const offered = hospitals.filter((h) => branchTreatments(h.id).some((x) => x.slug === t.slug))
  return (
    <Page title={`${t.name} — ${name}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: t.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }) }} />
      <PageHero eyebrow={getDept(t.dept)?.name} title={b ? `${t.name} in ${b.town}` : t.name} intro={t.summary} crumbs={[...crumbs, { label: 'Treatments', to: `${base}/treatments` }, { label: t.name }]}>
        <CtaButtons dark tel={b ? branchTel(b) : undefined} wa={b ? branchWa(b) : undefined} book="/book" />
      </PageHero>
      <Section tone="white">
        <div className="grid gap-12 lg:grid-cols-2">
          <Reveal><h2 className="mb-5 text-3xl font-semibold tracking-tight text-ink">Symptoms</h2><Bullets items={t.symptoms} /></Reveal>
          <Reveal delay={0.1}><h2 className="mb-5 text-3xl font-semibold tracking-tight text-ink">Causes</h2><Bullets items={t.causes} /></Reveal>
        </div>
      </Section>
      <Section eyebrow="Treatment options" title="What your doctor may suggest">
        <Grid>{t.options.map((o) => <Card key={o.t} title={o.t}>{o.d}</Card>)}</Grid>
        <p className="mt-5 text-sm text-muted">General information, not medical advice. The right treatment depends on an examination by your doctor.</p>
      </Section>
      <Section tone="white" eyebrow="Why Sunrise" title={`Why choose ${name} for ${t.name.toLowerCase()}`}>
        <Grid cols={4}>
          {[['Specialist team', 'Treated by consultants in the relevant department.'], ['24×7 emergency', 'Emergency department open round the clock.'], ['Clear estimates', 'Plan and cost explained in writing before you decide.'], ['Cashless options', 'Insurance desk helps with pre-authorisation.']].map(([a, c]) => <Card key={a} title={a}>{c}</Card>)}
        </Grid>
        {!b && offered.length > 0 && (
          <div className="mt-8"><p className="mb-3 font-bold text-ink">Available at</p><div className="flex flex-wrap gap-2">{offered.map((h) => <Link key={h.id} to={`/hospitals/${h.id}`} className="rounded-full bg-mist px-4 py-2 font-bold text-peacock-600 ring-1 ring-line hover:ring-peacock-600">{h.town}</Link>)}</div></div>
        )}
      </Section>
      <Section eyebrow="Doctors" title="Related doctors">
        {docs.length ? <Grid>{docs.map((d) => <DoctorCard key={d.slug} d={d} hospitalLink={!b} />)}</Grid> : <p className="text-muted">Doctor list for this treatment will be added soon. Call us to be directed to the right specialist.</p>}
      </Section>
      <Section tone="white" eyebrow="Testimonials" title="Patient reviews">
        <Testimonials />
      </Section>
      <Section eyebrow="FAQs" title="Questions patients ask"><div className="max-w-3xl"><Accordion items={t.faqs} /></div></Section>
      <Section tone="white" id="enquiry">
        <div className="mx-auto max-w-2xl"><EnquiryForm title={`Enquire about ${t.name.toLowerCase()}`} context="Tell us where and when. We will call to fix a consultation." hospital={b?.id} dept={t.dept} treatment={t.slug} withMessage /></div>
      </Section>
    </Page>
  )
}

export function Testimonials() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {[1, 2, 3].map((i) => (
        <figure key={i} className="rounded-3xl bg-mist p-6 ring-1 ring-line">
          <Quotes size={28} weight="fill" className="text-chrome" aria-hidden />
          <blockquote className="mt-3 leading-relaxed text-ink">Patient review will appear here after written consent is recorded.</blockquote>
          <figcaption className="mt-4 text-sm font-bold text-muted">Patient name · Hospital</figcaption>
        </figure>
      ))}
      <p className="text-sm text-muted md:col-span-3">Placeholder cards. Replace with consent-cleared reviews supplied by Sunrise.</p>
    </div>
  )
}

export function VideoTiles({ items }: { items: string[] }) {
  return (
    <Grid>{items.map((v) => <div key={v} className="grid aspect-video place-items-center rounded-3xl bg-ink text-white"><span className="flex flex-col items-center gap-2 text-sm font-bold"><VideoCamera size={36} weight="fill" className="text-sun" />{v} — placeholder</span></div>)}</Grid>
  )
}

export function DepartmentsPage({ branch }: B) {
  const { b, base, crumbs, name } = useCtx(branch)
  const pool = b ? branchDepts(b.id) : departments
  const [q, setQ] = useState('')
  const [show, setShow] = useState<'all' | 'treatments' | 'doctors'>('all')
  const docCount = (slug: string) => allDoctors.filter((x) => x.dept === slug && (!b || x.hospital === b.town)).length
  const term = q.trim().toLowerCase()
  const list = pool.filter((d) =>
    (!term || `${d.name} ${d.blurb}`.toLowerCase().includes(term)) &&
    (show === 'all' || (show === 'treatments' ? d.treatments.length > 0 : docCount(d.slug) > 0)))
  const filtered = !!term || show !== 'all'
  return (
    <Page title={`Departments — ${name}`}>
      <PageHero eyebrow="Departments" title={b ? `Departments at Sunrise ${b.town}` : 'Specialities'} intro="Departments A–Z. Each page links to its treatments and doctors." image="surgery" crumbs={[...crumbs, { label: 'Specialities' }]} />
      {b && <BranchNav id={b.id} active="/departments" />}
      <Section>
        <form role="search" onSubmit={(e) => e.preventDefault()} className="mb-6 grid gap-3 md:grid-cols-[1.6fr_1fr]">
          <label className="relative">
            <span className="sr-only">Search departments</span>
            <MagnifyingGlass size={20} weight="bold" className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
            <input
              type="search" value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => { if (e.key === 'Escape') setQ('') }}
              placeholder="Search departments, e.g. heart, pregnancy, kidney" className={`${fieldCls} !h-12 bg-white pl-12 ring-line`}
            />
          </label>
          <label>
            <span className="sr-only">Filter departments</span>
            <select value={show} onChange={(e) => setShow(e.target.value as typeof show)} className="h-12 w-full rounded-2xl bg-white px-4 font-bold text-ink ring-1 ring-line">
              <option value="all">All departments</option>
              <option value="treatments">With treatment pages</option>
              <option value="doctors">With doctor profiles</option>
            </select>
          </label>
        </form>
        <div className="mb-4 flex items-center justify-between gap-4">
          <p className="text-sm font-bold text-muted" aria-live="polite">{list.length} department{list.length === 1 ? '' : 's'}{filtered ? ` of ${pool.length}` : ''}</p>
          {filtered && <button type="button" onClick={() => { setQ(''); setShow('all') }} className="min-h-11 rounded-full px-4 text-sm font-bold text-peacock-600 hover:bg-sun/30">Clear filters</button>}
        </div>
        {list.length
          ? <Grid>{list.map((d) => <CardLink key={d.slug} to={`${b ? `${base}/departments` : '/specialities'}/${d.slug}`} icon={<DeptIcon slug={d.slug} />} title={d.name} meta={`${d.treatments.length} treatment${d.treatments.length === 1 ? '' : 's'}`}>{d.blurb}</CardLink>)}</Grid>
          : <p className="rounded-3xl bg-white p-8 text-muted ring-1 ring-line">No department matches “{q}”. Try a shorter word, or clear the filters.</p>}
      </Section>
      <CtaBand tel={b ? branchTel(b) : undefined} wa={b ? branchWa(b) : undefined} phone={b ? branchPhone(b) : undefined} book={b ? `${base}/contact` : undefined} />
    </Page>
  )
}

export function DepartmentDetail({ branch, slug }: B & { slug: string }) {
  const { b, base, crumbs, name } = useCtx(branch)
  const d = getDept(slug)
  if (!d) return <NotFound />
  if (d.slug === 'gynaecology' && (!b || b.id === 'kochi')) return <GynaecologyPage />
  const docs = allDoctors.filter((x) => x.dept === d.slug && (!b || x.hospital === b.town))
  return (
    <Page title={`${d.name} — ${name}`}>
      <PageHero eyebrow="Department" title={b ? `${d.name} at ${b.town}` : d.name} intro={d.blurb} crumbs={[...crumbs, { label: 'Departments', to: b ? `${base}/departments` : '/specialities' }, { label: d.name }]}>
        <CtaButtons dark tel={b ? branchTel(b) : undefined} wa={b ? branchWa(b) : undefined} book="/book" />
      </PageHero>
      <Section eyebrow="Treatments" title="Conditions we treat">
        {d.treatments.length ? <Grid>{d.treatments.map((s) => { const t = getTreatment(s) as Treatment; return <CardLink key={s} to={`/treatments/${s}`} icon={<TreatmentIcon slug={s} dept={t.dept} />} title={t.name}>{t.summary.split('. ')[0] + '.'}</CardLink> })}</Grid> : <p className="text-muted">Treatment guides for this department are being added. Call us to speak to a doctor.</p>}
      </Section>
      <Section tone="white" eyebrow="Doctors" title={`${d.name} doctors`}>
        {docs.length ? <Grid>{docs.map((x) => <DoctorCard key={x.slug} d={x} hospitalLink={!b} />)}</Grid> : <p className="text-muted">Doctor profiles will be added soon.</p>}
      </Section>
      <CtaBand tel={b ? branchTel(b) : undefined} wa={b ? branchWa(b) : undefined} phone={b ? branchPhone(b) : undefined} book={b ? `${base}/contact` : undefined} />
    </Page>
  )
}

export function FacilitiesPage({ branch }: B) {
  const { b, crumbs, name } = useCtx(branch)
  const list = b ? facilityList.filter((f) => branchInfo[b.id].facilities.includes(f.slug)) : facilityList
  return (
    <Page title={`Facilities — ${name}`}>
      <PageHero eyebrow="Facilities" title={b ? `Facilities at Sunrise ${b.town}` : 'Facilities'} intro="Intensive care, operating theatres, diagnostics, emergency and patient rooms." image="icu" crumbs={[...crumbs, { label: 'Facilities' }]} />
      <Section><Grid>{list.map((f) => <PhotoCard key={f.slug} title={f.name} image={f.img}>{f.blurb}</PhotoCard>)}</Grid><p className="mt-6 text-sm text-muted">Illustrative stock photos; replace with photos of each Sunrise hospital. Availability to be confirmed by each hospital.</p></Section>
      <CtaBand tel={b ? branchTel(b) : undefined} wa={b ? branchWa(b) : undefined} phone={b ? branchPhone(b) : undefined} book={b ? `/hospitals/${b.id}/contact` : undefined} />
    </Page>
  )
}

export function PackagesPage({ branch, aud, title, intro }: B & { aud?: Aud; title?: string; intro?: string }) {
  const { b, crumbs, name } = useCtx(branch)
  const [sel, setSel] = useState<string>(aud ?? 'All')
  const list = allPackages.filter((p) => sel === 'All' || p.aud.includes(sel as Aud))
  const t = title ?? 'Health check packages'
  return (
    <Page title={`${t} — ${name}`}>
      <PageHero eyebrow="Patient services" title={t} intro={intro ?? 'One set of health check packages, filtered for patients, international visitors and employers.'} crumbs={[...crumbs, { label: 'Patient services', to: '/services' }, { label: t }]} />
      <Section>
        {!aud && <div className="mb-8"><Chips label="Who is it for" options={['All', 'Patient', 'International', 'Employee']} value={sel} onChange={setSel} /></div>}
        <div className="grid gap-4 md:grid-cols-3">
          {list.map((p) => (
            <article key={p.name} className="flex flex-col rounded-3xl bg-white p-6 ring-1 ring-line">
              <p className="text-xs font-extrabold uppercase tracking-[.14em] text-peacock-600">{p.aud.join(' · ')}</p>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight text-ink">{p.name}</h3>
              <p className="mt-1 text-muted">{p.for}</p>
              <p className="mt-4 font-display text-3xl font-semibold text-ink">{p.price === 'On request' ? p.price : `₹${p.price}`}</p>
              <ul className="mt-4 flex-1 space-y-2 text-ink">{p.items.map((i) => <li key={i} className="flex gap-2"><span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-chrome" />{i}</li>)}</ul>
              <LinkButton href={`#${b ? `${hosp(b.id)}/contact` : '/book'}`} className="mt-6">Book this package</LinkButton>
            </article>
          ))}
        </div>
        <p className="mt-6 text-sm text-muted">Prices are placeholders pending confirmation by Sunrise.</p>
      </Section>
    </Page>
  )
}

export function ContactPage({ branch }: B) {
  const { b, crumbs, name } = useCtx(branch)
  const list = b ? [b] : hospitals.map((h) => getBranch(h.id)!)
  return (
    <Page title={`Contact — ${name}`}>
      <PageHero eyebrow="Contact" title={b ? `Contact & directions — ${b.town}` : 'Contact us'} intro="Call, message or visit. For emergencies, call the hospital directly." crumbs={[...crumbs, { label: 'Contact' }]}>
        <CtaButtons dark tel={b ? branchTel(b) : undefined} wa={b ? branchWa(b) : undefined} phone={b ? branchPhone(b) : GROUP_PHONE} book={b ? `/hospitals/${b.id}/contact` : undefined} />
      </PageHero>
      {b && <BranchNav id={b.id} active="/contact" />}
      <Section>
        <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr]">
          <div className="space-y-4">
            {list.map((h) => (
              <article key={h.id} className="rounded-3xl bg-white p-6 ring-1 ring-line">
                <h2 className="text-2xl font-semibold tracking-tight text-ink">Sunrise {h.town}</h2>
                <ul className="mt-4 space-y-3 text-ink">
                  <li className="flex gap-3"><MapPin size={20} weight="fill" className="mt-0.5 shrink-0 text-peacock-600" />{h.address ?? `${h.district} — address to be added`}</li>
                  <li className="flex gap-3"><Phone size={20} weight="fill" className="mt-0.5 shrink-0 text-peacock-600" /><a href={`tel:${branchTel(h)}`} className="font-bold hover:underline">{branchPhone(h)}</a>{!h.phone && <span className="text-sm text-muted">(group number)</span>}</li>
                  <li className="flex gap-3"><Clock size={20} weight="fill" className="mt-0.5 shrink-0 text-peacock-600" />{h.hours}</li>
                </ul>
                {!b && <Link to={`/hospitals/${h.id}`} className="mt-4 inline-flex items-center gap-1.5 font-bold text-peacock-600">Hospital page <ArrowRight size={16} weight="bold" /></Link>}
              </article>
            ))}
          </div>
          <div className="space-y-6">
            <ConnectCard />
            {!b && <div className="flex flex-wrap gap-3"><LinkButton href="#/contact/emergency" variant="outline">Emergency numbers</LinkButton><LinkButton href="#/contact/locations" variant="outline">Locations map</LinkButton></div>}
            <MapEmbed query={b ? b.mapQuery : 'Sunrise Hospital Kakkanad Kochi'} title={b ? `Map of Sunrise ${b.town}` : 'Map of Sunrise Kochi'} />
            <div id="form"><EnquiryForm title="Send an enquiry" context="We will call you back during working hours." hospital={b?.id} withMessage /></div>
          </div>
        </div>
      </Section>
    </Page>
  )
}

export function NotFound() {
  return (
    <Page title="Page not found">
      <PageHero title="We couldn’t find that page" intro="The link may be old or incomplete." crumbs={[{ label: 'Not found' }]}><LinkButton href="#/">Go to home</LinkButton></PageHero>
      <Section><Grid cols={4}>{[['Hospitals', '/hospitals'], ['Doctors', '/doctors'], ['Treatments', '/treatments'], ['Contact', '/contact']].map(([t, to]) => <CardLink key={to} to={to} title={t} />)}</Grid></Section>
    </Page>
  )
}

