import { useState } from 'react'
import { Airplane, ArrowRight, MapPin, Phone, SealCheck, Siren, Warning } from '@phosphor-icons/react'
import { hospitals, faqs } from '../data'
import { allDoctors, blogCategories, branchPhone, branchTel, getBranch, getPost, getTreatment, hosp, img, intlServices, posts, symptoms } from '../content'
import { footerCompanies, footerUtility, nodeTitle, pages, sectionOf, siteTree, type Block, type NavNode } from '../sitemap'
import { Link } from '../router'
import { Accordion } from '../components/ui/accordion'
import { DeptIcon, TreatmentIcon } from '../components/med-icons'
import { LinkButton } from '../components/ui/button'
import { Reveal } from '../components/ui/reveal'
import { Card, CardLink, Chips, CtaBand, DoctorCard, EnquiryForm, Grid, MapEmbed, Page, PageHero, Section, type Crumb } from '../components/page'
import { NotFound, Testimonials, VideoTiles } from './Shared'
import { cn } from '../lib/cn'

export function OurHospitals() {
  return (
    <Page title="Our hospitals">
      <PageHero eyebrow="Our hospitals" title="Six hospitals across Kerala" intro="Each hospital has its own page with doctors, departments, treatments, services and directions." crumbs={[{ label: 'Our hospitals' }]} />
      <Section>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {hospitals.map((h) => (
            <Link key={h.id} to={hosp(h.id)} className="group overflow-hidden rounded-3xl bg-white ring-1 ring-line transition hover:-translate-y-0.5 hover:ring-peacock-600">
              <div aria-hidden className="relative h-36 overflow-hidden" style={{ background: `linear-gradient(135deg, ${h.hue[0]}, ${h.hue[1]})` }}>
                <img src={img('kerala')} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-45 mix-blend-multiply" />
              </div>
              <div className="p-6">
                <p className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[.14em] text-peacock-600">{h.nabh && <SealCheck size={14} weight="fill" />}{h.note}</p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink">Sunrise {h.town}</h2>
                <p className="mt-1 flex items-center gap-1.5 text-muted"><MapPin size={16} weight="fill" /> {h.district}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 font-bold text-peacock-600">Visit hospital page <ArrowRight size={16} weight="bold" className="transition-transform group-hover:translate-x-1" /></span>
              </div>
            </Link>
          ))}
        </div>
      </Section>
      <Section tone="white" eyebrow="Network map" title="Find your nearest hospital"><MapEmbed query="Sunrise Hospital Kerala" title="Map of Sunrise hospitals" /></Section>
    </Page>
  )
}

/* ------------------------- generic content pages ------------------------ */
export function EmergencyNumbers() {
  return (
    <Grid>
      {hospitals.map((h) => {
        const b = getBranch(h.id)!
        return (
          <div key={h.id} className="rounded-3xl bg-white p-6 ring-1 ring-line">
            <h3 className="text-xl font-semibold tracking-tight text-ink">Sunrise {h.town}</h3>
            <a href={`tel:${branchTel(h)}`} className="mt-3 inline-flex items-center gap-2 font-display text-2xl font-semibold text-alert"><Siren size={22} weight="fill" /> {branchPhone(h)}</a>
            {!h.phone && <p className="mt-1 text-sm text-muted">Group number; hospital number to be added.</p>}
            <p className="mt-2 text-muted">{b.hours}</p>
          </div>
        )
      })}
    </Grid>
  )
}

export function Gallery() {
  const items = [['icu', 'Intensive care'], ['surgery', 'Operating theatre'], ['lab', 'Laboratory'], ['imaging', 'Diagnostic imaging'], ['emergency', 'Emergency'], ['rooms', 'Patient rooms'], ['consult', 'Consultation'], ['kerala', 'Kerala']]
  return (
    <>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {items.map(([k, t]) => <figure key={k} className="overflow-hidden rounded-3xl ring-1 ring-line"><img src={img(k)} alt={`${t} (illustrative photo)`} loading="lazy" className="aspect-[4/3] w-full object-cover" /></figure>)}
      </div>
      <p className="mt-4 text-sm text-muted">Illustrative stock photos; replace with photography from Sunrise hospitals.</p>
    </>
  )
}

export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => (
        <Section key={i} tone={i % 2 ? 'mist' : 'white'} title={b.h}>
          {b.type === 'cards' && <Grid>{b.items.map((x) => <Card key={x.t} title={x.t}>{x.d}</Card>)}</Grid>}
          {b.type === 'steps' && <ol className="grid gap-4 md:grid-cols-3">{b.items.map((x, n) => <li key={x.t} className="rounded-3xl bg-white p-6 ring-1 ring-line"><span className="grid h-10 w-10 place-items-center rounded-full bg-sun font-display text-lg font-semibold text-ink">{n + 1}</span><h3 className="mt-4 text-xl font-semibold tracking-tight text-ink">{x.t}</h3><p className="mt-1 text-muted">{x.d}</p></li>)}</ol>}
          {b.type === 'quotes' && (<><Testimonials /><p className="mt-5 text-sm text-muted">{b.note}</p></>)}
          {b.type === 'videos' && (<><VideoTiles items={b.items} /><p className="mt-4 text-sm text-muted">{b.note}</p></>)}
          {b.type === 'downloads' && <div className="space-y-3">{b.items.map((x) => <div key={x.t} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white p-5 ring-1 ring-line"><div><p className="font-bold text-ink">{x.t}</p><p className="text-sm text-muted">{x.d}</p></div><span className="rounded-full bg-mist px-4 py-2 text-sm font-bold text-muted">Download (placeholder)</span></div>)}</div>}
          {b.type === 'faqs' && <div className="max-w-3xl"><Accordion items={faqs} /></div>}
          {b.type === 'numbers' && <EmergencyNumbers />}
          {b.type === 'gallery' && <Gallery />}
        </Section>
      ))}
    </>
  )
}

/** Breadcrumb trail for a v2 path: Section › Page. */
export const crumbsFor = (path: string): Crumb[] => {
  const sec = sectionOf(path)
  const title = nodeTitle(path) ?? pages[path]?.title ?? ''
  if (!sec) return [{ label: title }]
  return path === sec.path ? [{ label: sec.title }] : [{ label: sec.title, to: sec.path }, { label: title }]
}

export function ChildCards({ nodes }: { nodes: NavNode[] }) {
  return <Grid>{nodes.map((c) => <CardLink key={c.path} to={c.path} title={c.title} meta={c.confirm ? 'Needs confirmation' : undefined}>{c.note}</CardLink>)}</Grid>
}

/** Any page of the v2 tree that is content-only: hero, blocks, optional form, child pages. */
export function PageView({ path }: { path: string }) {
  const def = pages[path]
  if (!def) return <NotFound />
  const sec = siteTree.find((s) => s.path === path)
  const eyebrow = sectionOf(path)?.title
  return (
    <Page title={def.title}>
      <PageHero eyebrow={eyebrow} title={def.title} intro={def.intro} crumbs={crumbsFor(path)} />
      {def.confirm && <div className="border-y border-dashed border-chrome bg-[#FFF6E0] px-5 py-3"><p className="mx-auto max-w-[1320px] text-sm font-bold text-[#7A4B00]">Prototype note · needs Sunrise’s confirmation: {def.confirm}</p></div>}
      {def.blocks && <Blocks blocks={def.blocks} />}
      {sec?.children && <Section tone="white" title={`In ${sec.title}`}><ChildCards nodes={sec.children} /></Section>}
      {def.form ? <Section tone={def.blocks ? 'mist' : 'white'}><div className="mx-auto max-w-2xl"><EnquiryForm title={def.form} withMessage /></div></Section> : !sec?.children && <CtaBand />}
    </Page>
  )
}

/* ------------------------------ symptoms ------------------------------ */
export function SymptomsPage() {
  return (
    <Page title="Symptom checker">
      <PageHero eyebrow="Find care by symptom" title="What are you feeling?" intro="Choose a symptom and we will suggest conditions to ask a doctor about, with related treatments and doctors. This is a guide, not a diagnosis." crumbs={[{ label: 'Symptoms' }]} />
      <Section><Grid>{symptoms.map((s) => <CardLink key={s.slug} to={`/symptoms/${s.slug}`} title={s.name}>{s.hint}</CardLink>)}</Grid></Section>
    </Page>
  )
}

export function SymptomDetail({ slug }: { slug: string }) {
  const s = symptoms.find((x) => x.slug === slug)
  if (!s) return <NotFound />
  const docs = allDoctors.filter((d) => d.treatments.some((t) => s.treatments.includes(t)))
  return (
    <Page title={s.name}>
      <PageHero eyebrow="Symptom" title={s.name} intro={s.hint} crumbs={[{ label: 'Symptoms', to: '/symptoms' }, { label: s.name }]} />
      {s.urgent && <div role="alert" className="bg-alert px-5 py-4 text-white"><p className="mx-auto flex max-w-[1320px] items-center gap-3 font-bold"><Warning size={22} weight="fill" /> {s.urgent}</p></div>}
      <Section eyebrow="Suggested" title="Conditions to discuss with a doctor">
        <Grid>{s.treatments.map((t) => { const tr = getTreatment(t)!; return <CardLink key={t} to={`/treatments/${t}`} icon={<TreatmentIcon slug={t} dept={tr.dept} />} title={tr.name}>{tr.summary.split('. ')[0] + '.'}</CardLink> })}</Grid>
        <p className="mt-5 text-sm text-muted">Suggestions are general information. Only a doctor can diagnose after an examination.</p>
      </Section>
      <Section tone="white" eyebrow="Doctors" title="Related doctors"><Grid>{docs.slice(0, 6).map((d) => <DoctorCard key={d.slug} d={d} hospitalLink />)}</Grid></Section>
      <Section><div className="mx-auto max-w-2xl"><EnquiryForm title="Talk to a doctor about this" treatment={s.treatments[0]} withMessage /></div></Section>
    </Page>
  )
}

/* ---------------------------- international --------------------------- */
export function International() {
  const sec = siteTree.find((s) => s.path === '/international')!
  return (
    <Page title="International patients">
      <PageHero eyebrow="International patients" title="Treatment in Kerala, planned from wherever you are" intro="Overview and why choose us: send your reports, get a treatment plan and estimate, and let our team help with the rest." crumbs={[{ label: 'International' }]}>
        <LinkButton href="#/international/treatment-plan" size="lg"><Airplane size={18} weight="fill" /> Request a treatment plan</LinkButton>
      </PageHero>
      <Section tone="white" eyebrow="What we arrange" title="Support from first message to discharge"><Grid cols={4}>{intlServices.map((s) => <Card key={s.t} title={s.t}>{s.d}</Card>)}</Grid></Section>
      <Section eyebrow="International" title="Everything for international patients"><ChildCards nodes={sec.children!} /></Section>
      <Section tone="white"><div className="mx-auto max-w-2xl"><EnquiryForm title="Send an international enquiry" context="Share your details and we will reply with a plan." withMessage /></div></Section>
    </Page>
  )
}

/* -------------------------------- health hub -------------------------- */
const catSlug = (c: string) => c.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '')
export function HealthHub({ cat }: { cat?: string }) {
  const activeCat = cat ? blogCategories.find((c) => catSlug(c) === cat) : undefined
  const [sel, setSel] = useState(activeCat ?? 'All')
  const shown = sel === 'All' ? posts : posts.filter((p) => p.cat === sel)
  return (
    <Page title={activeCat ? `Health Hub — ${activeCat}` : 'Health Hub'}>
      <PageHero eyebrow="Health Hub" title={activeCat ?? 'Health articles by Sunrise doctors'} intro="Plain-language, doctor-reviewed guides to symptoms, conditions and treatment. English now; Malayalam versions to follow." crumbs={activeCat ? [{ label: 'Health Hub', to: '/health-hub' }, { label: activeCat }] : [{ label: 'Health Hub' }]}>
        <LinkButton href="#/health-hub/faqs" variant="ghost" size="lg">Read the FAQs</LinkButton>
      </PageHero>
      <Section>
        <div className="mb-8"><Chips label="Topic" options={['All', ...blogCategories]} value={sel} onChange={setSel} /></div>
        <Grid>{shown.map((p) => <CardLink key={p.slug} to={`/health-hub/${p.slug}`} title={p.title} meta={`${p.cat} · ${p.mins} min read`}>{p.intro}</CardLink>)}</Grid>
      </Section>
    </Page>
  )
}

export function BlogPost({ slug }: { slug: string }) {
  const p = getPost(slug)
  if (!p) return <NotFound />
  const tr = p.treatment ? getTreatment(p.treatment) : undefined
  const id = (h: string) => h.toLowerCase().replace(/[^a-z0-9]+/g, '-')
  const ld = {
    '@context': 'https://schema.org', '@graph': [
      { '@type': 'Article', headline: p.title, datePublished: p.date, publisher: { '@type': 'Organization', name: 'Sunrise Group of Hospitals' } },
      { '@type': 'FAQPage', mainEntity: p.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
    ],
  }
  const cta = (
    <div className="my-8 flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-ink p-6 text-white">
      <p className="max-w-[34ch] text-lg font-semibold">Worried about this? Talk to a Sunrise doctor.</p>
      <div className="flex flex-wrap gap-2"><LinkButton href="#/book">Book appointment</LinkButton><LinkButton href="tel:+914842660000" variant="ghost">Call us</LinkButton></div>
    </div>
  )
  return (
    <Page title={p.title}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <PageHero eyebrow={p.cat} title={p.title} intro={`Doctor-reviewed · ${p.mins} min read · ${new Date(p.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}`} crumbs={[{ label: 'Health Hub', to: '/health-hub' }, { label: p.cat, to: `/health-hub/category/${catSlug(p.cat)}` }, { label: p.title }]} />
      <Section tone="white">
        <div className="mx-auto grid max-w-[1100px] gap-10 lg:grid-cols-[240px_1fr]">
          <nav aria-label="Table of contents" className="lg:sticky lg:top-28 lg:self-start">
            <p className="mb-3 text-sm font-extrabold uppercase tracking-[.14em] text-peacock-600">In this article</p>
            <ol className="space-y-2">{[...p.sections.map((s) => ({ h: s.h, to: id(s.h) })), { h: 'FAQs', to: 'faqs' }].map((s) => <li key={s.to}><a href={`#/health-hub/${p.slug}`} onClick={(e) => { e.preventDefault(); document.getElementById(s.to)?.scrollIntoView({ behavior: 'smooth' }) }} className="font-bold text-ink hover:text-peacock-600">{s.h}</a></li>)}</ol>
          </nav>
          <article className="max-w-[68ch]">
            <p className="text-xl leading-relaxed text-ink">{p.intro}</p>
            {p.sections.map((s, i) => (
              <Reveal key={s.h}>
                <h2 id={id(s.h)} className="mt-10 scroll-mt-28 text-3xl font-semibold tracking-tight text-ink">{s.h}</h2>
                <p className="mt-3 text-lg leading-relaxed text-muted">{s.p}</p>
                {i === 0 && cta}
              </Reveal>
            ))}
            <h2 id="faqs" className="mt-12 scroll-mt-28 text-3xl font-semibold tracking-tight text-ink">FAQs</h2>
            <div className="mt-4"><Accordion items={p.faqs} /></div>
            {tr && <p className="mt-8"><Link to={`/treatments/${tr.slug}`} className="inline-flex items-center gap-1.5 font-bold text-peacock-600">Read about {tr.name.toLowerCase()} <ArrowRight size={16} weight="bold" /></Link></p>}
            <p className="mt-6 text-sm text-muted">General information, not a substitute for medical advice.</p>
          </article>
        </div>
      </Section>
      <Section><div className="mx-auto max-w-2xl"><EnquiryForm title="Ask our team" treatment={p.treatment} withMessage /></div></Section>
    </Page>
  )
}

/* ------------------------------- contact ------------------------------- */
export function LocationsPage() {
  return (
    <Page title="Locations map">
      <PageHero eyebrow="Contact" title="Locations & directions" intro="Find the Sunrise hospital nearest to you." crumbs={crumbsFor('/contact/locations')} />
      <Section>
        <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-4">
            {hospitals.map((h) => (
              <Link key={h.id} to={hosp(h.id)} className="block rounded-3xl bg-white p-6 ring-1 ring-line hover:ring-peacock-600">
                <h2 className="text-xl font-semibold tracking-tight text-ink">Sunrise {h.town}</h2>
                <p className="mt-2 flex gap-2 text-muted"><MapPin size={18} weight="fill" className="mt-0.5 shrink-0 text-peacock-600" />{h.address ?? `${h.district} — address to be added`}</p>
                <p className="mt-1 flex gap-2 text-muted"><Phone size={18} weight="fill" className="mt-0.5 shrink-0 text-peacock-600" />{branchPhone(h)}</p>
              </Link>
            ))}
          </div>
          <MapEmbed query="Sunrise Hospital Kerala" title="Map of Sunrise hospitals" />
        </div>
      </Section>
    </Page>
  )
}

/* ------------------------------- sitemap ------------------------------- */
export function SitemapPage() {
  const list = (nodes: NavNode[]) => <ul className="mt-3 space-y-1.5">{nodes.map((c) => <li key={c.path}><Link to={c.path} className="text-muted hover:text-peacock-600">{c.title}</Link></li>)}</ul>
  return (
    <Page title="Sitemap">
      <PageHero eyebrow="Sitemap" title="All pages" intro="Every section of the Sunrise website." crumbs={[{ label: 'Sitemap' }]} />
      <Section>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {siteTree.map((s) => (
            <div key={s.path}>
              <Link to={s.path} className="font-display text-xl font-semibold text-ink hover:text-peacock-600">{s.title}</Link>
              {s.path === '/hospitals' ? list(hospitals.map((h) => ({ path: hosp(h.id), title: `Sunrise ${h.town}` }))) : s.children && list(s.children)}
            </div>
          ))}
          <div><p className="font-display text-xl font-semibold text-ink">For companies</p>{list(footerCompanies)}</div>
          <div><p className="font-display text-xl font-semibold text-ink">Utility</p>{list(footerUtility)}</div>
        </div>
      </Section>
    </Page>
  )
}

/* ------------------------ /specialities/centres-of-excellence ------------------------ */
const centreMeta: Record<string, { img: string; links: [string, string, string][] }> = {
  'IVF centre': { img: 'centres/ivf', links: [['IVF & Fertility Treatment', '/treatments/ivf-treatment', 'ivf-treatment'], ['Gynaecology, Obstetrics & Infertility', '/specialities/gynaecology', 'gynaecology']] },
  'Kidney transplant': { img: 'centres/kidney', links: [['Nephrology', '/specialities/nephrology', 'nephrology'], ['Urology', '/specialities/urology', 'urology'], ['Dialysis', '/treatments/dialysis', 'dialysis']] },
  'Minimal access surgery': { img: 'centres/minimal-access', links: [['Laparoscopic & General Surgery', '/specialities/general-surgery', 'general-surgery'], ['Hernia Surgery', '/treatments/hernia-surgery', 'hernia-surgery'], ['Gallbladder Removal', '/treatments/gallbladder-removal', 'gallbladder-removal']] },
}
export function CentresPage() {
  const path = '/specialities/centres-of-excellence'
  const def = pages[path]
  const items = (def.blocks![0] as Extract<Block, { type: 'cards' }>).items
  return (
    <Page title={def.title}>
      <PageHero eyebrow="Specialities" title={def.title} intro={def.intro} image="surgery" crumbs={[{ label: 'Specialities', to: '/specialities' }, { label: def.title }]} />
      <section className="bg-white px-5 py-16 md:py-24">
        <div className="mx-auto max-w-[1320px] space-y-16 md:space-y-28">
          {items.map((c, i) => {
            const m = centreMeta[c.t]
            return (
              <Reveal key={c.t}>
                <article className="grid items-center gap-8 md:grid-cols-2 md:gap-14">
                  <div className={cn('group relative overflow-hidden rounded-[32px] ring-1 ring-line', i % 2 && 'md:order-2')}>
                    {m && <img src={img(m.img)} alt={`${c.t} (illustrative photo)`} loading={i === 0 ? 'eager' : 'lazy'} className="aspect-[4/3] w-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-105" />}
                    <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
                    <span className="absolute left-5 top-5 grid h-12 w-12 place-items-center rounded-full bg-sun font-display text-lg font-semibold text-ink">{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <div>
                    <p className="mb-3 text-[13px] font-extrabold uppercase tracking-[.14em] text-peacock-600">Centre of excellence</p>
                    <h2 className="text-[clamp(2rem,4.2vw,3.4rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-ink">{c.t}</h2>
                    <p className="mt-4 max-w-[48ch] text-lg leading-relaxed text-muted">{c.d}</p>
                    {m && (
                      <ul className="mt-6 flex flex-wrap gap-2">
                        {m.links.map(([label, to, slug]) => (
                          <li key={to}>
                            <Link to={to} className="group/chip inline-flex items-center gap-2 rounded-full bg-mist px-4 py-2.5 text-sm font-bold text-ink ring-1 ring-line transition hover:bg-ink hover:text-white">
                              <span className="text-peacock-600 group-hover/chip:text-sun">{to.startsWith('/treatments') ? <TreatmentIcon slug={slug} size={18} /> : <DeptIcon slug={slug} size={18} />}</span>{label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                    <LinkButton href="#/book" className="mt-8">Book an appointment</LinkButton>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </section>
      <p className="bg-white px-5 pb-10 text-center text-sm text-muted">Illustrative stock photos; replace with photography of the Sunrise centres.</p>
      <CtaBand />
    </Page>
  )
}
