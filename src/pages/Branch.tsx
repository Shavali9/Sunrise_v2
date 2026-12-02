import { CalendarPlus, Clock, MapPin, Phone, SealCheck } from '@phosphor-icons/react'
import { allDoctors, branchDepts, branchInfo, branchPhone, branchTel, branchTreatments, branchWa, facilityList, getBranch, hosp, img } from '../content'
import { pages } from '../sitemap'
import { Link } from '../router'
import { LinkButton } from '../components/ui/button'
import { DeptIcon, TreatmentIcon } from '../components/med-icons'
import { BranchNav, Card, CardLink, Crumbs, CtaBand, CtaButtons, DoctorCard, EnquiryForm, Grid, MapEmbed, Page, PageHero, PhotoCard, Section } from '../components/page'
import { Blocks, EmergencyNumbers, Gallery } from './Content'
import { NotFound, VideoTiles } from './Shared'

/** /hospitals/:id — the hospital hub home. */
export function BranchHome({ id }: { id: string }) {
  const b = getBranch(id)
  if (!b) return <NotFound />
  const base = hosp(b.id)
  const docs = allDoctors.filter((d) => d.hospital === b.town).slice(0, 4)
  const trs = branchTreatments(b.id).slice(0, 6)
  const info = branchInfo[b.id]
  return (
    <Page title={`Sunrise ${b.town}`}>
      <section className="on-dark relative overflow-hidden px-5 pb-16 pt-32 text-white md:pb-24 md:pt-40" style={{ background: `linear-gradient(135deg, ${b.hue[1]} 0%, #062A33 70%)` }}>
        <img src={img('kerala')} alt="" aria-hidden loading="eager" className="absolute inset-0 h-full w-full object-cover opacity-40 mix-blend-luminosity" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/60 to-transparent" />
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(70%_120%_at_90%_0%,rgba(255,204,0,.3),transparent_60%)]" />
        <div className="relative mx-auto max-w-[1320px]">
          <Crumbs items={[{ label: 'Our hospitals', to: '/hospitals' }, { label: b.town }]} />
          <p className="mb-4 inline-flex items-center gap-2 text-[13px] font-extrabold uppercase tracking-[.14em] text-sun">{b.nabh && <SealCheck size={18} weight="fill" />} {b.note}</p>
          <h1 className="max-w-[16ch] text-[clamp(2.6rem,7vw,6rem)] font-semibold leading-[.95] tracking-[-0.045em]">Sunrise {b.town}</h1>
          <p className="mt-5 max-w-[56ch] text-lg leading-relaxed text-white/80">{info.about}</p>
          <ul className="mt-6 space-y-2 text-white/85">
            <li className="flex items-center gap-2"><MapPin size={18} weight="fill" className="text-sun" /> {b.address ?? b.district}</li>
            <li className="flex items-center gap-2"><Clock size={18} weight="fill" className="text-sun" /> {info.hours}</li>
          </ul>
          <div className="mt-8 flex flex-wrap gap-3"><CtaButtons dark tel={branchTel(b)} wa={branchWa(b)} phone={branchPhone(b)} book={`/book?hospital=${b.id}`} /></div>
        </div>
      </section>
      <BranchNav id={b.id} active="" />

      <Section eyebrow="Hospital overview" title="Care for your family, close to home" tone="white">
        <div className="grid gap-6 md:grid-cols-3">
          <Card title="24×7 emergency">Emergency department open round the clock with ambulance support.</Card>
          <Card title="Specialist departments">{branchDepts(b.id).length} departments with consultant-led care.</Card>
          <Card title="Cashless insurance">Insurance desk to help with pre-authorisation and TPA formalities.</Card>
        </div>
        <p className="mt-6"><Link to="/about" className="font-bold text-peacock-600 underline-offset-4 hover:underline">About Sunrise Group</Link> · <Link to={`${base}/about`} className="font-bold text-peacock-600 underline-offset-4 hover:underline">About this hospital</Link></p>
      </Section>

      <Section eyebrow="Doctors" title={`Doctors at ${b.town}`}>
        {docs.length ? <Grid cols={4}>{docs.map((d) => <DoctorCard key={d.slug} d={d} />)}</Grid> : <p className="rounded-3xl bg-white p-8 text-muted ring-1 ring-line">The doctor list for Sunrise {b.town} will be added soon.</p>}
        <LinkButton href={`#${base}/doctors`} variant="outline" className="mt-8">All doctors</LinkButton>
      </Section>

      <Section tone="white" eyebrow="Departments" title="Departments available">
        <Grid>{branchDepts(b.id).slice(0, 6).map((d) => <CardLink key={d.slug} to={`${base}/departments/${d.slug}`} icon={<DeptIcon slug={d.slug} />} title={d.name}>{d.blurb}</CardLink>)}</Grid>
        <LinkButton href={`#${base}/departments`} variant="outline" className="mt-8">All departments</LinkButton>
      </Section>

      <Section eyebrow="Top treatments" title="Most-searched treatments">
        <Grid>{trs.map((t) => <CardLink key={t.slug} to={`/treatments/${t.slug}`} icon={<TreatmentIcon slug={t.slug} dept={t.dept} />} title={t.name}>{t.summary.split('. ')[0] + '.'}</CardLink>)}</Grid>
        <LinkButton href={`#${base}/treatments`} variant="outline" className="mt-8">All treatments</LinkButton>
      </Section>

      <Section tone="white" eyebrow="Visit us" title="Contact and directions">
        <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
          <div className="rounded-3xl bg-white p-6 ring-1 ring-line">
            <p className="flex gap-3"><MapPin size={20} weight="fill" className="mt-0.5 shrink-0 text-peacock-600" />{b.address ?? `${b.district} — address to be added`}</p>
            <p className="mt-3 flex gap-3"><Phone size={20} weight="fill" className="mt-0.5 shrink-0 text-peacock-600" /><a className="font-bold" href={`tel:${branchTel(b)}`}>{branchPhone(b)}</a></p>
            <p className="mt-3 flex gap-3"><Clock size={20} weight="fill" className="mt-0.5 shrink-0 text-peacock-600" />{info.hours}</p>
            <LinkButton href={`#/book?hospital=${b.id}`} className="mt-5"><CalendarPlus size={18} weight="bold" /> Book appointment</LinkButton>
          </div>
          <MapEmbed query={info.mapQuery} title={`Map of Sunrise ${b.town}`} />
        </div>
      </Section>
      <CtaBand tel={branchTel(b)} wa={branchWa(b)} phone={branchPhone(b)} book={`/book?hospital=${b.id}`} />
    </Page>
  )
}

/** Shell for the hub's secondary pages: hero + hub sub-nav + content. */
function HubPage({ id, active, title, intro, children }: { id: string; active: string; title: string; intro: string; children: React.ReactNode }) {
  const b = getBranch(id)
  if (!b) return <NotFound />
  return (
    <Page title={`${title} — Sunrise ${b.town}`}>
      <PageHero eyebrow={`Sunrise ${b.town}`} title={title} intro={intro} crumbs={[{ label: 'Our hospitals', to: '/hospitals' }, { label: `Sunrise ${b.town}`, to: hosp(b.id) }, { label: title }]} />
      <BranchNav id={b.id} active={active} />
      {children}
      <CtaBand tel={branchTel(b)} wa={branchWa(b)} phone={branchPhone(b)} book={`/book?hospital=${b.id}`} />
    </Page>
  )
}

export function BranchAbout({ id }: { id: string }) {
  const b = getBranch(id)
  if (!b) return <NotFound />
  const info = branchInfo[b.id]
  return (
    <HubPage id={id} active="/about" title={`About Sunrise ${b.town}`} intro={info.about}>
      <Section tone="white" eyebrow="Local team" title="The team here"><Card title="Hospital leadership">Local team profiles to be supplied. For the group’s leadership, see <Link to="/about/leadership" className="font-bold text-peacock-600 underline">Leadership team</Link>.</Card></Section>
      <Section eyebrow="Facilities" title="What the hospital offers">
        <Grid>{facilityList.filter((f) => info.facilities.includes(f.slug)).map((f) => <PhotoCard key={f.slug} title={f.name} image={f.img}>{f.blurb}</PhotoCard>)}</Grid>
        <p className="mt-6 text-sm text-muted">Illustrative stock photos. Availability to be confirmed by each hospital.</p>
      </Section>
    </HubPage>
  )
}

export function BranchServices({ id }: { id: string }) {
  const b = getBranch(id)
  if (!b) return <NotFound />
  const items = [['/services/video-consultation', 'Video consultation'], ['/services/second-opinion', 'Second opinion'], ['/services/health-checks', 'Health check packages'], ['/services/insurance', 'Insurance & TPA'], ['/services/pharmacy', 'Pharmacy & home delivery'], ['/services/home-sample-collection', 'Home sample collection'], ['/services/lab-reports', 'Lab reports online'], ['/services/ambulance', 'Ambulance & emergency'], ['/services/home-care', 'Home care services'], ['/services/feedback', 'Feedback / grievance']]
  return (
    <HubPage id={id} active="/services" title={`Patient services at ${b.town}`} intro="The group’s patient services, filtered for this hospital. Details are written once and shared across hospitals.">
      <Section><Grid>{items.map(([to, t]) => <CardLink key={to} to={to} title={t} />)}</Grid></Section>
    </HubPage>
  )
}

export function BranchQuality({ id }: { id: string }) {
  const b = getBranch(id)
  if (!b) return <NotFound />
  return (
    <HubPage id={id} active="/quality" title={`Quality & accreditations — ${b.town}`} intro="Accreditations held by this hospital, with links to the group’s quality and safety pages.">
      <Section>
        <Grid>
          <Card title="Accreditation status">{b.nabh ? 'NABH accredited.' : 'Accreditation details to be confirmed by Sunrise.'}</Card>
          {['patient-safety', 'infection-control', 'standards'].map((s) => <CardLink key={s} to={`/quality/${s}`} title={pages[`/quality/${s}`].title}>{pages[`/quality/${s}`].intro}</CardLink>)}
        </Grid>
      </Section>
    </HubPage>
  )
}

export function BranchNews({ id }: { id: string }) {
  const b = getBranch(id)
  if (!b) return <NotFound />
  return (
    <HubPage id={id} active="/news" title={`News, events & camps — ${b.town}`} intro="Health camps and announcements from this hospital only.">
      <Section><Blocks blocks={pages['/news/events'].blocks!} /></Section>
    </HubPage>
  )
}

export function BranchGallery({ id }: { id: string }) {
  const b = getBranch(id)
  if (!b) return <NotFound />
  return (
    <HubPage id={id} active="/gallery" title={`Photo & video gallery — ${b.town}`} intro="Photos and videos from this hospital.">
      <Section title="Photos"><Gallery /></Section>
      <Section tone="white" title="Videos"><VideoTiles items={['Video 1', 'Video 2']} /></Section>
    </HubPage>
  )
}

export function BranchInternational({ id }: { id: string }) {
  const b = getBranch(id)
  if (!b || !branchInfo[b.id].international) return <NotFound />
  return (
    <HubPage id={id} active="/international" title={`International patients at ${b.town}`} intro="Kochi and Calicut receive international patients. Coordinators, visa letters, travel and interpreter support.">
      <Section><Grid><CardLink to="/international" title="International patients" >Overview and why choose us.</CardLink><CardLink to="/international/treatment-plan" title="Treatment plan request">Upload reports for a plan and estimate.</CardLink><CardLink to="/international/coordinator" title="Coordinator">Speak to the international team.</CardLink></Grid></Section>
      <Section tone="white"><div className="mx-auto max-w-2xl"><EnquiryForm title="International enquiry" hospital={b.id} withMessage /></div></Section>
    </HubPage>
  )
}

export function BranchEmergency({ id }: { id: string }) {
  const b = getBranch(id)
  if (!b) return <NotFound />
  return <HubPage id={id} active="/contact" title="Emergency" intro="Call the hospital directly in an emergency."><Section><EmergencyNumbers /></Section></HubPage>
}
