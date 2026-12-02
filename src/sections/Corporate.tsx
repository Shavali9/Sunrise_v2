import type { ReactNode } from 'react'
import { ArrowRight, Baby, Brain, Buildings, Certificate, GraduationCap, Heartbeat, Hospital, Microscope, Robot, ShieldPlus, Stethoscope, Users, Wrench } from '@phosphor-icons/react'
import { Eyebrow, Reveal } from '../components/ui/reveal'
import { CountUp } from '../components/ui/count-up'
import { LinkButton } from '../components/ui/button'
import { Mark } from '../components/ui/logo'
import { img } from '../content'
import { cn } from '../lib/cn'

/**
 * Corporate homepage sections 2–14, from "Home Corporate – Kochi Hospital" (client content PDF).
 * Section 1 (hero) lives in Hero.tsx and section 11 (six-hospital network) in Network.tsx.
 * Copy is the client's, verbatim; only the layout is ours.
 */

const h2 = 'text-[clamp(2rem,4.6vw,3.8rem)] font-semibold leading-[1.02] tracking-[-0.035em]'
const lede = 'text-lg leading-relaxed'
const photo = (name: string) => `${import.meta.env.BASE_URL}images/about/${name}.jpg`

export function Block({ id, tone = 'mist', children }: { id?: string; tone?: 'mist' | 'white' | 'ink'; children: ReactNode }) {
  return (
    <section id={id} className={cn('relative scroll-mt-24 overflow-clip px-5 py-20 md:py-28', tone === 'white' && 'bg-white', tone === 'ink' && 'on-dark bg-ink text-white')}>
      <div className="relative mx-auto max-w-[1320px]">{children}</div>
    </section>
  )
}

export function Head({ eyebrow, title, dark, children }: { eyebrow: string; title: string; dark?: boolean; children?: ReactNode }) {
  return (
    <Reveal className="mb-12 max-w-[820px]">
      <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
      <h2 className={cn(h2, dark ? 'text-white' : 'text-ink')}>{title}</h2>
      {children}
    </Reveal>
  )
}

export function Ctas({ items, dark }: { items: [string, string][]; dark?: boolean }) {
  return (
    <div className="mt-8 flex flex-wrap gap-3">
      {items.map(([label, to], i) => (
        <LinkButton key={label} href={`#${to}`} variant={i === 0 ? 'sun' : dark ? 'ghost' : 'outline'}>
          {label} <ArrowRight size={16} weight="bold" />
        </LinkButton>
      ))}
    </div>
  )
}

/** 2 · Sunrise at a glance */
export function Glance() {
  const items: { big: ReactNode; label: string; sub: string }[] = [
    { big: <CountUp to={20} suffix="+" />, label: 'Years', sub: 'Of healthcare experience' },
    { big: <CountUp to={6} />, label: 'Hospitals', sub: 'Across Kerala' },
    { big: <CountUp to={300} suffix="+" />, label: 'Doctors', sub: 'Across medical specialities' },
    { big: '2005', label: 'Established', sub: 'Year of establishment' },
    { big: <Mark className="h-[1em]" />, label: 'Multiple Specialities', sub: 'Integrated medical and surgical expertise' },
  ]
  return (
    <section id="glance" aria-labelledby="glance-h" className="scroll-mt-24 border-y border-line bg-white px-5 py-20 md:py-24">
      <div className="mx-auto max-w-[1320px]">
        <Reveal className="mb-12 max-w-[820px]">
          <Eyebrow>Sunrise at a glance</Eyebrow>
          <h2 id="glance-h" className={cn(h2, 'text-ink')}>Two Decades of Progress. One Vision for Healthcare.</h2>
          <p className={cn(lede, 'mt-5 text-muted')}>What began as a 20-bed hospital in Kochi in 2005 has grown into a multi-speciality healthcare group with a presence across Kerala.</p>
          <p className={cn(lede, 'mt-3 text-muted')}>Our growth reflects a continuous commitment to medical advancement, specialised healthcare and accessible treatment.</p>
        </Reveal>
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[28px] bg-line ring-1 ring-line lg:grid-cols-5">
          {items.map((s, i) => (
            <div key={i} className={cn('bg-mist px-6 py-8', i === 4 && 'col-span-2 lg:col-span-1')}>
              <dd className="font-display text-[clamp(2.6rem,4.4vw,3.8rem)] font-semibold leading-none tracking-[-0.04em] text-ink">{s.big}</dd>
              <dt className="mt-3 font-extrabold text-peacock-600">{s.label}</dt>
              <dd className="mt-1 text-[15px] text-muted">{s.sub}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

/** 3 · Who we are */
export function WhoWeAre() {
  return (
    <Block id="who-we-are">
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr]">
        <Reveal>
          <div className="relative">
            <img src={photo('tl-pioneering')} alt="Sunrise surgeons during a minimally invasive procedure" loading="lazy" className="aspect-[4/5] w-full rounded-[32px] object-cover" />
            <Mark className="pointer-events-none absolute -bottom-6 -right-3 h-32 opacity-90 drop-shadow-lg md:h-40" />
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <Eyebrow>Who we are</Eyebrow>
          <h2 className={cn(h2, 'text-ink')}>From a Vision in Kochi to a Growing Healthcare Network</h2>
          <div className={cn(lede, 'mt-6 space-y-4 text-muted')}>
            <p>Founded in 2005 by Dr. Hafeez Rahman Padiyath and Mrs. Parveen Hafeez, Sunrise Group of Hospitals began with a vision to make advanced healthcare accessible through medical expertise, innovation and compassionate service.</p>
            <p>Starting with a 20-bed hospital and two departments in Kochi, Sunrise has steadily expanded its clinical capabilities, infrastructure and geographical presence.</p>
            <p>Over the years, we have developed expertise in minimally invasive surgery, strengthened our multi-speciality medical services, invested in advanced technologies and established a network of hospitals serving communities across Kerala.</p>
            <p>Today, Sunrise represents a growing healthcare organisation built around two core strengths: <strong className="text-ink">advanced medical and surgical capabilities, and a connected network of specialised hospitals.</strong></p>
            <p>Our journey continues with a commitment to advancing healthcare standards, developing medical talent and bringing specialised treatment closer to the people who need it.</p>
          </div>
          <Ctas items={[['Read Our Story', '/about/history']]} />
        </Reveal>
      </div>
    </Block>
  )
}

/** 4 · Two core pillars */
export function Pillars() {
  const surgical = ['Minimally Invasive Surgery', 'Laparoscopic Surgery', 'Robotic-Assisted Surgery', 'Advanced Gastrointestinal Surgery', 'Gynaecological and Endoscopic Procedures', 'Advanced Hernia and Abdominal Wall Surgery', 'Specialised Orthopaedic and Joint Replacement Procedures']
  return (
    <Block id="pillars" tone="white">
      <Head eyebrow="Our two core pillars" title="Built on Surgical Excellence. Connected Through a Strong Healthcare Network.">
        <p className={cn(lede, 'mt-5 text-muted')}>Our identity is shaped by two equally important commitments.</p>
      </Head>
      <div className="grid gap-6 lg:grid-cols-2">
        <Reveal className="h-full">
          <article className="on-dark relative flex h-full flex-col overflow-hidden rounded-[32px] bg-ink p-8 text-white md:p-10">
            <Mark className="pointer-events-none absolute -right-6 top-1/2 h-[120%] -translate-y-1/2 opacity-[.12]" />
            <p className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-[.14em] text-sun"><Stethoscope size={20} weight="fill" /> Pillar 1</p>
            <h3 className="mt-3 text-3xl font-semibold tracking-[-0.03em]">Advanced Surgical Excellence</h3>
            <div className="mt-5 space-y-3 text-white/80">
              <p>Sunrise has developed a strong foundation in minimally invasive surgery and advanced surgical techniques.</p>
              <p>Our clinical capabilities include laparoscopic, endoscopic and robotic-assisted procedures across selected medical and surgical specialities.</p>
              <p>We continue to invest in surgical infrastructure, technology, specialist expertise and clinical development to support the changing needs of modern healthcare.</p>
            </div>
            <p className="mt-6 font-extrabold">Our focus areas include:</p>
            <ul className="relative mt-3 space-y-2 text-white/90">
              {surgical.map((t) => <li key={t} className="flex gap-3"><span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sun" />{t}</li>)}
            </ul>
            <div className="mt-auto pt-8"><LinkButton href="#/specialities/centres-of-excellence">Explore Our Surgical Expertise <ArrowRight size={16} weight="bold" /></LinkButton></div>
          </article>
        </Reveal>
        <Reveal delay={0.1} className="h-full">
          <article className="relative flex h-full flex-col overflow-hidden rounded-[32px] bg-peacock-100 p-8 md:p-10">
            <Mark className="pointer-events-none absolute -right-6 top-1/2 h-[120%] -translate-y-1/2 opacity-[.18]" />
            <p className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-[.14em] text-peacock-600"><Hospital size={20} weight="fill" /> Pillar 2</p>
            <h3 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-ink">A Growing Multi-Speciality Hospital Network</h3>
            <div className="mt-5 space-y-3 text-ink/80">
              <p>Sunrise has expanded from its beginnings in Kochi into a six-hospital network serving different communities across Kerala.</p>
              <p>Our hospitals bring together specialist doctors, medical departments, diagnostic capabilities and treatment facilities under a shared organisational vision.</p>
              <p>Each hospital contributes to our larger goal of making quality healthcare and specialised medical services more accessible.</p>
            </div>
            <div className="mt-auto pt-8"><LinkButton href="#/hospitals" variant="ink">Explore Our Hospital Network <ArrowRight size={16} weight="bold" /></LinkButton></div>
          </article>
        </Reveal>
      </div>
    </Block>
  )
}

/** 5 · Medical expertise */
export function Expertise() {
  const areas = ['General and Minimally Invasive Surgery', 'Obstetrics and Gynaecology', 'Orthopaedics and Joint Replacement', 'Cardiology and Cardiothoracic Surgery', 'Neurology and Neurosurgery', 'Urology', 'Gastroenterology', 'Medical and Surgical Oncology', 'Paediatrics and Neonatology', 'ENT', 'Plastic and Reconstructive Surgery', 'Critical Care and Emergency Medicine', 'Radiology and Diagnostic Services']
  return (
    <Block id="expertise">
      <div className="grid gap-12 lg:grid-cols-[.9fr_1.1fr]">
        <Reveal>
          <Eyebrow>Our medical expertise</Eyebrow>
          <h2 className={cn(h2, 'text-ink')}>Comprehensive Specialities. Connected Medical Capabilities.</h2>
          <div className={cn(lede, 'mt-6 space-y-4 text-muted')}>
            <p>Our medical network brings together experienced doctors and specialised departments across a broad range of healthcare disciplines.</p>
            <p>From preventive consultations and diagnostic services to complex surgical procedures, our teams work across specialities to address diverse patient needs.</p>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mb-5 font-extrabold text-ink">Our areas of medical expertise include:</p>
          <ul className="flex flex-wrap gap-2.5">
            {areas.map((a) => <li key={a} className="rounded-full bg-white px-4 py-2.5 text-[15px] font-bold text-ink ring-1 ring-line">{a}</li>)}
          </ul>
          <p className={cn(lede, 'mt-8 text-muted')}>Our multidisciplinary approach supports coordinated medical care and access to relevant specialist expertise.</p>
          <Ctas items={[['Explore All Departments', '/departments'], ['Find a Doctor', '/doctors']]} />
        </Reveal>
      </div>
    </Block>
  )
}

/** 6 · Surgical innovation and advanced technology */
export function Innovation() {
  const caps = [
    { icon: <Wrench size={26} weight="duotone" />, t: 'Laparoscopic Surgery', d: 'Advanced minimally invasive surgical procedures across relevant specialities, designed to reduce the need for large surgical incisions where clinically appropriate.' },
    { icon: <Microscope size={26} weight="duotone" />, t: 'Endoscopic Procedures', d: 'Specialised endoscopic techniques that support diagnosis and treatment across selected medical and surgical conditions.' },
    { icon: <Robot size={26} weight="duotone" />, t: 'Robotic-Assisted Surgery', d: 'Integration of robotic technology into selected surgical procedures, supporting advanced surgical approaches based on individual patient requirements.' },
    { icon: <Buildings size={26} weight="duotone" />, t: 'Advanced Surgical Infrastructure', d: 'Modern operating theatres, specialised equipment and supporting facilities that contribute to safe and effective surgical care.' },
  ]
  return (
    <Block id="innovation" tone="ink">
      <div aria-hidden className="grain absolute inset-0 opacity-40" />
      <Mark className="pointer-events-none absolute -right-10 top-10 h-[70%] opacity-[.07]" />
      <Head dark eyebrow="Surgical innovation and advanced technology" title="Pushing the Boundaries of Modern Surgical Care">
        <p className="mt-5 text-lg leading-relaxed text-white/75">Medical innovation has been an important part of the Sunrise journey.</p>
        <p className="mt-3 text-lg leading-relaxed text-white/75">With a strong focus on minimally invasive techniques, we continue to develop our surgical capabilities through advanced equipment, specialised operating facilities and experienced surgical teams.</p>
        <p className="mt-3 font-extrabold text-sun">Our surgical capabilities include:</p>
      </Head>
      <div className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {caps.map((c, i) => (
          <Reveal key={c.t} delay={i * 0.06} className="h-full">
            <article className="h-full rounded-[28px] bg-white/[.06] p-7 ring-1 ring-white/10 transition-colors hover:bg-white/[.1]">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-sun text-ink">{c.icon}</span>
              <h3 className="mt-5 text-xl font-semibold">{c.t}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-white/75">{c.d}</p>
            </article>
          </Reveal>
        ))}
      </div>
      <p className="relative mt-10 max-w-[60ch] text-lg text-white/85">Our approach is driven by the belief that innovation should translate into meaningful advancements in patient care.</p>
      <div className="relative"><Ctas dark items={[['Discover Our Surgical Capabilities', '/specialities/centres-of-excellence']]} /></div>
    </Block>
  )
}

/** 7 · Medical education and surgeon training */
export function Education() {
  const items: [string, string][] = [
    ['Surgeon Training Programmes', 'We support professional learning through structured training initiatives and opportunities to develop practical knowledge of advanced surgical techniques.'],
    ['International Medical Conferences', 'Our conferences bring together medical professionals, surgeons and experts to share knowledge, discuss developments and explore advancements in clinical practice.'],
    ['Surgical Workshops and Knowledge Exchange', 'Specialised workshops and professional interactions provide opportunities for medical professionals to learn from experienced practitioners and exchange clinical insights.'],
  ]
  return (
    <Block id="education">
      <div className="grid gap-12 lg:grid-cols-[1fr_1fr]">
        <Reveal>
          <Eyebrow>Medical education and surgeon training</Eyebrow>
          <h2 className={cn(h2, 'text-ink')}>Advancing Healthcare Through Knowledge. Empowering Surgeons Through Training.</h2>
          <div className={cn(lede, 'mt-6 space-y-4 text-muted')}>
            <p>At Sunrise, our contribution to healthcare extends beyond our hospitals.</p>
            <p>We believe that the future of medicine depends on continuous learning, practical training, professional collaboration and the exchange of medical knowledge.</p>
            <p>Through surgeon training programmes, international medical conferences, workshops and educational initiatives, Sunrise supports the development of medical professionals and the advancement of surgical practice.</p>
          </div>
          <img src={photo('tl-legends')} alt="Delegates at the LEGENDS international gynaecology conference" loading="lazy" className="mt-8 aspect-[16/10] w-full rounded-[28px] object-cover" />
        </Reveal>
        <div className="space-y-4">
          {items.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.06}>
              <article className="rounded-[28px] bg-white p-7 ring-1 ring-line">
                <h3 className="flex items-center gap-3 text-xl font-semibold text-ink"><GraduationCap size={24} weight="duotone" className="text-peacock-600" /> {t}</h3>
                <p className="mt-3 text-muted">{d}</p>
              </article>
            </Reveal>
          ))}
          <Reveal delay={0.2}>
            <article className="rounded-[28px] bg-[#FFF4CC] p-7 ring-1 ring-sun/40">
              <h3 className="flex items-center gap-3 text-xl font-semibold text-ink"><Certificate size={24} weight="duotone" className="text-chrome" /> LEGENDS – International Gynaecology Conference</h3>
              <p className="mt-3 text-ink/80">LEGENDS represents Sunrise’s commitment to international medical collaboration and professional education, bringing together specialists to share knowledge and discuss developments in gynaecological practice.</p>
            </article>
          </Reveal>
          <Reveal delay={0.25}>
            <h3 className="mt-8 text-2xl font-semibold text-ink">Building the Next Generation of Medical Expertise</h3>
            <p className={cn(lede, 'mt-3 text-muted')}>Our commitment to medical education reflects a larger vision: contributing to the development of skilled healthcare professionals who can take advanced medical practice forward.</p>
            <p className="mt-4 text-lg font-bold text-ink">We believe that advancing healthcare means not only delivering better treatment today, but also preparing medical professionals for tomorrow.</p>
            <Ctas items={[['Explore Medical Education & Training', '/academy']]} />
          </Reveal>
        </div>
      </div>
    </Block>
  )
}

/** 8 · Leadership and medical legacy */
export function Leadership() {
  const people = [
    { img: 'team-hafeez', name: 'Dr. Hafeez Rahman Padiyath', role: 'Founder and Chairman', paras: ['Dr. Hafeez Rahman Padiyath founded Sunrise with a vision to advance minimally invasive surgery and make quality healthcare accessible to more people.', 'His experience in laparoscopic and gynaecological surgery, along with his involvement in surgical education and professional knowledge-sharing, has contributed to the organisation’s medical identity.', 'His commitment to surgical innovation, training and clinical development continues to influence the direction of Sunrise.'] },
    { img: 'team-parveen', name: 'Mrs. Parveen Hafeez', role: 'Co-Founder and Managing Director', paras: ['Mrs. Parveen Hafeez has been part of the journey of Sunrise since its inception, contributing to the organisation’s development, management and growth.', 'Together, the founders established the foundation on which Sunrise continues to build its healthcare network.'] },
  ]
  return (
    <Block id="leadership" tone="white">
      <Head eyebrow="Our leadership and medical legacy" title="A Vision That Continues to Shape Healthcare">
        <p className={cn(lede, 'mt-5 text-muted')}>The Sunrise journey is closely connected to the vision of its founders and the commitment of its medical professionals.</p>
      </Head>
      <div className="grid gap-6 lg:grid-cols-2">
        {people.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.08} className="h-full">
            <article className="grid h-full gap-6 overflow-hidden rounded-[32px] bg-mist p-6 ring-1 ring-line sm:grid-cols-[200px_1fr] md:p-8">
              <img src={photo(p.img)} alt={p.name} loading="lazy" className="aspect-[4/5] w-full rounded-[22px] object-cover object-top sm:h-full" />
              <div>
                <h3 className="text-2xl font-semibold tracking-[-0.02em] text-ink">{p.name}</h3>
                <p className="mt-1 font-extrabold text-peacock-600">{p.role}</p>
                <div className="mt-4 space-y-3 text-muted">{p.paras.map((t) => <p key={t}>{t}</p>)}</div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
      <Ctas items={[['Meet Our Leadership Team', '/about/leadership']]} />
    </Block>
  )
}

/** 9 · Technology and healthcare infrastructure */
export function Infrastructure() {
  const list = [
    { icon: <Microscope size={22} weight="duotone" />, t: 'Advanced CT and diagnostic imaging capabilities' },
    { icon: <Heartbeat size={22} weight="duotone" />, t: 'Cardiac diagnostic and interventional facilities' },
    { icon: <Robot size={22} weight="duotone" />, t: 'Robotic-assisted surgical technology' },
    { icon: <Wrench size={22} weight="duotone" />, t: 'Modern laparoscopic surgical systems' },
    { icon: <Buildings size={22} weight="duotone" />, t: 'Specialised operating theatres' },
    { icon: <ShieldPlus size={22} weight="duotone" />, t: 'Critical care and intensive care facilities' },
    { icon: <Baby size={22} weight="duotone" />, t: 'Neonatal and specialised patient-care infrastructure' },
  ]
  return (
    <Block id="infrastructure">
      <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.1fr]">
        <Reveal>
          <Eyebrow>Technology and healthcare infrastructure</Eyebrow>
          <h2 className={cn(h2, 'text-ink')}>Investing in the Infrastructure of Tomorrow’s Healthcare</h2>
          <div className={cn(lede, 'mt-6 space-y-4 text-muted')}>
            <p>Building a strong healthcare network requires continuous investment in infrastructure, technology and people.</p>
            <p>Sunrise continues to strengthen its hospitals through advanced diagnostic equipment, specialised treatment facilities, modern operating theatres and critical care infrastructure.</p>
            <p>Through these investments, we aim to strengthen the diagnostic and treatment capabilities of our hospitals and support the delivery of specialised healthcare.</p>
          </div>
          <img src={img('surgery')} alt="Operating theatre (illustrative photo)" loading="lazy" className="mt-8 aspect-[16/10] w-full rounded-[28px] object-cover" />
          <Ctas items={[['Explore Our Facilities', '/facilities']]} />
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mb-5 font-extrabold text-ink">Our healthcare infrastructure includes:</p>
          <ul className="grid gap-3">
            {list.map((l) => (
              <li key={l.t} className="flex items-center gap-4 rounded-2xl bg-white p-4 ring-1 ring-line">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-peacock-100 text-peacock-600">{l.icon}</span>
                <span className="font-bold text-ink">{l.t}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Block>
  )
}

/** 10 · Healthcare initiatives */
export function Initiatives() {
  const items: { t: string; d: string[]; cta?: [string, string]; icon: ReactNode }[] = [
    { t: 'Sunrise Haven', icon: <Baby size={26} weight="duotone" />, d: ['A dedicated maternity and women-focused healthcare initiative designed to bring together specialist medical care, maternity services and neonatal support.', 'Sunrise Haven reflects our commitment to supporting women and families through important stages of their healthcare journey.'], cta: ['Discover Sunrise Haven', '/about/initiatives'] },
    { t: 'Sunrise Select', icon: <Certificate size={26} weight="duotone" />, d: ['Sunrise Select is an exclusive healthcare membership initiative designed to make selected healthcare services and benefits more accessible to individuals and families.', 'Through membership benefits, we aim to encourage greater engagement with healthcare and make access to eligible services more convenient.'], cta: ['Explore Sunrise Select', '/about/initiatives'] },
    { t: 'Corporate Wellness', icon: <Users size={26} weight="duotone" />, d: ['We work towards extending healthcare services to organisations through corporate healthcare initiatives, medical assessments and employee wellness programmes.'] },
    { t: 'Preventive Healthcare', icon: <Brain size={26} weight="duotone" />, d: ['We believe that better healthcare begins with awareness, early evaluation and timely medical attention.', 'Through health campaigns, medical camps and preventive health initiatives, we aim to encourage individuals and communities to take a more proactive approach to their health.'] },
  ]
  return (
    <Block id="initiatives" tone="white">
      <Head eyebrow="Our healthcare initiatives" title="Extending Healthcare Beyond Hospital Walls">
        <p className={cn(lede, 'mt-5 text-muted')}>Our vision for healthcare goes beyond conventional hospital services.</p>
        <p className={cn(lede, 'mt-3 text-muted')}>Through specialised initiatives and patient-focused programmes, Sunrise continues to explore new ways of making healthcare more accessible, personalised and preventive.</p>
      </Head>
      <div className="grid gap-5 md:grid-cols-2">
        {items.map((it, i) => (
          <Reveal key={it.t} delay={(i % 2) * 0.08} className="h-full">
            <article className="flex h-full flex-col rounded-[28px] bg-mist p-7 ring-1 ring-line md:p-8">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-sun text-ink">{it.icon}</span>
              <h3 className="mt-5 text-2xl font-semibold tracking-[-0.02em] text-ink">{it.t}</h3>
              <div className="mt-3 space-y-3 text-muted">{it.d.map((t) => <p key={t}>{t}</p>)}</div>
              {it.cta && <a href={`#${it.cta[1]}`} className="mt-auto inline-flex items-center gap-2 pt-6 font-extrabold text-peacock-600 underline-offset-4 hover:underline">{it.cta[0]} <ArrowRight size={16} weight="bold" /></a>}
            </article>
          </Reveal>
        ))}
      </div>
      <Ctas items={[['Explore Our Healthcare Initiatives', '/about/initiatives']]} />
    </Block>
  )
}

/** 12 · Journey and milestones */
export function Milestones() {
  const m: [string, string, string][] = [
    ['2005', 'The Beginning', 'Sunrise began its journey in Kochi as a 20-bed hospital with two departments.'],
    ['2006', 'Expanding Diagnostic Capabilities', 'The introduction of advanced diagnostic services marked an important step in strengthening the hospital’s clinical infrastructure.'],
    ['2009', 'Surgical Knowledge Sharing', 'Sunrise hosted a National Hernia Conference, contributing to professional interaction and knowledge-sharing in surgical practice.'],
    ['2013 Onwards', 'Expanding Healthcare Services', 'The organisation continued to strengthen its medical specialities and expand its presence across Kerala.'],
    ['2018–2019', 'Advancing Surgical Capabilities', 'Continued development of minimally invasive surgical techniques, medical education and specialised clinical programmes.'],
    ['2025–2026', 'Strengthening the Healthcare Network', 'Further investment in specialised infrastructure, advanced medical capabilities and healthcare initiatives.'],
  ]
  return (
    <Block id="journey">
      <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <Eyebrow>Our journey and milestones</Eyebrow>
          <h2 className={cn(h2, 'text-ink')}>Every Milestone Is Part of a Bigger Vision</h2>
          <p className={cn(lede, 'mt-5 text-muted')}>Since 2005, Sunrise has continued to evolve through medical advancements, infrastructure development, professional collaboration, and the expansion of its healthcare network.</p>
          <Ctas items={[['Explore Our Complete Journey', '/about/history']]} />
        </Reveal>
        <ol className="relative space-y-4 border-l-2 border-sun/60 pl-8">
          {m.map(([y, t, d], i) => (
            <Reveal key={y} delay={i * 0.04}>
              <li className="relative rounded-[24px] bg-white p-6 ring-1 ring-line">
                <span aria-hidden className="absolute -left-[41px] top-7 h-4 w-4 rounded-full border-[3px] border-mist bg-chrome" />
                <p className="font-display text-3xl font-semibold tracking-[-0.03em] text-peacock-600">{y}</p>
                <h3 className="mt-1 text-lg font-extrabold text-ink">{t}</h3>
                <p className="mt-2 text-muted">{d}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </Block>
  )
}

/** 13 · Our philosophy */
export function Philosophy() {
  return (
    <section id="philosophy" className="on-dark relative isolate overflow-hidden bg-ink px-5 py-28 text-white md:py-40">
      <div aria-hidden className="grain absolute inset-0" />
      <div aria-hidden className="absolute -bottom-[30vw] left-1/2 h-[70vw] w-[70vw] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(247,166,0,.35),transparent_65%)]" />
      <Mark className="pointer-events-none absolute -left-10 top-1/2 h-[90%] -translate-y-1/2 -scale-x-100 opacity-[.08]" />
      <div className="relative mx-auto max-w-[980px] text-center">
        <Reveal>
          <Eyebrow dark>Our philosophy</Eyebrow>
          <h2 className="text-[clamp(3rem,9vw,7.5rem)] font-semibold leading-[.95] tracking-[-0.045em]">Care <span className="bg-gradient-to-b from-sun to-chrome bg-clip-text text-transparent">Beyond</span> Cure</h2>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mx-auto mt-10 max-w-[62ch] space-y-5 text-xl leading-relaxed text-white/80">
            <p>At Sunrise, we believe that healthcare is about more than treating a medical condition.</p>
            <p>It is about understanding people, supporting families, respecting individual needs, and making every healthcare interaction meaningful.</p>
            <p>Our philosophy, Care Beyond Cure, reflects our commitment to combining clinical expertise with empathy, integrity and responsibility.</p>
            <p>It is the belief that guides our doctors, supports our teams and shapes the way we continue to grow as a healthcare organisation.</p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/** 14 · Closing section */
export function Closing() {
  return (
    <section id="closing" className="relative overflow-hidden bg-gradient-to-br from-sun to-chrome px-5 py-24 text-ink md:py-32">
      <Mark className="pointer-events-none absolute -right-8 top-1/2 h-[140%] -translate-y-1/2 opacity-30" variant="white" />
      <div className="relative mx-auto max-w-[1100px]">
        <Reveal>
          <h2 className="max-w-[18ch] text-[clamp(2.4rem,6vw,5rem)] font-semibold leading-[1] tracking-[-0.04em]">Building the Future of Healthcare, Together.</h2>
          <div className="mt-8 max-w-[62ch] space-y-4 text-xl font-semibold leading-relaxed text-ink/85">
            <p>From advancing surgical techniques and strengthening medical education to expanding our hospital network and developing new healthcare initiatives, Sunrise continues to move forward with a clear purpose.</p>
            <p>We remain committed to medical excellence, innovation, professional development, and compassionate care.</p>
          </div>
          <p className="mt-8 font-display text-2xl font-semibold">Sunrise Group of Hospitals – Care Beyond Cure.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <LinkButton href="#/hospitals" size="lg" variant="ink">Explore Our Hospitals <ArrowRight size={18} weight="bold" /></LinkButton>
            <LinkButton href="#/contact" size="lg" variant="outline">Connect With Us</LinkButton>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
