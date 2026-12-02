import { motion, useScroll, useTransform, useReducedMotion, type MotionValue } from 'motion/react'
import { ArrowUpRight, Baby, Bone, Drop, FirstAid, GenderFemale, Heartbeat, CheckCircle, Clock, MagnifyingGlass, FileText, ChatCircleText } from '@phosphor-icons/react'
import { useRef, type ReactNode } from 'react'
import { Spotlight } from '../components/ui/spotlight'
import { Eyebrow, Reveal } from '../components/ui/reveal'
import { TextReveal } from '../components/ui/text-reveal'
import { cn } from '../lib/cn'
import { img } from '../content'

export function Specialities() {
  return (
    <section id="specialities" className="scroll-mt-24 px-5 py-24 md:py-32">
      <div className="mx-auto max-w-[1320px]">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <Eyebrow>Centres of excellence</Eyebrow>
            <h2 className="max-w-[18ch] text-[clamp(2.2rem,5vw,4.2rem)] font-semibold leading-[1] tracking-[-0.035em] text-ink">Specialist teams for the care you need most.</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <a href="#/specialities" className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 font-bold text-ink ring-1 ring-line transition hover:ring-peacock-600">
              All 37 specialities <ArrowUpRight size={18} weight="bold" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </Reveal>
        </div>

        <div className="grid auto-rows-[minmax(220px,auto)] gap-4 md:grid-cols-6">
          <Tile className="on-dark bg-ink text-white md:col-span-3 md:row-span-2" glow="rgba(255,204,0,.25)" title="Laparoscopic & keyhole surgery" photo="centres/minimal-access" body="Gallbladder, hernia, hysterectomy and more through small incisions — usually less pain and a shorter hospital stay." tags={['Gynaec laparoscopy', 'GI surgery', 'Hernia', 'Bariatric']} big>
            <Keyholes />
          </Tile>
          <Tile className="bg-sun text-ink md:col-span-3" icon={<GenderFemale size={28} weight="bold" />} title="Women’s health & fertility" photo="centres/womens" body="Pregnancy care, gynaecology and infertility treatment, with women doctors available at every hospital." glow="rgba(255,255,255,.5)" />
          <Tile className="bg-white text-ink ring-1 ring-line md:col-span-3 lg:col-span-1 lg:[&_h3]:text-xl" icon={<Bone size={28} weight="bold" />} title="Orthopaedics" photo="centres/ortho" body="Joint replacement, sports injuries and spine care." />
          <Tile className="bg-peacock-600 text-white on-dark md:col-span-3 lg:col-span-2" icon={<Heartbeat size={28} weight="bold" />} title="Heart care" photo="centres/heart" body="Cardiology, cath lab and cardiac rehab at the Kochi hospital." glow="rgba(255,204,0,.3)">
            <Pulse />
          </Tile>
          <Tile className="bg-white text-ink ring-1 ring-line md:col-span-2" icon={<Drop size={28} weight="bold" />} title="Kidney care" photo="centres/kidney-care" body="Nephrology, urology, dialysis and kidney stone treatment." />
          <Tile className="bg-white text-ink ring-1 ring-line md:col-span-2" icon={<Baby size={28} weight="bold" />} title="Mother & child" photo="centres/mother-child" body="Labour rooms, newborn care and paediatrics under one roof." />
          <Tile className="bg-white text-ink ring-1 ring-line md:col-span-2" icon={<FirstAid size={28} weight="bold" />} title="Emergency & trauma" photo="emergency" body="Round-the-clock emergency teams and ambulance at all six hospitals." />
        </div>
      </div>
    </section>
  )
}

function Tile({ className, title, body, icon, tags, children, big, glow, photo }: { className?: string; title: string; body: string; icon?: ReactNode; tags?: string[]; children?: ReactNode; big?: boolean; glow?: string; photo?: string }) {
  return (
    <Reveal className={cn('h-full', className?.match(/md:col-span-\d|md:row-span-\d|lg:col-span-\d/g)?.join(' '))}>
      <Spotlight glow={glow} className={cn('flex h-full flex-col rounded-[28px] p-7 md:p-8', className, photo && 'on-dark !text-white')}>
        {photo && <><img src={img(photo)} alt="" loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover" /><div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/90 via-ink/55 to-ink/20" /></>}
        {children}
        {icon && <span className="mb-auto grid h-14 w-14 place-items-center rounded-2xl bg-current/10"><span className="contents">{icon}</span></span>}
        <div className={cn('mt-8', big && 'mt-auto')}>
          <h3 className={cn('font-semibold leading-[1.05] tracking-[-0.03em]', big ? 'text-[clamp(2rem,3.4vw,3rem)]' : 'text-2xl')}>{title}</h3>
          <p className={cn('mt-3 max-w-[46ch] leading-relaxed opacity-80', big && 'text-lg')}>{body}</p>
          {tags && (
            <ul className="mt-6 flex flex-wrap gap-2">
              {tags.map((t) => <li key={t} className="rounded-full bg-white/10 px-3 py-1.5 text-sm font-semibold ring-1 ring-white/15">{t}</li>)}
            </ul>
          )}
          <a href="#/specialities" className="mt-6 inline-flex items-center gap-1.5 font-bold underline-offset-4 hover:underline">
            Explore <span className="sr-only">{title}</span> <ArrowUpRight size={16} weight="bold" />
          </a>
        </div>
      </Spotlight>
    </Reveal>
  )
}

function Keyholes() {
  return (
    <div aria-hidden className="relative mb-10 h-44">
      {[{ x: '12%', y: '30%' }, { x: '42%', y: '62%' }, { x: '70%', y: '22%' }].map((p, i) => (
        <span key={i} className="absolute" style={{ left: p.x, top: p.y }}>
          {[0, 1, 2].map((r) => (
            <motion.span
              key={r}
              className="absolute left-1/2 top-1/2 block -translate-x-1/2 -translate-y-1/2 rounded-full border border-sun/50"
              initial={{ width: 12, height: 12, opacity: 0.9 }}
              animate={{ width: 120, height: 120, opacity: 0 }}
              transition={{ duration: 3.2, repeat: Infinity, delay: i * 0.6 + r * 1.05, ease: 'easeOut' }}
            />
          ))}
          <span className="absolute left-1/2 top-1/2 block h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sun shadow-[0_0_24px_6px_rgba(255,204,0,.6)]" />
        </span>
      ))}
      <p className="absolute bottom-0 left-0 text-sm font-semibold text-white/60">5–10 mm incisions instead of one long cut</p>
    </div>
  )
}

function Pulse() {
  return (
    <svg aria-hidden viewBox="0 0 300 60" className="mb-4 h-14 w-full">
      <motion.path
        d="M0 30 H90 L104 10 L118 52 L132 4 L146 44 L156 30 H300"
        fill="none" stroke="#FFCC00" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
        initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 0.6, ease: 'easeInOut' }}
      />
    </svg>
  )
}

export function Story() {
  return (
    <section className="on-dark relative overflow-hidden bg-ink px-5 py-28 text-white md:py-40">
      <div aria-hidden className="grain absolute inset-0" />
      <div aria-hidden className="absolute -bottom-[40vw] left-1/2 h-[70vw] w-[70vw] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(247,166,0,.35),transparent_65%)]" />
      <div className="relative mx-auto max-w-[1100px]">
        <Eyebrow dark>Why Sunrise</Eyebrow>
        <TextReveal
          text="Sunrise grew around keyhole surgery — smaller cuts, shorter stays, a quicker way home. That same idea now guides every department across six hospitals: treat well, explain clearly, and get you back to your family sooner."
          highlight={['keyhole', 'home', 'family', 'sooner']}
        />
      </div>
    </section>
  )
}

const steps = [
  { k: 'Find', title: 'Find the right doctor', body: 'Search by symptom, treatment or name. See each doctor’s speciality, languages, hospital and registration number.', ui: <FindUI /> },
  { k: 'Book', title: 'Book a time that suits you', body: 'Pick a slot online, by phone or on WhatsApp. You’ll get a confirmation and a reminder the day before.', ui: <BookUI /> },
  { k: 'Visit', title: 'Arrive and be seen on time', body: 'Show your booking at the front desk. Your token and room number come by SMS so you can wait comfortably.', ui: <VisitUI /> },
  { k: 'Recover', title: 'Recover with us on call', body: 'Get reports, prescriptions and follow-up dates on your phone. Questions after discharge go straight to your care team.', ui: <RecoverUI /> },
]

/** Sticky stacking cards (skiper "stack scroll" pattern). The order is the real patient sequence. */
export function Journey() {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  return (
    <section id="book-journey" className="px-5 py-24 md:py-32">
      <div className="mx-auto max-w-[1320px]">
        <Reveal className="mb-14 max-w-[720px]">
          <Eyebrow>Your visit, step by step</Eyebrow>
          <h2 className="text-[clamp(2.2rem,5vw,4.2rem)] font-semibold leading-[1] tracking-[-0.035em] text-ink">From first search to follow-up, in four steps.</h2>
        </Reveal>
        <div ref={ref} className="relative">
          {steps.map((s, i) => (
            <StackCard key={s.k} i={i} n={steps.length} p={scrollYProgress} reduce={!!reduce} {...s} />
          ))}
        </div>
      </div>
    </section>
  )
}

function StackCard({ i, n, p, reduce, k, title, body, ui }: { i: number; n: number; p: MotionValue<number>; reduce: boolean; k: string; title: string; body: string; ui: ReactNode }) {
  const scale = useTransform(p, [i / n, 1], [1, 1 - (n - i - 1) * 0.04])
  const bg = ['bg-white', 'bg-peacock-100', 'bg-[#FFF4CC]', 'bg-ink text-white on-dark'][i]
  return (
    <div className="sticky top-[calc(5.5rem+var(--i)*14px)] mb-6 last:mb-0 md:top-[calc(6.5rem+var(--i)*22px)]" style={{ '--i': i } as React.CSSProperties}>
      <motion.article style={{ scale: reduce ? 1 : scale, transformOrigin: 'top center' }} className={cn('grid gap-5 overflow-hidden rounded-[28px] p-6 ring-1 ring-line md:min-h-[440px] md:gap-8 md:rounded-[32px] md:p-12 md:grid-cols-[1fr_1.1fr]', bg)}>
        <div className="flex flex-col">
          <p className="flex items-center gap-3 text-sm font-extrabold uppercase tracking-[.14em] opacity-70">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-current/10 font-display text-base tracking-normal">{i + 1}</span> Step {i + 1} of {n} · {k}
          </p>
          <h3 className="mt-auto pt-6 text-[clamp(1.75rem,3.6vw,3.2rem)] md:pt-10 font-semibold leading-[1.02] tracking-[-0.035em]">{title}</h3>
          <p className="mt-4 max-w-[42ch] text-lg leading-relaxed opacity-80">{body}</p>
        </div>
        <div className="relative grid place-items-center">{ui}</div>
      </motion.article>
    </div>
  )
}

function Phone({ children }: { children: ReactNode }) {
  return (
    <div className="w-full max-w-[340px] rounded-[30px] bg-white p-4 text-ink shadow-[0_30px_60px_-30px_rgba(6,42,51,.45)] ring-1 ring-line">
      {children}
    </div>
  )
}
function FindUI() {
  return (
    <Phone>
      <div className="flex items-center gap-2 rounded-full bg-mist px-4 py-3 text-sm font-semibold text-muted"><MagnifyingGlass size={16} weight="bold" /> knee pain</div>
      {['Orthopaedics · Calicut', 'Physiotherapy · Kochi', 'Sports medicine · Kochi'].map((r, i) => (
        <motion.div key={r} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + i * 0.12 }} className="mt-2 flex items-center justify-between rounded-2xl px-3 py-3 ring-1 ring-line">
          <span className="text-sm font-bold">{r}</span><ArrowUpRight size={16} className="text-peacock-600" />
        </motion.div>
      ))}
    </Phone>
  )
}
function BookUI() {
  const slots = ['9:00', '9:30', '10:00', '10:30', '11:00', '11:30']
  return (
    <Phone>
      <p className="text-sm font-bold">Tue, 24 Nov · Kochi</p>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {slots.map((s, i) => (
          <span key={s} className={cn('rounded-xl py-2.5 text-center text-sm font-bold ring-1', i === 2 ? 'bg-ink text-white ring-ink' : i === 4 ? 'text-muted/50 line-through ring-line' : 'ring-line')}>{s}</span>
        ))}
      </div>
      <div className="mt-3 flex items-center gap-2 rounded-2xl bg-sun px-4 py-3 text-sm font-extrabold"><CheckCircle size={18} weight="fill" /> Booked for 10:00 AM</div>
    </Phone>
  )
}
function VisitUI() {
  return (
    <Phone>
      <div className="flex items-center justify-between"><span className="text-sm font-bold text-muted">Your token</span><Clock size={18} className="text-peacock-600" /></div>
      <p className="font-display text-7xl font-semibold tracking-[-0.05em]">A-14</p>
      <p className="text-sm font-semibold text-muted">Room 3, Ground floor · 2 patients ahead</p>
      <div className="mt-4 h-2 overflow-hidden rounded-full bg-mist"><motion.div className="h-full rounded-full bg-peacock-600" initial={{ width: '20%' }} whileInView={{ width: '72%' }} transition={{ duration: 1.6 }} /></div>
    </Phone>
  )
}
function RecoverUI() {
  return (
    <Phone>
      {[{ i: <FileText size={18} weight="fill" />, t: 'Blood report is ready', s: 'Today, 4:12 PM' }, { i: <Clock size={18} weight="fill" />, t: 'Follow-up on 8 Dec', s: 'Dr. Anjali Menon · Kochi' }, { i: <ChatCircleText size={18} weight="fill" />, t: 'Message your care team', s: 'Replies within working hours' }].map((r, k) => (
        <motion.div key={r.t} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + k * 0.12 }} className="mb-2 flex items-center gap-3 rounded-2xl bg-mist px-3 py-3 last:mb-0">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-peacock-600 text-white">{r.i}</span>
          <span><span className="block text-sm font-bold">{r.t}</span><span className="block text-xs font-semibold text-muted">{r.s}</span></span>
        </motion.div>
      ))}
    </Phone>
  )
}
