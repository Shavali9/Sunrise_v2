import { ArrowRight, CalendarPlus, CaretRight, CheckCircle, MapPin, Phone, WhatsappLogo } from '@phosphor-icons/react'
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { Link } from '../router'
import { hospitals } from '../data'
import { branchInfo, departments, GROUP_TEL, GROUP_WA, hosp, img, type BranchDoctor } from '../content'
import { Mark } from './ui/logo'
import PlugConnectedIcon from './ui/plug-connected-icon'
import { Button, LinkButton } from './ui/button'
import { Eyebrow, Reveal } from './ui/reveal'
import { cn } from '../lib/cn'

export function Page({ title, children }: { title: string; children: ReactNode }) {
  useEffect(() => { document.title = `${title} · Sunrise Group of Hospitals` }, [title])
  return <main id="main" tabIndex={-1} className="outline-none">{children}</main>
}

export type Crumb = { label: string; to?: string }
export function Crumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1 text-sm font-bold text-white/70">
        <li><Link to="/" className="hover:text-white">Home</Link></li>
        {items.map((c, i) => (
          <li key={i} className="flex items-center gap-1">
            <CaretRight size={12} weight="bold" aria-hidden />
            {c.to ? <Link to={c.to} className="hover:text-white">{c.label}</Link> : <span aria-current="page" className="text-white">{c.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  )
}

export function PageHero({ eyebrow, title, intro, crumbs, children, image }: { eyebrow?: string; title: string; intro?: string; crumbs: Crumb[]; children?: ReactNode; image?: string }) {
  return (
    <section className="on-dark relative overflow-hidden bg-ink px-5 pb-16 pt-32 text-white md:pb-20 md:pt-40">
      {image && <img src={img(image)} alt="" aria-hidden loading="eager" className="absolute inset-0 h-full w-full object-cover opacity-35" />}
      {image && <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/40" />}
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(80%_120%_at_85%_0%,rgba(247,166,0,.28),transparent_60%)]" />
      <Mark className="pointer-events-none absolute right-0 top-1/2 h-[135%] -translate-y-1/2 opacity-[.28]" />
      <div className="relative mx-auto max-w-[1320px]">
        <Crumbs items={crumbs} />
        {eyebrow && <Eyebrow dark>{eyebrow}</Eyebrow>}
        <h1 className="max-w-[22ch] text-[clamp(2.2rem,5.5vw,4.6rem)] font-semibold leading-[1] tracking-[-0.035em]">{title}</h1>
        {intro && <p className="mt-5 max-w-[62ch] text-lg leading-relaxed text-white/80">{intro}</p>}
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
    </section>
  )
}

export function Section({ eyebrow, title, intro, tone = 'mist', children, id }: { eyebrow?: string; title?: string; intro?: string; tone?: 'mist' | 'white'; children: ReactNode; id?: string }) {
  return (
    <section id={id} className={cn('px-5 py-16 md:py-24', tone === 'white' && 'bg-white')}>
      <div className="mx-auto max-w-[1320px]">
        {(title || eyebrow) && (
          <Reveal>
            {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
            {title && <h2 className="max-w-[24ch] text-[clamp(1.8rem,4vw,3.2rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-ink">{title}</h2>}
            {intro && <p className="mt-4 max-w-[62ch] text-lg leading-relaxed text-muted">{intro}</p>}
          </Reveal>
        )}
        <div className={cn((title || eyebrow) && 'mt-10')}>{children}</div>
      </div>
    </section>
  )
}

export function CardLink({ to, title, children, meta, icon }: { to: string; title: string; children?: ReactNode; meta?: string; icon?: ReactNode }) {
  return (
    <Link to={to} className="group flex h-full flex-col justify-between rounded-3xl bg-white p-6 ring-1 ring-line transition hover:-translate-y-0.5 hover:ring-peacock-600">
      <div>
        {icon && <span className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-peacock-100 text-peacock-600 transition-colors duration-300 group-hover:bg-sun group-hover:text-ink">{icon}</span>}
        {meta && <p className="mb-2 text-xs font-extrabold uppercase tracking-[.14em] text-peacock-600">{meta}</p>}
        <h3 className="text-xl font-semibold tracking-tight text-ink">{title}</h3>
        {children && <p className="mt-2 leading-relaxed text-muted">{children}</p>}
      </div>
      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-peacock-600">View <ArrowRight size={16} weight="bold" className="transition-transform group-hover:translate-x-1" /></span>
    </Link>
  )
}

export function Card({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="h-full rounded-3xl bg-white p-6 ring-1 ring-line">
      <h3 className="text-xl font-semibold tracking-tight text-ink">{title}</h3>
      {children && <p className="mt-2 leading-relaxed text-muted">{children}</p>}
    </div>
  )
}

export const Grid = ({ children, cols = 3 }: { children: ReactNode; cols?: 2 | 3 | 4 }) => (
  <div className={cn('grid gap-4 sm:grid-cols-2', cols === 3 && 'lg:grid-cols-3', cols === 4 && 'lg:grid-cols-4')}>{children}</div>
)

export function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((x) => (
        <li key={x} className="flex gap-3 leading-relaxed text-ink"><CheckCircle size={22} weight="fill" className="mt-0.5 shrink-0 text-peacock-600" aria-hidden />{x}</li>
      ))}
    </ul>
  )
}

/** Call / WhatsApp / Appointment — used wherever a page needs a strong CTA. */
export function CtaButtons({ tel = GROUP_TEL, wa = GROUP_WA, phone, book = '/book', dark }: { tel?: string; wa?: string; phone?: string; book?: string; dark?: boolean }) {
  return (
    <>
      <LinkButton href={`tel:${tel}`} variant={dark ? 'ghost' : 'outline'} size="lg"><Phone size={18} weight="fill" /> {phone ?? 'Call us'}</LinkButton>
      <LinkButton href={wa} target="_blank" rel="noopener" variant={dark ? 'ghost' : 'outline'} size="lg"><WhatsappLogo size={18} weight="fill" /> WhatsApp</LinkButton>
      <LinkButton href={`#${book}`} size="lg"><CalendarPlus size={18} weight="bold" /> Book appointment</LinkButton>
    </>
  )
}

export function CtaBand({ title = 'Ready to talk to a doctor?', text = 'Call, message us on WhatsApp, or book a time that suits you.', ...p }: { title?: string; text?: string; tel?: string; wa?: string; phone?: string; book?: string }) {
  return (
    <section className="on-dark relative overflow-hidden bg-ink px-5 py-16 text-white md:py-20">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(60%_140%_at_100%_100%,rgba(255,204,0,.25),transparent_60%)]" />
      <Mark className="pointer-events-none absolute right-0 top-1/2 h-[150%] -translate-y-1/2 opacity-[.18]" />
      <div className="relative mx-auto flex max-w-[1320px] flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="max-w-[20ch] text-[clamp(1.8rem,4vw,3rem)] font-semibold leading-[1.05] tracking-[-0.03em]">{title}</h2>
          <p className="mt-3 max-w-[50ch] text-white/75">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3"><CtaButtons dark {...p} /></div>
      </div>
    </section>
  )
}

export function Field({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-bold text-ink">{label}</span>
      {children}
      {error && <span role="alert" className="mt-1.5 block text-sm font-bold text-alert">{error}</span>}
    </label>
  )
}
export const fieldCls = 'h-14 w-full rounded-2xl bg-mist px-4 text-[16px] font-semibold text-ink outline-none ring-1 ring-transparent transition focus:bg-white focus:ring-peacock-600'

/** Enquiry form with DPDP consent. Front-end only: wire `onSubmit` to the CRM in production. */
export function EnquiryForm({ title = 'Request a call back', context, hospital, dept, treatment, doctor, withMessage }: { title?: string; context?: string; hospital?: string; dept?: string; treatment?: string; doctor?: string; withMessage?: boolean }) {
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [sent, setSent] = useState(false)
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const d = new FormData(e.currentTarget)
    const er: Record<string, string> = {}
    if (!String(d.get('name') || '').trim()) er.name = 'Enter your name.'
    if (!/^[6-9]\d{9}$/.test(String(d.get('phone') || '').replace(/\D/g, '').slice(-10))) er.phone = 'Enter a 10-digit mobile number.'
    if (!d.get('consent')) er.consent = 'Tick the box so we can contact you.'
    setErrors(er)
    if (!Object.keys(er).length) setSent(true)
  }
  if (sent) {
    return (
      <div className="rounded-[28px] bg-white p-8 text-center ring-1 ring-line" role="status">
        <CheckCircle size={56} weight="fill" className="mx-auto text-peacock-600" />
        <h3 className="mt-3 text-2xl font-semibold tracking-tight text-ink">Request received</h3>
        <p className="mx-auto mt-2 max-w-[34ch] text-muted">Our team will contact you within working hours. For emergencies, call the hospital directly.</p>
        <Button variant="outline" className="mt-5" onClick={() => setSent(false)}>Send another</Button>
      </div>
    )
  }
  return (
    <form noValidate onSubmit={onSubmit} className="rounded-[28px] bg-white p-6 ring-1 ring-line md:p-8">
      <h3 className="text-2xl font-semibold tracking-tight text-ink">{title}</h3>
      {context && <p className="mt-1 text-muted">{context}</p>}
      <div className="mt-6 grid gap-4">
        <Field label="Full name" error={errors.name}><input name="name" autoComplete="name" className={fieldCls} aria-invalid={!!errors.name} /></Field>
        <Field label="Mobile number" error={errors.phone}><input name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="98xxxxxxxx" className={fieldCls} aria-invalid={!!errors.phone} /></Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Hospital">
            <select name="hospital" defaultValue={hospital} className={fieldCls}>{hospitals.map((h) => <option key={h.id} value={h.id}>{h.town}</option>)}</select>
          </Field>
          <Field label="Department">
            <select name="dept" defaultValue={dept ?? ''} className={fieldCls}><option value="">Not sure</option>{departments.map((d) => <option key={d.slug} value={d.slug}>{d.name}</option>)}</select>
          </Field>
        </div>
        {treatment && <input type="hidden" name="treatment" value={treatment} />}
        {doctor && <input type="hidden" name="doctor" value={doctor} />}
        {withMessage && <Field label="Anything we should know? (optional)"><textarea name="message" rows={3} className={cn(fieldCls, 'h-auto py-3')} /></Field>}
        <label className="flex gap-3 text-sm leading-relaxed text-muted">
          <input type="checkbox" name="consent" className="mt-1 h-5 w-5 shrink-0 accent-[#006B80]" aria-invalid={!!errors.consent} />
          <span>I agree that Sunrise may use my name and number to contact me about this request, as described in the <Link to="/privacy" className="font-bold text-peacock-600 underline">privacy notice</Link>.</span>
        </label>
        {errors.consent && <p role="alert" className="-mt-2 text-sm font-bold text-alert">{errors.consent}</p>}
        <Button type="submit" size="lg" className="w-full sm:w-auto">Send request <ArrowRight size={18} weight="bold" /></Button>
      </div>
    </form>
  )
}

export function DoctorCard({ d, hospitalLink }: { d: BranchDoctor; hospitalLink?: boolean }) {
  const dept = departments.find((x) => x.slug === d.dept)
  const initials = d.name.replace('Dr. ', '').split(' ').map((w) => w[0]).join('')
  return (
    <article className="flex h-full flex-col rounded-3xl bg-white p-5 ring-1 ring-line">
      <div className="flex items-center gap-4">
        {d.photo
          ? <img src={img(d.photo)} alt={d.name} loading="lazy" className="h-20 w-20 shrink-0 rounded-2xl bg-mist object-cover object-top ring-1 ring-line" />
          : <div aria-hidden className="grid h-20 w-20 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-peacock-100 to-sun-300 font-display text-xl font-semibold text-ink">{initials}</div>}
        <div className="min-w-0">
          <h3 className="text-lg font-semibold leading-tight tracking-tight text-ink"><Link to={`/doctors/${d.slug}`} className="hover:text-peacock-600">{d.name}</Link></h3>
          <p className="text-sm font-bold text-peacock-600">{dept?.name}</p>
        </div>
      </div>
      <p className="mt-4 text-muted">{d.area}</p>
      {d.quals && <p className="mt-1 line-clamp-2 text-sm text-muted">{d.quals}</p>}
      <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
        <dt className="text-muted">Experience</dt><dd className="font-bold text-ink">{d.exp} years</dd>
        <dt className="text-muted">Languages</dt><dd className="font-bold text-ink">{d.langs}</dd>
        <dt className="text-muted">Reg. no.</dt><dd className="font-bold text-ink">{d.reg}</dd>
        <dt className="text-muted">Hospital</dt>
        <dd className="font-bold text-ink">{hospitalLink ? <Link to={`/hospitals/${d.hospital.toLowerCase()}`} className="underline-offset-2 hover:underline">{d.hospital}</Link> : d.hospital}</dd>
      </dl>
      <div className="mt-5 flex flex-wrap gap-2 pt-1">
        <LinkButton href={`#/doctors/${d.slug}`} variant="outline" size="sm" className="flex-1">Profile</LinkButton>
        <LinkButton href={`#/book?doctor=${d.slug}`} size="sm" className="flex-1"><CalendarPlus size={16} weight="bold" /> Book</LinkButton>
      </div>
    </article>
  )
}

export function MapEmbed({ query, title }: { query: string; title: string }) {
  return (
    <div className="overflow-hidden rounded-3xl ring-1 ring-line">
      <iframe
        title={title}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="h-[360px] w-full border-0 bg-mist"
        src={`https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`}
      />
      <a className="flex items-center gap-2 bg-white px-5 py-3 text-sm font-bold text-peacock-600" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`} target="_blank" rel="noopener"><MapPin size={16} weight="fill" /> Open in Google Maps</a>
    </div>
  )
}

export function Chips({ options, value, onChange, label, icons }: { options: string[]; value: string; onChange: (v: string) => void; label: string; icons?: Record<string, ReactNode> }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((o) => (
        <button key={o} aria-pressed={value === o} onClick={() => onChange(o)} className={cn('group inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm font-bold transition-colors', value === o ? 'bg-ink text-white' : 'bg-white text-ink ring-1 ring-line hover:ring-peacock-600')}>{icons?.[o] && <span className={cn('grid place-items-center', value === o ? 'text-sun' : 'text-peacock-600')}>{icons[o]}</span>}{o}</button>
      ))}
    </div>
  )
}

export const Meta = ({ children }: { children: ReactNode }) => <p className="text-sm font-bold text-muted">{children}</p>

export function PhotoCard({ title, image, children }: { title: string; image: string; children?: ReactNode }) {
  return (
    <figure className="overflow-hidden rounded-3xl bg-white ring-1 ring-line">
      <img src={img(image)} alt={`${title} (illustrative photo)`} loading="lazy" className="aspect-[16/10] w-full object-cover" />
      <figcaption className="p-6">
        <h3 className="text-xl font-semibold tracking-tight text-ink">{title}</h3>
        {children && <p className="mt-2 leading-relaxed text-muted">{children}</p>}
      </figcaption>
    </figure>
  )
}

/** Sub-navigation of a hospital hub (the 11 pages under "Our Hospitals › Hospital hub" in site map v2). */
export function BranchNav({ id, active }: { id: string; active: string }) {
  const base = hosp(id)
  const items = [['', 'Home'], ['/about', 'About'], ['/departments', 'Departments'], ['/treatments', 'Treatments'], ['/doctors', 'Doctors'], ['/services', 'Services'], ['/quality', 'Quality'], ['/news', 'News & camps'], ['/gallery', 'Gallery'], ...(branchInfo[id]?.international ? [['/international', 'International']] : []), ['/contact', 'Contact']]
  return (
    <nav aria-label="Hospital pages" className="sticky top-0 z-30 border-b border-line bg-white/90 backdrop-blur">
      <ul className="mx-auto flex max-w-[1320px] gap-1 overflow-x-auto px-5 py-2">
        {items.map(([p, label]) => (
          <li key={p}><Link to={`${base}${p}`} aria-current={active === p ? 'page' : undefined} className={cn('inline-flex h-10 items-center whitespace-nowrap rounded-full px-4 text-sm font-bold transition-colors', active === p ? 'bg-ink text-white' : 'text-ink hover:bg-mist')}>{label}</Link></li>
        ))}
      </ul>
    </nav>
  )
}

/** "Connect With Us" card from the existing site (email enquiry), with the animated plug icon (itshover) that connects on hover. */
export const ENQUIRY_EMAIL = 'enquiry@sunrisehospital.in'
export function ConnectCard({ className }: { className?: string }) {
  const icon = useRef<{ startAnimation: () => void; stopAnimation: () => void }>(null)
  return (
    <a
      href={`mailto:${ENQUIRY_EMAIL}`}
      onMouseEnter={() => icon.current?.startAnimation()} onMouseLeave={() => icon.current?.stopAnimation()}
      onFocus={() => icon.current?.startAnimation()} onBlur={() => icon.current?.stopAnimation()}
      className={cn('group flex items-center gap-5 rounded-3xl bg-white p-6 ring-1 ring-line transition hover:ring-peacock-600', className)}
    >
      <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-sun text-ink"><PlugConnectedIcon ref={icon} size={30} strokeWidth={2} /></span>
      <span>
        <span className="block text-sm font-extrabold uppercase tracking-[.14em] text-peacock-600">Connect With Us</span>
        <span className="mt-1 block text-xl font-semibold tracking-tight text-ink group-hover:underline">{ENQUIRY_EMAIL}</span>
      </span>
    </a>
  )
}
