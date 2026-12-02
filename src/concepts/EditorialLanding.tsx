import { ArrowRight, ArrowUpRight } from '@phosphor-icons/react'
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { Link } from '../router'
import { img } from '../content'
import { hospitals } from '../data'
import { cn } from '../lib/cn'
import { SplineKnot } from './SplineKnot'
import { EditorialHeader } from './Editorial'
import { ConceptFooter, ConceptMobileBar, useConceptTitle } from './shell'

/**
 * Editorial Authority — complete corporate landing page.
 * Content: client PDF "Pages – Kochi Hospital" (Corporate Homepage, 14 sections), copy verbatim.
 * Design: Editorial Authority (large type, full-bleed photography, typographic indexes).
 */

const about = (n: string) => `${import.meta.env.BASE_URL}images/about/${n}.jpg`
const wrap = 'mx-auto max-w-[1440px]'
const pad = 'px-5 md:px-10'
const sec = 'scroll-mt-4 py-20 md:py-28'
const h2 = 'text-[clamp(2.6rem,6.2vw,5.6rem)] font-bold leading-[1.15] tracking-[-0.05em]'
const lede = 'text-lg leading-relaxed'

const Kicker = ({ children, dark }: { children: ReactNode; dark?: boolean }) => (
  <p className={cn('mb-5 text-[13px] font-extrabold uppercase tracking-[.18em]', dark ? 'text-sun' : 'text-peacock-600')}>{children}</p>
)

function Cta({ to, children, dark, solid }: { to: string; children: ReactNode; dark?: boolean; solid?: boolean }) {
  return (
    <Link to={to} className={cn(
      'inline-flex min-h-12 items-center gap-2 font-bold sm:whitespace-nowrap',
      solid ? 'rounded-full bg-sun px-7 text-ink hover:bg-sun-300' : cn('border-b-2 border-sun', dark ? 'text-white hover:text-sun' : 'text-ink hover:text-peacock-600'),
    )}>
      {children} {solid ? <ArrowRight size={18} weight="bold" /> : <ArrowUpRight size={18} weight="bold" />}
    </Link>
  )
}

/** Full-bleed photograph with an optional label; breaks up long text runs. */
function Band({ src, alt, label, tall }: { src: string; alt: string; label?: string; tall?: boolean }) {
  return (
    <figure className={cn('ed-zoom relative overflow-hidden bg-ink', tall ? 'h-[70svh] min-h-[360px]' : 'h-[52svh] min-h-[300px]')}>
      <img src={src} alt={alt} loading="lazy" className="h-full w-full object-cover" />
      {label && <figcaption className="absolute bottom-5 left-5 text-[13px] font-extrabold uppercase tracking-[.18em] text-white drop-shadow md:bottom-8 md:left-10">{label}</figcaption>}
    </figure>
  )
}

/** A row of tall photographs, each labelled with a speciality or facility. */
function Strip({ items }: { items: { src: string; alt: string; label: string }[] }) {
  return (
    <ul className="grid gap-2 sm:grid-cols-3">
      {items.map((it) => (
        <li key={it.label} className="ed-zoom relative overflow-hidden bg-ink">
          <img src={it.src} alt={it.alt} loading="lazy" className="aspect-[4/5] w-full object-cover sm:aspect-[3/4]" />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
          <p className="absolute bottom-5 left-5 right-5 text-[clamp(1.3rem,2.2vw,2rem)] font-bold leading-tight tracking-[-0.02em] text-white">{it.label}</p>
        </li>
      ))}
    </ul>
  )
}

const Ctas = ({ children }: { children: ReactNode }) => <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">{children}</div>

/** A hairline-separated typographic index. */
function Index({ items, dark, cols = 2, to }: { items: string[]; dark?: boolean; cols?: 1 | 2; to?: string }) {
  return (
    <ul className={cn('grid gap-x-14', cols === 2 && 'md:grid-cols-2')}>
      {items.map((t) => (
        <li key={t} className={cn('border-t', dark ? 'border-white/20' : 'border-ink/15')}>
          {to ? (
            <Link to={to} className="group flex min-h-[60px] items-center justify-between gap-6 py-3">
              <span className="min-w-0 text-[clamp(1.1rem,1.8vw,1.5rem)] font-bold leading-tight tracking-[-0.015em] transition group-hover:translate-x-2 motion-reduce:group-hover:translate-x-0">{t}</span>
              <ArrowRight size={20} weight="bold" aria-hidden className="shrink-0 text-peacock-600 opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100" />
            </Link>
          ) : (
            <p className="flex min-h-[56px] items-center py-3 text-[clamp(1.05rem,1.6vw,1.35rem)] font-bold leading-tight tracking-[-0.01em]">{t}</p>
          )}
        </li>
      ))}
    </ul>
  )
}

const eduPanels = [
  { t: 'Surgeon Training Programmes', d: 'We support professional learning through structured training initiatives and opportunities to develop practical knowledge of advanced surgical techniques.', src: 'centres/minimal-access', alt: 'A surgical team at work (illustrative photo)', pos: 'object-center' },
  { t: 'International Medical Conferences', d: 'Our conferences bring together medical professionals, surgeons and experts to share knowledge, discuss developments and explore advancements in clinical practice.', src: 'about:tl-legends', alt: 'Dr. Hafeez Rahman Padiyath speaking at an international conference', pos: 'object-center' },
  { t: 'Surgical Workshops and Knowledge Exchange', d: 'Specialised workshops and professional interactions provide opportunities for medical professionals to learn from experienced practitioners and exchange clinical insights.', src: 'about:tl-pioneering', alt: 'A delegate watching a live surgical presentation at a conference', pos: 'object-center' },
]

/** 7 · Medical education and surgeon training. Expanding photo panels (skiper-ui / 21st.dev "expandable cards" pattern, hand-written). */
function EducationSection() {
  const [active, setActive] = useState(0)
  return (
    <section id="education" className={cn('bg-white', pad, sec)}>
      <div className={wrap}>
        <div>
          <Kicker>Medical education and surgeon training</Kicker>
          <h2 className="max-w-[22ch] text-[clamp(2.4rem,5vw,4.6rem)] font-bold leading-[1.15] tracking-[-0.045em] text-ink">Advancing Healthcare Through Knowledge. Empowering Surgeons Through Training.</h2>
        </div>

        <div className={cn(lede, 'mt-10 grid gap-5 text-muted md:grid-cols-3 md:gap-10')}>
          <p>At Sunrise, our contribution to healthcare extends beyond our hospitals.</p>
          <p>We believe that the future of medicine depends on continuous learning, practical training, professional collaboration and the exchange of medical knowledge.</p>
          <p>Through surgeon training programmes, international medical conferences, workshops and educational initiatives, Sunrise supports the development of medical professionals and the advancement of surgical practice.</p>
        </div>

        <div className="mt-14">
        <div
          className="flex flex-col gap-3 lg:grid lg:h-[560px] lg:gap-2 lg:[grid-template-columns:var(--cols)] lg:transition-[grid-template-columns] lg:duration-[800ms] lg:ease-[cubic-bezier(.32,.72,0,1)] motion-reduce:transition-none"
          style={{ '--cols': eduPanels.map((_, i) => (active === i ? '3.4fr' : '1fr')).join(' ') } as CSSProperties}
        >
          {eduPanels.map((p, i) => {
            const on = active === i
            return (
              <article key={p.t} onMouseEnter={() => setActive(i)} className="relative min-w-0 overflow-hidden bg-ink text-white max-lg:aspect-[4/3]">
                <img src={p.src.startsWith('about:') ? about(p.src.slice(6)) : img(p.src)} alt={p.alt} loading="lazy" className={cn('absolute inset-0 h-full w-full object-cover transition-opacity duration-700 motion-reduce:transition-none', !on && 'lg:opacity-60')} />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-transparent lg:via-ink/40" />
                {/* collapsed label: fades out as the panel opens */}
                <span aria-hidden className={cn('absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-xl font-bold leading-[1.15] tracking-[-0.02em] transition-opacity duration-300 [writing-mode:vertical-rl] rotate-180 whitespace-nowrap lg:block', on ? 'opacity-0' : 'opacity-100 delay-300')}>{p.t}</span>
                {/* expanded content: fixed width so the text never reflows while the panel animates */}
                <div className={cn('absolute bottom-0 left-0 p-6 transition-[opacity,transform] duration-500 lg:w-[540px] lg:max-w-none lg:p-8', on ? 'lg:translate-y-0 lg:opacity-100 lg:delay-300' : 'lg:pointer-events-none lg:translate-y-3 lg:opacity-0')}>
                  <h3 className="text-2xl font-bold leading-[1.15] tracking-[-0.02em] lg:text-[2rem]">
                    <button type="button" aria-expanded={on} aria-controls={`edu-${i}`} onClick={() => setActive(i)} onFocus={() => setActive(i)} className="text-left outline-offset-8">{p.t}</button>
                  </h3>
                  <p id={`edu-${i}`} className="mt-3 max-w-[46ch] text-[15px] leading-relaxed text-white/85 lg:mt-4">{p.d}</p>
                </div>
              </article>
            )
          })}
        </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.1fr_1fr] lg:gap-6">
          <div className="bg-sun p-8 text-ink md:p-12">
            <p className="text-[13px] font-extrabold uppercase tracking-[.16em]">International conference</p>
            <h3 className="mt-3 max-w-[20ch] text-[clamp(1.8rem,3.4vw,3rem)] font-bold leading-[1.15] tracking-[-0.03em]">LEGENDS – International Gynaecology Conference</h3>
            <p className="mt-4 max-w-[62ch] text-lg leading-relaxed text-ink/85">LEGENDS represents Sunrise’s commitment to international medical collaboration and professional education, bringing together specialists to share knowledge and discuss developments in gynaecological practice.</p>
          </div>
          <div className="flex flex-col justify-center bg-mist p-8 md:p-12">
            <h3 className="text-[clamp(1.6rem,3vw,2.4rem)] font-bold leading-[1.15] tracking-[-0.03em] text-ink">Building the Next Generation of Medical Expertise</h3>
            <p className={cn(lede, 'mt-4 text-muted')}>Our commitment to medical education reflects a larger vision: contributing to the development of skilled healthcare professionals who can take advanced medical practice forward.</p>
            <p className="mt-4 text-lg font-bold text-ink">We believe that advancing healthcare means not only delivering better treatment today, but also preparing medical professionals for tomorrow.</p>
            <Ctas><Cta to="/academy">Explore Medical Education &amp; Training</Cta></Ctas>
          </div>
        </div>
      </div>
    </section>
  )
}

export function EditorialLanding() {
  useConceptTitle('Editorial Authority · Corporate homepage')
  const root = useRef<HTMLElement>(null)
  const bar = useRef<HTMLDivElement>(null)

  // Scroll animation: blocks fade up as they enter; list/grid children stagger; a thin progress bar tracks the page.
  useEffect(() => {
    const main = root.current
    if (!main || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const els: HTMLElement[] = []
    main.querySelectorAll(':scope > section:not(#top)').forEach((sec) => {
      const w = sec.firstElementChild as HTMLElement | null
      if (!w) return
      const wIsGrid = w.classList.contains('grid')
      Array.from(w.children).forEach((b) => {
        const grouped = !wIsGrid && (b.matches('ul,ol,dl') || (b.classList.contains('grid') && b.children.length > 1))
        const items = grouped ? Array.from(b.children) : [b]
        items.forEach((el, i) => {
          const h = el as HTMLElement
          h.classList.add('rv')
          h.style.setProperty('--d', `${Math.min(i, 5) * 90}ms`)
          els.push(h)
        })
      })
    })
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('rv-in'); io.unobserve(e.target) } })
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 })
    els.forEach((el) => io.observe(el))
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - innerHeight
        bar.current?.style.setProperty('transform', `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`)
      })
    }
    addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => {
      io.disconnect(); cancelAnimationFrame(raf); removeEventListener('scroll', onScroll)
      els.forEach((el) => { el.classList.remove('rv', 'rv-in'); el.style.removeProperty('--d') })
    }
  }, [])

  return (
    <>
      <EditorialHeader flush />
      <div ref={bar} aria-hidden className="ed-progress fixed inset-x-0 top-0 z-[90] h-[3px] origin-left scale-x-0 bg-sun" />
      <main ref={root} id="main" tabIndex={-1} className="ed-landing outline-none">

      {/* 1 · Hero */}
      <section id="top" className={cn('on-dark relative flex min-h-[min(100svh,900px)] flex-col justify-end overflow-hidden bg-ink pb-14 pt-40 text-white md:pb-20', pad)}>
        <img src={img('surgery')} alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover opacity-55" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/65 to-ink/20" />
        <div className={cn('relative w-full', wrap)}>
          <h1 className="max-w-[18ch] text-[clamp(2.2rem,4.8vw,4.6rem)] font-bold leading-[1.15] tracking-[-0.045em]">
            Advancing Healthcare. Transforming Lives. <span className="text-sun">Building a Healthier Tomorrow.</span>
          </h1>
          <div className="mt-6 flex flex-col gap-6 md:mt-8 md:flex-row md:items-end md:justify-between">
            <p className="max-w-[30ch] text-xl font-bold leading-snug md:text-2xl">Over two decades of healthcare excellence, surgical innovation, and specialised medical expertise.</p>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
              <Cta solid to="/hospitals">Explore Our Hospitals</Cta>
              <Cta dark to="/about/history">Discover Our Journey</Cta>
            </div>
          </div>
        </div>
      </section>

      {/* Hero supporting copy, kept out of the hero so the first screen can breathe */}
      <section aria-label="Introduction" className={cn('bg-white pb-4 pt-16 md:pt-24', pad)}>
        <div className={wrap}>
          <p className="mb-5 text-[13px] font-extrabold uppercase tracking-[.18em] text-peacock-600">Care Beyond Cure</p>
          <p className="w-full text-[clamp(1.4rem,2.8vw,2.5rem)] font-bold leading-[1.15] tracking-[-0.025em] text-ink">From pioneering minimally invasive surgical techniques to developing a multi-specialty hospital network, Sunrise Group of Hospitals continues to shape the future of healthcare through clinical expertise, advanced technology, medical education, and compassionate care.</p>
        </div>
      </section>

      {/* 2 · Sunrise at a glance */}
      <section id="glance" className={cn('bg-white', pad, sec)}>
        <div className={wrap}>
          <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
            <div>
              <Kicker>Sunrise at a glance</Kicker>
              <h2 className={cn(h2, 'max-w-[16ch] text-ink')}>Two Decades of Progress. One Vision for Healthcare.</h2>
            </div>
            <div className={cn(lede, 'space-y-4 text-muted lg:pt-9')}>
              <p>What began as a 20-bed hospital in Kochi in 2005 has grown into a multi-speciality healthcare group with a presence across Kerala.</p>
              <p>Our growth reflects a continuous commitment to medical advancement, specialised healthcare and accessible treatment.</p>
            </div>
          </div>
          <dl className="mt-14 grid grid-cols-2 border-t-2 border-ink md:grid-cols-5">
            {[
              ['20+', 'Years', 'Of healthcare experience'],
              ['6', 'Hospitals', 'Across Kerala'],
              ['300+', 'Doctors', 'Across medical specialities'],
              ['2005', 'Established', 'Year of establishment'],
              ['Multiple', 'Specialities', 'Integrated medical and surgical expertise'],
            ].map(([n, l, s], i) => (
              <div key={l} className={cn('border-b border-ink/15 py-8 pr-4 md:border-b-0 md:py-10', i > 0 && 'md:border-l md:pl-6', i % 2 === 1 && 'max-md:pl-5 max-md:border-l', i === 4 && 'max-md:col-span-2 max-md:border-l-0 max-md:pl-0')}>
                <dd className="text-[clamp(2.4rem,4.6vw,4.2rem)] font-bold leading-none tracking-[-0.045em] text-ink">{n}</dd>
                <dt className="mt-3 font-extrabold text-peacock-600">{l}</dt>
                <dd className="mt-1 max-w-[22ch] text-[15px] text-muted">{s}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 3 · Who we are */}
      <section id="who-we-are" className={cn('bg-mist', pad, sec)}>
        <div className={cn('grid items-center gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-20', wrap)}>
          <div className="ed-zoom overflow-hidden"><img src={about('tl-pioneering')} alt="Sunrise surgeons during a minimally invasive procedure" loading="lazy" className="aspect-[4/5] w-full max-w-[560px] object-cover" /></div>
          <div>
            <Kicker>Who we are</Kicker>
            <h2 className={cn(h2, 'max-w-[16ch] text-ink')}>From a Vision in Kochi to a Growing Healthcare Network</h2>
            <div className={cn(lede, 'mt-8 max-w-[60ch] space-y-4 text-muted')}>
              <p>Founded in 2005 by Dr. Hafeez Rahman Padiyath and Mrs. Parveen Hafeez, Sunrise Group of Hospitals began with a vision to make advanced healthcare accessible through medical expertise, innovation and compassionate service.</p>
              <p>Starting with a 20-bed hospital and two departments in Kochi, Sunrise has steadily expanded its clinical capabilities, infrastructure and geographical presence.</p>
              <p>Over the years, we have developed expertise in minimally invasive surgery, strengthened our multi-speciality medical services, invested in advanced technologies and established a network of hospitals serving communities across Kerala.</p>
              <p>Today, Sunrise represents a growing healthcare organisation built around two core strengths: <strong className="text-ink">advanced medical and surgical capabilities, and a connected network of specialised hospitals.</strong></p>
              <p>Our journey continues with a commitment to advancing healthcare standards, developing medical talent and bringing specialised treatment closer to the people who need it.</p>
            </div>
            <Ctas><Cta to="/about/history">Read Our Story</Cta></Ctas>
          </div>
        </div>
      </section>

      {/* 4 · Two core pillars */}
      <section id="pillars" className={cn('bg-white', pad, sec)}>
        <div className={wrap}>
          <Kicker>Our two core pillars</Kicker>
          <h2 className={cn(h2, 'max-w-[20ch] text-ink')}>Built on Surgical Excellence. Connected Through a Strong Healthcare Network.</h2>
          <p className={cn(lede, 'mt-6 text-muted')}>Our identity is shaped by two equally important commitments.</p>
          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            <article className="on-dark flex flex-col bg-ink text-white">
              <div className="ed-zoom overflow-hidden"><img src={img('centres/minimal-access')} alt="A surgical team performing keyhole surgery (illustrative photo)" loading="lazy" className="aspect-[16/9] w-full object-cover" /></div>
              <div className="flex flex-1 flex-col p-8 md:p-12">
              <h3 className="text-[clamp(1.8rem,3vw,2.6rem)] font-bold leading-[1.15] tracking-[-0.03em]">Advanced Surgical Excellence</h3>
              <div className="mt-6 max-w-[56ch] space-y-3 text-white/80">
                <p>Sunrise has developed a strong foundation in minimally invasive surgery and advanced surgical techniques.</p>
                <p>Our clinical capabilities include laparoscopic, endoscopic and robotic-assisted procedures across selected medical and surgical specialities.</p>
                <p>We continue to invest in surgical infrastructure, technology, specialist expertise and clinical development to support the changing needs of modern healthcare.</p>
              </div>
              <p className="mt-8 text-[13px] font-extrabold uppercase tracking-[.16em] text-sun">Our focus areas include</p>
              <ul className="mt-3">
                {['Minimally Invasive Surgery', 'Laparoscopic Surgery', 'Robotic-Assisted Surgery', 'Advanced Gastrointestinal Surgery', 'Gynaecological and Endoscopic Procedures', 'Advanced Hernia and Abdominal Wall Surgery', 'Specialised Orthopaedic and Joint Replacement Procedures'].map((t) => (
                  <li key={t} className="border-t border-white/15 py-3 font-bold last:border-b">{t}</li>
                ))}
              </ul>
              <Ctas><Cta dark to="/specialities/centres-of-excellence">Explore Our Surgical Expertise</Cta></Ctas>
              </div>
            </article>
            <article className="flex flex-col bg-mist">
              <div className="ed-zoom overflow-hidden"><img src={img('kerala')} alt="Kerala landscape (illustrative photo)" loading="lazy" className="aspect-[16/9] w-full object-cover" /></div>
              <div className="flex flex-1 flex-col p-8 md:p-12">
                <h3 className="text-[clamp(1.8rem,3vw,2.6rem)] font-bold leading-[1.15] tracking-[-0.03em] text-ink">A Growing Multi-Speciality Hospital Network</h3>
                <div className="mt-6 max-w-[56ch] space-y-3 text-muted">
                  <p>Sunrise has expanded from its beginnings in Kochi into a six-hospital network serving different communities across Kerala.</p>
                  <p>Our hospitals bring together specialist doctors, medical departments, diagnostic capabilities and treatment facilities under a shared organisational vision.</p>
                  <p>Each hospital contributes to our larger goal of making quality healthcare and specialised medical services more accessible.</p>
                </div>
                <Ctas><Cta to="/hospitals">Explore Our Hospital Network</Cta></Ctas>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 5 · Our medical expertise */}
      <section id="expertise" className={cn('bg-mist', pad, sec)}>
        <div className={wrap}>
          <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
            <div>
              <Kicker>Our medical expertise</Kicker>
              <h2 className={cn(h2, 'max-w-[16ch] text-ink')}>Comprehensive Specialities. Connected Medical Capabilities.</h2>
            </div>
            <div className={cn(lede, 'space-y-4 text-muted lg:pt-9')}>
              <p>Our medical network brings together experienced doctors and specialised departments across a broad range of healthcare disciplines.</p>
              <p>From preventive consultations and diagnostic services to complex surgical procedures, our teams work across specialities to address diverse patient needs.</p>
            </div>
          </div>
          <div className="mt-14">
            <Strip items={[
              { src: img('centres/heart'), alt: 'A cardiologist reviewing an ECG (illustrative photo)', label: 'Cardiology and Cardiothoracic Surgery' },
              { src: img('centres/ortho'), alt: 'An orthopaedic consultation (illustrative photo)', label: 'Orthopaedics and Joint Replacement' },
              { src: img('centres/mother-child'), alt: 'A mother and her baby (illustrative photo)', label: 'Obstetrics and Gynaecology' },
            ]} />
          </div>
          <p className="mb-6 mt-14 text-[13px] font-extrabold uppercase tracking-[.16em] text-peacock-600">Our areas of medical expertise include</p>
          <div className="text-ink">
            <Index to="/specialities" items={['General and Minimally Invasive Surgery', 'Obstetrics and Gynaecology', 'Orthopaedics and Joint Replacement', 'Cardiology and Cardiothoracic Surgery', 'Neurology and Neurosurgery', 'Urology', 'Gastroenterology', 'Medical and Surgical Oncology', 'Paediatrics and Neonatology', 'ENT', 'Plastic and Reconstructive Surgery', 'Critical Care and Emergency Medicine', 'Radiology and Diagnostic Services']} />
          </div>
          <p className={cn(lede, 'mt-10 max-w-[60ch] text-muted')}>Our multidisciplinary approach supports coordinated medical care and access to relevant specialist expertise.</p>
          <Ctas><Cta solid to="/specialities">Explore All Departments</Cta><Cta to="/doctors">Find a Doctor</Cta></Ctas>
        </div>
      </section>

      {/* 6 · Surgical innovation */}
      <section id="innovation" className={cn('on-dark relative overflow-hidden bg-ink text-white', pad, sec)}>
        <img src={img('imaging')} alt="" aria-hidden loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-25" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-ink via-ink/70 to-ink" />
        <div className={cn('relative', wrap)}>
          <Kicker dark>Surgical innovation and advanced technology</Kicker>
          <h2 className={cn(h2, 'max-w-[16ch]')}>Pushing the Boundaries of Modern Surgical Care</h2>
          <div className="mt-8 grid gap-6 lg:grid-cols-2 lg:gap-20">
            <p className="text-lg leading-relaxed text-white/75">Medical innovation has been an important part of the Sunrise journey.</p>
            <p className="text-lg leading-relaxed text-white/75">With a strong focus on minimally invasive techniques, we continue to develop our surgical capabilities through advanced equipment, specialised operating facilities and experienced surgical teams.</p>
          </div>
          <p className="mb-6 mt-14 text-[13px] font-extrabold uppercase tracking-[.16em] text-sun">Our surgical capabilities include</p>
          <div className="grid border-t-2 border-sun sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['Laparoscopic Surgery', 'Advanced minimally invasive surgical procedures across relevant specialities, designed to reduce the need for large surgical incisions where clinically appropriate.'],
              ['Endoscopic Procedures', 'Specialised endoscopic techniques that support diagnosis and treatment across selected medical and surgical conditions.'],
              ['Robotic-Assisted Surgery', 'Integration of robotic technology into selected surgical procedures, supporting advanced surgical approaches based on individual patient requirements.'],
              ['Advanced Surgical Infrastructure', 'Modern operating theatres, specialised equipment and supporting facilities that contribute to safe and effective surgical care.'],
            ].map(([t, d], i) => (
              <article key={t} className={cn('border-b border-white/15 py-8 sm:pr-8 lg:border-b-0', i > 0 && 'lg:border-l lg:pl-8', i % 2 === 1 && 'sm:border-l sm:pl-8 lg:pl-8')}>
                <h3 className="text-2xl font-bold leading-[1.15] tracking-[-0.02em]">{t}</h3>
                <p className="mt-4 text-[15px] leading-relaxed text-white/70">{d}</p>
              </article>
            ))}
          </div>
          <p className="mt-12 max-w-[40ch] text-[clamp(1.4rem,2.6vw,2.2rem)] font-bold leading-[1.15] tracking-[-0.02em]">Our approach is driven by the belief that innovation should translate into meaningful advancements in patient care.</p>
          <Ctas><Cta dark to="/specialities/centres-of-excellence">Discover Our Surgical Capabilities</Cta></Ctas>
        </div>
      </section>

      <Band src={about('tl-legends')} alt="Delegates at the LEGENDS international gynaecology conference" label="LEGENDS international gynaecology conference" tall />

      {/* 7 · Medical education */}
      <EducationSection />

      {/* 8 · Leadership */}
      <section id="leadership" className={cn('bg-mist', pad, sec)}>
        <div className={wrap}>
          <Kicker>Our leadership and medical legacy</Kicker>
          <h2 className={cn(h2, 'max-w-[16ch] text-ink')}>A Vision That Continues to Shape Healthcare</h2>
          <p className={cn(lede, 'mt-6 max-w-[60ch] text-muted')}>The Sunrise journey is closely connected to the vision of its founders and the commitment of its medical professionals.</p>
          <div className="mt-14 grid gap-14 lg:grid-cols-2 lg:gap-10">
            {[
              { img: 'team-hafeez', name: 'Dr. Hafeez Rahman Padiyath', role: 'Founder and Chairman', paras: ['Dr. Hafeez Rahman Padiyath founded Sunrise with a vision to advance minimally invasive surgery and make quality healthcare accessible to more people.', 'His experience in laparoscopic and gynaecological surgery, along with his involvement in surgical education and professional knowledge-sharing, has contributed to the organisation’s medical identity.', 'His commitment to surgical innovation, training and clinical development continues to influence the direction of Sunrise.'] },
              { img: 'team-parveen', name: 'Mrs. Parveen Hafeez', role: 'Co-Founder and Managing Director', paras: ['Mrs. Parveen Hafeez has been part of the journey of Sunrise since its inception, contributing to the organisation’s development, management and growth.', 'Together, the founders established the foundation on which Sunrise continues to build its healthcare network.'] },
            ].map((p) => (
              <article key={p.name}>
                <div className="ed-zoom overflow-hidden"><img src={about(p.img)} alt={p.name} loading="lazy" className="aspect-[4/3] w-full object-cover object-top" /></div>
                <p className="mt-6 text-[13px] font-extrabold uppercase tracking-[.16em] text-peacock-600">{p.role}</p>
                <h3 className="mt-2 text-[clamp(1.7rem,3vw,2.5rem)] font-bold leading-[1.15] tracking-[-0.03em] text-ink">{p.name}</h3>
                <div className="mt-5 max-w-[56ch] space-y-3 text-muted">{p.paras.map((t) => <p key={t}>{t}</p>)}</div>
              </article>
            ))}
          </div>
          <Ctas><Cta to="/about/leadership">Meet Our Leadership Team</Cta></Ctas>
        </div>
      </section>

      {/* 9 · Technology and infrastructure */}
      <section id="infrastructure" className={cn('bg-white', pad, sec)}>
        <div className={cn('grid overflow-hidden lg:grid-cols-[1fr_1fr]', wrap)}>
          <div className="bg-mist p-8 md:p-12">
            <Kicker>Technology and healthcare infrastructure</Kicker>
            <h2 className={cn(h2, 'max-w-[14ch] text-ink')}>Investing in the Infrastructure of Tomorrow’s Healthcare</h2>
            <div className={cn(lede, 'mt-8 max-w-[56ch] space-y-4 text-muted')}>
              <p>Building a strong healthcare network requires continuous investment in infrastructure, technology and people.</p>
              <p>Sunrise continues to strengthen its hospitals through advanced diagnostic equipment, specialised treatment facilities, modern operating theatres and critical care infrastructure.</p>
            </div>
            <p className="mb-4 mt-10 text-[13px] font-extrabold uppercase tracking-[.16em] text-peacock-600">Our healthcare infrastructure includes</p>
            <div className="text-ink">
              <Index cols={1} items={['Advanced CT and diagnostic imaging capabilities', 'Cardiac diagnostic and interventional facilities', 'Robotic-assisted surgical technology', 'Modern laparoscopic surgical systems', 'Specialised operating theatres', 'Critical care and intensive care facilities', 'Neonatal and specialised patient-care infrastructure']} />
            </div>
            <p className={cn(lede, 'mt-8 max-w-[56ch] text-muted')}>Through these investments, we aim to strengthen the diagnostic and treatment capabilities of our hospitals and support the delivery of specialised healthcare.</p>
            <Ctas><Cta to="/facilities">Explore Our Facilities</Cta></Ctas>
          </div>
          <div className="relative bg-gradient-to-br from-[#f7f7f5] to-[#e9eeee]"><SplineKnot className="relative h-[420px] lg:sticky lg:top-0 lg:h-[100svh] lg:max-h-[760px]" /></div>
        </div>
      </section>

      <section aria-label="Facilities" className="bg-white px-2 pb-2 md:px-2">
        <Strip items={[
          { src: img('imaging'), alt: 'A CT scanner (illustrative photo)', label: 'Diagnostic imaging' },
          { src: img('icu'), alt: 'An intensive care unit (illustrative photo)', label: 'Critical care' },
          { src: img('surgery'), alt: 'An operating theatre (illustrative photo)', label: 'Operating theatres' },
        ]} />
      </section>

      {/* 10 · Healthcare initiatives */}
      <section id="initiatives" className={cn('bg-mist', pad, sec)}>
        <div className={wrap}>
          <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
            <div>
              <Kicker>Our healthcare initiatives</Kicker>
              <h2 className={cn(h2, 'max-w-[14ch] text-ink')}>Extending Healthcare Beyond Hospital Walls</h2>
            </div>
            <div className={cn(lede, 'space-y-4 text-muted lg:pt-9')}>
              <p>Our vision for healthcare goes beyond conventional hospital services.</p>
              <p>Through specialised initiatives and patient-focused programmes, Sunrise continues to explore new ways of making healthcare more accessible, personalised and preventive.</p>
            </div>
          </div>
          <div className="mt-14">
            {[
              { t: 'Sunrise Haven', photo: img('gynae/pregnancy'), d: ['A dedicated maternity and women-focused healthcare initiative designed to bring together specialist medical care, maternity services and neonatal support.', 'Sunrise Haven reflects our commitment to supporting women and families through important stages of their healthcare journey.'], cta: 'Discover Sunrise Haven' },
              { t: 'Sunrise Select', photo: img('consult'), d: ['Sunrise Select is an exclusive healthcare membership initiative designed to make selected healthcare services and benefits more accessible to individuals and families.', 'Through membership benefits, we aim to encourage greater engagement with healthcare and make access to eligible services more convenient.'], cta: 'Explore Sunrise Select' },
              { t: 'Corporate Wellness', photo: img('lab'), d: ['We work towards extending healthcare services to organisations through corporate healthcare initiatives, medical assessments and employee wellness programmes.'] },
              { t: 'Preventive Healthcare', photo: img('centres/womens'), d: ['We believe that better healthcare begins with awareness, early evaluation and timely medical attention.', 'Through health campaigns, medical camps and preventive health initiatives, we aim to encourage individuals and communities to take a more proactive approach to their health.'] },
            ].map((it) => (
              <article key={it.t} className="grid gap-6 border-t border-ink/15 py-9 last:border-b lg:grid-cols-[.8fr_1fr_1.2fr] lg:gap-12">
                <div className="ed-zoom overflow-hidden"><img src={it.photo} alt={`${it.t} (illustrative photo)`} loading="lazy" className="aspect-[4/3] w-full object-cover" /></div>
                <h3 className="text-[clamp(2rem,3.8vw,3.4rem)] font-bold leading-[1.15] tracking-[-0.045em] text-ink">{it.t}</h3>
                <div>
                  <div className="max-w-[58ch] space-y-3 text-muted">{it.d.map((t) => <p key={t}>{t}</p>)}</div>
                  {it.cta && <Ctas><Cta to="/about/initiatives">{it.cta}</Cta></Ctas>}
                </div>
              </article>
            ))}
          </div>
          <Ctas><Cta solid to="/about/initiatives">Explore Our Healthcare Initiatives</Cta></Ctas>
        </div>
      </section>

      <Band src={img('kerala')} alt="Kerala backwaters at sunrise (illustrative photo)" label="Six hospitals across Kerala" />

      {/* 11 · Six-hospital network */}
      <section id="network" className={cn('bg-white', pad, sec)}>
        <div className={wrap}>
          <Kicker>Our six-hospital network</Kicker>
          <h2 className={cn(h2, 'max-w-[18ch] text-ink')}>One Group. Six Hospitals. A Shared Commitment to Care.</h2>
          <p className={cn(lede, 'mt-6 max-w-[62ch] text-muted')}>From our founding location in Kochi to our growing presence across Kerala, Sunrise has developed a network of hospitals serving diverse communities.</p>
          <p className="mb-4 mt-12 text-[13px] font-extrabold uppercase tracking-[.16em] text-peacock-600">Our six hospital locations are</p>
          <ul>
            {hospitals.map((h) => (
              <li key={h.id} className="border-t border-ink/15 last:border-b">
                <Link to={`/hospitals/${h.id}`} className="group grid items-baseline gap-2 py-6 md:grid-cols-[1.5fr_1fr_auto] md:gap-8">
                  <span className="text-[clamp(1.9rem,5vw,4.4rem)] font-bold leading-none tracking-[-0.04em] text-ink transition group-hover:text-peacock-600"><span className="block text-[13px] font-extrabold uppercase tracking-[.16em] text-peacock-600 md:hidden">Sunrise Hospital</span>{h.town}</span>
                  <span className="text-[15px] text-muted">Sunrise Hospital, {h.town} · {h.district}</span>
                  <span className="inline-flex items-center gap-2 font-bold text-peacock-600">View hospital <ArrowRight size={18} weight="bold" /></span>
                </Link>
              </li>
            ))}
          </ul>
          <div className={cn(lede, 'mt-10 grid max-w-[1000px] gap-4 text-muted md:grid-cols-2 md:gap-14')}>
            <p>Each hospital contributes to the larger Sunrise network through its medical teams, speciality services and healthcare facilities.</p>
            <p>Our network allows us to bring the Sunrise philosophy and medical expertise closer to the communities we serve.</p>
          </div>
          <Ctas><Cta solid to="/hospitals">Explore All Six Hospitals</Cta></Ctas>
        </div>
      </section>

      {/* 12 · Journey and milestones */}
      <section id="journey" className={cn('bg-mist', pad, sec)}>
        <div className={cn('grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20', wrap)}>
          <div className="lg:sticky lg:top-8 lg:self-start">
            <Kicker>Our journey and milestones</Kicker>
            <h2 className={cn(h2, 'max-w-[14ch] text-ink')}>Every Milestone Is Part of a Bigger Vision</h2>
            <p className={cn(lede, 'mt-6 max-w-[48ch] text-muted')}>Since 2005, Sunrise has continued to evolve through medical advancements, infrastructure development, professional collaboration, and the expansion of its healthcare network.</p>
            <Ctas><Cta to="/about/history">Explore Our Complete Journey</Cta></Ctas>
          </div>
          <ol>
            {([
              ['2005', 'The Beginning', 'Sunrise began its journey in Kochi as a 20-bed hospital with two departments.'],
              ['2006', 'Expanding Diagnostic Capabilities', 'The introduction of advanced diagnostic services marked an important step in strengthening the hospital’s clinical infrastructure.'],
              ['2009', 'Surgical Knowledge Sharing', 'Sunrise hosted a National Hernia Conference, contributing to professional interaction and knowledge-sharing in surgical practice.'],
              ['2013 Onwards', 'Expanding Healthcare Services', 'The organisation continued to strengthen its medical specialities and expand its presence across Kerala.'],
              ['2018–2019', 'Advancing Surgical Capabilities', 'Continued development of minimally invasive surgical techniques, medical education and specialised clinical programmes.'],
              ['2025–2026', 'Strengthening the Healthcare Network', 'Further investment in specialised infrastructure, advanced medical capabilities and healthcare initiatives.'],
            ] as const).map(([y, t, d]) => (
              <li key={y} className="grid gap-2 border-t border-ink/15 py-8 last:border-b md:grid-cols-[200px_1fr] md:gap-8">
                <p className="text-[clamp(1.8rem,3vw,2.6rem)] font-bold leading-none tracking-[-0.04em] text-peacock-600">{y}</p>
                <div>
                  <h3 className="text-xl font-bold leading-[1.15] text-ink">{t}</h3>
                  <p className="mt-2 max-w-[56ch] text-muted">{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 13 · Philosophy */}
      <section id="philosophy" className={cn('bg-sun text-ink', pad, 'py-24 md:py-36')}>
        <div className={wrap}>
          <p className="mb-6 text-[13px] font-extrabold uppercase tracking-[.18em]">Our philosophy</p>
          <h2 className="text-[clamp(3.4rem,13vw,12rem)] font-bold leading-[1.15] tracking-[-0.055em]">Care Beyond Cure</h2>
          <div className="mt-14 grid gap-5 text-lg leading-relaxed text-ink/90 md:grid-cols-2 md:gap-x-14 md:text-xl">
            <p>At Sunrise, we believe that healthcare is about more than treating a medical condition.</p>
            <p>It is about understanding people, supporting families, respecting individual needs, and making every healthcare interaction meaningful.</p>
            <p>Our philosophy, Care Beyond Cure, reflects our commitment to combining clinical expertise with empathy, integrity and responsibility.</p>
            <p>It is the belief that guides our doctors, supports our teams and shapes the way we continue to grow as a healthcare organisation.</p>
          </div>
        </div>
      </section>

      {/* 14 · Closing */}
      <section id="closing" className={cn('on-dark relative overflow-hidden bg-ink text-white', pad, 'py-28 md:py-44')}>
        <img src={img('rooms')} alt="" aria-hidden loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-30" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/30" />
        <div className={cn('relative', wrap)}>
          <h2 className="max-w-[14ch] text-[clamp(3rem,8.4vw,7.6rem)] font-bold leading-[1.15] tracking-[-0.05em]">Building the Future of Healthcare, Together.</h2>
          <div className={cn(lede, 'mt-8 max-w-[62ch] space-y-4 text-white/80 md:text-xl')}>
            <p>From advancing surgical techniques and strengthening medical education to expanding our hospital network and developing new healthcare initiatives, Sunrise continues to move forward with a clear purpose.</p>
            <p>We remain committed to medical excellence, innovation, professional development, and compassionate care.</p>
          </div>
          <p className="mt-8 text-xl font-bold text-sun">Sunrise Group of Hospitals – Care Beyond Cure.</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
            <Cta solid to="/hospitals">Explore Our Hospitals</Cta>
            <Cta dark to="/contact">Connect With Us</Cta>
          </div>
        </div>
      </section>

      </main>
      <ConceptFooter tone="dark" />
      <ConceptMobileBar />
    </>
  )
}
