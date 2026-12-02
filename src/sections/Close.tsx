import { motion, useScroll, useTransform, useReducedMotion, AnimatePresence } from 'motion/react'
import { ArrowRight, CalendarPlus, CheckCircle, Phone, Siren, WhatsappLogo, FacebookLogo, InstagramLogo, YoutubeLogo, LinkedinLogo } from '@phosphor-icons/react'
import { useRef, useState, type FormEvent } from 'react'
import { faqs, hospitals } from '../data'
import { Accordion } from '../components/ui/accordion'
import { Eyebrow, Reveal } from '../components/ui/reveal'
import { Logo, Mark } from '../components/ui/logo'
import { Magnetic } from '../components/ui/magnetic'
import { Button, LinkButton } from '../components/ui/button'
import { cn } from '../lib/cn'

export function Contact() {
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [sent, setSent] = useState(false)
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const d = new FormData(e.currentTarget)
    const er: Record<string, string> = {}
    if (!String(d.get('name') || '').trim()) er.name = 'Enter your name.'
    if (!/^[6-9]\d{9}$/.test(String(d.get('phone') || '').replace(/\D/g, '').slice(-10))) er.phone = 'Enter a 10-digit mobile number.'
    if (!d.get('consent')) er.consent = 'Tick the box so we can call you back.'
    setErrors(er)
    if (!Object.keys(er).length) setSent(true)
  }
  const field = 'h-14 w-full rounded-2xl bg-mist px-4 text-[16px] font-semibold text-ink outline-none ring-1 ring-transparent transition focus:bg-white focus:ring-peacock-600'
  return (
    <section id="book" className="scroll-mt-24 px-5 py-24 md:py-32">
      <div className="mx-auto grid max-w-[1320px] gap-14 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <Reveal>
            <Eyebrow>Questions</Eyebrow>
            <h2 className="mb-10 text-[clamp(2.2rem,5vw,4.2rem)] font-semibold leading-[1] tracking-[-0.035em] text-ink">Before you visit.</h2>
          </Reveal>
          <Accordion items={faqs} />
        </div>
        <Reveal delay={0.1}>
          <div className="relative overflow-hidden rounded-[32px] bg-white p-8 ring-1 ring-line md:p-10 lg:sticky lg:top-28">
            <Mark className="pointer-events-none absolute right-0 top-1/2 h-[120%] -translate-y-1/2 opacity-30" />
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div key="ok" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="relative py-10 text-center">
                  <CheckCircle size={64} weight="fill" className="mx-auto text-peacock-600" />
                  <h3 className="mt-4 text-3xl font-semibold tracking-tight text-ink">Request received</h3>
                  <p className="mx-auto mt-2 max-w-[34ch] text-muted">Our team will call you within working hours. For emergencies, call the hospital directly.</p>
                  <Button variant="outline" className="mt-6" onClick={() => setSent(false)}>Send another request</Button>
                </motion.div>
              ) : (
                <motion.form key="form" noValidate onSubmit={onSubmit} exit={{ opacity: 0 }} className="relative">
                  <h3 className="text-3xl font-semibold tracking-tight text-ink">Request a call back</h3>
                  <p className="mt-2 text-muted">Tell us where and what for. We’ll call to fix a time.</p>
                  <div className="mt-8 grid gap-4">
                    <Field label="Full name" error={errors.name}><input name="name" autoComplete="name" className={field} aria-invalid={!!errors.name} /></Field>
                    <Field label="Mobile number" error={errors.phone}><input name="phone" type="tel" inputMode="tel" autoComplete="tel" className={field} placeholder="98xxxxxxxx" aria-invalid={!!errors.phone} /></Field>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field label="Hospital"><select name="hospital" className={field}>{hospitals.map((h) => <option key={h.id}>{h.town}</option>)}</select></Field>
                      <Field label="Department"><select name="dept" className={field}>{['Not sure', 'Gynaecology', 'Surgery', 'Orthopaedics', 'Cardiology', 'Paediatrics', 'Nephrology', 'Health check'].map((d) => <option key={d}>{d}</option>)}</select></Field>
                    </div>
                    <label className="mt-1 flex gap-3 text-sm leading-relaxed text-muted">
                      <input type="checkbox" name="consent" className="mt-1 h-5 w-5 shrink-0 accent-[#006B80]" aria-invalid={!!errors.consent} />
                      <span>I agree that Sunrise may use my name and number to call me about this request, as described in the <a href="#/privacy" className="font-bold text-peacock-600 underline">privacy notice</a>.</span>
                    </label>
                    {errors.consent && <p role="alert" className="-mt-2 text-sm font-bold text-alert">{errors.consent}</p>}
                    <Magnetic strength={0.15}>
                      <Button type="submit" size="lg" className="mt-2 w-full sm:w-auto">Request a call back <ArrowRight size={18} weight="bold" /></Button>
                    </Magnetic>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-bold text-ink">{label}</span>
      {children}
      {error && <span role="alert" className="mt-1.5 block text-sm font-bold text-alert">{error}</span>}
    </label>
  )
}

/** Footer bookends the hero: the sun sets as you reach the end of the page. */
export function Footer() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const sunY = useTransform(scrollYProgress, [0, 1], ['10%', '58%'])
  const cols: { h: string; l: [string, string][] }[] = [
    { h: 'Hospitals', l: hospitals.map((h) => [h.town, `/hospitals/${h.id}`] as [string, string]) },
    { h: 'Patient services', l: [['Find a doctor', '/doctors'], ['Book appointment', '/book'], ['Health check packages', '/services/health-checks'], ['Lab reports online', '/services/lab-reports'], ['Insurance & TPA', '/services/insurance'], ['International patients', '/international'], ['Symptoms', '/symptoms']] },
    { h: 'Sunrise', l: [['About us', '/about'], ['Quality & safety', '/quality'], ['Academics', '/academy'], ['Newsroom', '/news'], ['Health Hub', '/health-hub'], ['Careers', '/careers'], ['Contact', '/contact']] },
    { h: 'For companies', l: [['Corporate wellness', '/companies'], ['Employee health checkups', '/companies/health-checkups'], ['Insurance partnerships', '/companies/insurance']] },
  ]
  return (
    <footer ref={ref} className="on-dark relative overflow-hidden bg-ink pt-24 text-white">
      <div aria-hidden className="grain absolute inset-0" />
      <div className="relative mx-auto max-w-[1320px] px-5">
        <div className="grid gap-10 border-b border-white/10 pb-16 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <h2 className="text-[clamp(2.6rem,6.5vw,6rem)] font-semibold leading-[.95] tracking-[-0.045em]">Need care now? <span className="text-sun">We’re open.</span></h2>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Magnetic><LinkButton href="tel:+914842660000" variant="alert" size="lg"><Siren size={20} weight="fill" /> Emergency 24×7</LinkButton></Magnetic>
            <Magnetic><LinkButton href="#/book" size="lg"><CalendarPlus size={20} weight="bold" /> Book appointment</LinkButton></Magnetic>
          </div>
        </div>
        <div className="grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1fr]">
          <div>
            <Logo variant="white" className="h-12" />
            <p className="mt-5 max-w-[34ch] text-white/70">Sunrise Group of Hospitals — six multi-speciality hospitals across Kerala.</p>
            <p className="mt-4 text-white/70">Seaport–Airport Road, Kakkanad, Kochi 682 030</p>
            <a href="tel:+914842660000" className="mt-2 inline-flex items-center gap-2 font-bold hover:text-sun"><Phone size={18} weight="fill" /> +91 484 266 0000</a>
            <div className="mt-6 flex gap-2">
              {[FacebookLogo, InstagramLogo, YoutubeLogo, LinkedinLogo, WhatsappLogo].map((I, i) => (
                <a key={i} href="#top" aria-label={['Facebook', 'Instagram', 'YouTube', 'LinkedIn', 'WhatsApp'][i]} className="grid h-11 w-11 place-items-center rounded-full bg-white/10 transition-colors hover:bg-sun hover:text-ink"><I size={20} weight="fill" /></a>
              ))}
            </div>
          </div>
          {cols.map((c) => (
            <nav key={c.h} aria-label={c.h}>
              <h3 className="font-sans text-sm font-extrabold uppercase tracking-[.14em] text-sun">{c.h}</h3>
              <ul className="mt-5 space-y-3">
                {c.l.map(([x, to]) => <li key={x}><a href={`#${to}`} className="text-white/80 transition-colors hover:text-white">{x}</a></li>)}
              </ul>
            </nav>
          ))}
        </div>
      </div>
      {/* setting sun */}
      <div aria-hidden className="relative h-[34vw] max-h-[420px] overflow-hidden">
        <motion.div style={{ top: reduce ? '40%' : sunY }} className="absolute left-1/2 aspect-square w-[60vw] max-w-[760px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_50%_40%,#FFE066_0%,#FFCC00_40%,#F7A600_80%)] shadow-[0_0_160px_60px_rgba(247,166,0,.35)]" />
        <svg viewBox="0 0 1440 200" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[55%] w-full">
          <path d="M0 60 C 240 20 420 90 720 56 S 1200 10 1440 50 V200 H0Z" fill="#062A33" />
        </svg>
      </div>
      <div className="relative border-t border-white/10 bg-ink">
        <div className="mx-auto flex max-w-[1320px] flex-wrap justify-between gap-4 px-5 py-6 pb-28 text-sm text-white/60 md:pb-6">
          <p>© 2026 Sunrise Group of Hospitals. Design prototype — doctors, prices and some contact details are placeholders.</p>
          <p className="flex flex-wrap gap-x-5 gap-y-2"><a href="#/privacy" className="hover:text-white">Privacy</a><a href="#/terms" className="hover:text-white">Terms</a><a href="#/downloads" className="hover:text-white">Downloads</a><a href="#/accessibility" className="hover:text-white">Accessibility</a><a href="#/sitemap" className="hover:text-white">Sitemap</a></p>
        </div>
      </div>
    </footer>
  )
}

export function MobileBar() {
  const items = [
    { l: 'Emergency', h: 'tel:+914842660000', i: <Siren size={22} weight="fill" />, c: 'text-alert' },
    { l: 'Call', h: 'tel:+914842660000', i: <Phone size={22} weight="fill" /> },
    { l: 'WhatsApp', h: 'https://wa.me/914842660000', i: <WhatsappLogo size={22} weight="fill" /> },
  ]
  return (
    <nav aria-label="Quick actions" className="fixed inset-x-3 bottom-3 z-40 flex items-center gap-1 rounded-full bg-white/95 p-1.5 shadow-[0_20px_50px_-15px_rgba(6,42,51,.45)] ring-1 ring-line backdrop-blur md:hidden">
      {items.map((x) => (
        <a key={x.l} href={x.h} className={cn('flex h-12 flex-1 flex-col items-center justify-center text-[11px] font-bold text-ink', x.c)}>
          {x.i}{x.l}
        </a>
      ))}
      <a href="#/book" className="flex h-12 flex-[1.4] items-center justify-center gap-1.5 rounded-full bg-sun text-sm font-extrabold text-ink"><CalendarPlus size={20} weight="bold" /> Book</a>
    </nav>
  )
}
