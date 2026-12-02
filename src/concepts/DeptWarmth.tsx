import { ArrowRight, CalendarPlus, Phone, WhatsappLogo } from '@phosphor-icons/react'
import { Link } from '../router'
import { Accordion } from '../components/ui/accordion'
import { Mark } from '../components/ui/logo'
import { GROUP_PHONE, GROUP_TEL, GROUP_WA, img } from '../content'
import { WarmthHeader } from './Warmth'
import { dept, gp } from './dept-data'
import { ConceptFooter, Shell, useConceptTitle } from './shell'
import { cn } from '../lib/cn'

/** Concept 2 · department page: starts from the woman's situation, shows the team's faces, keeps every block rounded and friendly. */
const H2 = ({ children, className }: { children: string; className?: string }) => <h2 className={cn('max-w-[18ch] text-[clamp(2rem,4vw,3.2rem)] font-bold leading-[1.05] tracking-[-0.03em] text-ink', className)}>{children}</h2>
const tints = ['bg-white', 'bg-peacock-100', 'bg-sun-300/60']

export function DeptWarmth() {
  useConceptTitle('Concept 2 · Department page')
  return (
    <Shell id="warmth" page="department">
      <WarmthHeader />

      <section className="relative overflow-hidden bg-sun px-5 pt-[150px] md:pt-[170px]">
        <Mark className="pointer-events-none absolute -right-10 top-24 h-[520px] opacity-[.18]" />
        <div className="relative mx-auto grid max-w-[1320px] items-end gap-8 lg:grid-cols-[1.1fr_.9fr]">
          <div className="pb-12 md:pb-20">
            <p className="mb-5 inline-flex rounded-full bg-white/60 px-4 py-2 text-[15px] font-extrabold text-ink">Sunrise Hospital, Kochi</p>
            <h1 className="max-w-[14ch] text-[clamp(2.4rem,5.4vw,4.6rem)] font-bold leading-[1] tracking-[-0.035em] text-ink">Women’s health, pregnancy and fertility.</h1>
            <p className="mt-6 max-w-[48ch] text-xl leading-relaxed text-ink/80">{dept.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/book" className="flex h-14 items-center gap-2 rounded-full bg-ink px-7 font-bold text-white hover:bg-ink-2"><CalendarPlus size={20} weight="bold" /> Book an appointment</Link>
              <a href={`tel:${GROUP_TEL}`} className="flex h-14 items-center gap-2 rounded-full bg-white px-7 font-bold text-ink hover:bg-white/80"><Phone size={20} weight="bold" /> {GROUP_PHONE}</a>
            </div>
          </div>
          <img src={gp('hero')} alt="A doctor consulting an expectant mother (illustrative photo)" className="aspect-[3/3.6] w-full max-w-[460px] justify-self-center rounded-t-[999px] rounded-b-[2rem] object-cover lg:justify-self-end" />
        </div>
      </section>

      <section className="px-5 py-16 md:py-24">
        <div className="mx-auto max-w-[1000px] text-center">
          <p className="text-[clamp(1.4rem,2.6vw,2.2rem)] font-bold leading-[1.25] tracking-[-0.015em] text-ink">{dept.quote}</p>
          <p className="mx-auto mt-5 max-w-[60ch] text-lg leading-relaxed text-muted">{dept.about}</p>
        </div>
      </section>

      <section className="bg-mist px-5 py-16 md:py-24">
        <div className="mx-auto max-w-[1320px]">
          <H2>How we can help</H2>
          <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {dept.services.map(([Icon, t, d], i) => (
              <li key={t} className={cn('rounded-[2rem] p-7', tints[i % 3])}>
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-sun text-ink"><Icon size={28} weight="duotone" /></span>
                <h3 className="mt-5 text-2xl font-bold leading-tight text-ink">{t}</h3>
                <p className="mt-2 text-[16px] leading-relaxed text-ink/75">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-5 py-16 md:py-24">
        <div className="mx-auto grid max-w-[1320px] gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
          <div>
            <H2>Things we help with</H2>
            <img src={gp('pregnancy')} alt="A doctor performing an ultrasound scan during antenatal care (illustrative photo)" loading="lazy" className="mt-8 hidden aspect-[3/4] w-full max-w-[380px] rounded-t-[999px] rounded-b-[2rem] object-cover object-[50%_65%] lg:block" />
          </div>
          <div>
            <Accordion items={dept.conditions.map(([q, a]) => ({ q, a }))} />
            <h3 className="mt-12 text-2xl font-bold text-ink">Procedures and treatments</h3>
            <ul className="mt-5 flex flex-wrap gap-2">
              {dept.procedures.map(([t, , to]) => (
                <li key={t}>{to ? <Link to={to} className="inline-flex min-h-11 items-center rounded-full bg-ink px-4 text-[15px] font-bold text-white hover:bg-ink-2">{t}</Link> : <span className="inline-flex min-h-11 items-center rounded-full bg-sun-300/60 px-4 text-[15px] font-bold text-ink">{t}</span>}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-ink px-5 py-16 text-white md:py-24">
        <div className="mx-auto max-w-[1320px]">
          <h2 className="max-w-[16ch] text-[clamp(2rem,4vw,3.2rem)] font-bold leading-[1.05] tracking-[-0.03em]">Meet your care team</h2>
          <ul className="mt-10 grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-5">
            {dept.doctors.map((d) => (
              <li key={d.slug}>
                <Link to={`/doctors/${d.slug}`} className="group block">
                  <img src={img(d.photo!)} alt="" loading="lazy" className="aspect-[3/4] w-full rounded-t-[999px] rounded-b-[1.5rem] bg-white/10 object-cover object-top transition group-hover:brightness-110" />
                  <span className="mt-4 block text-lg font-bold leading-snug">{d.name}</span>
                  <span className="mt-1 line-clamp-2 block text-[15px] text-white/70">{d.area}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-5 py-16 md:py-24">
        <div className="mx-auto max-w-[1320px]">
          <H2>What’s here for you</H2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {dept.why.map(([t, d]) => (
              <li key={t} className="rounded-[2rem] bg-peacock-100 p-7"><h3 className="text-xl font-bold text-ink">{t}</h3><p className="mt-2 text-[16px] leading-relaxed text-ink/75">{d}</p></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-mist px-5 py-16 md:py-24">
        <div className="mx-auto grid max-w-[1320px] gap-10 lg:grid-cols-[.8fr_1.2fr]">
          <H2>Questions women often ask</H2>
          <Accordion items={dept.faqs} />
        </div>
      </section>

      <section className="relative overflow-hidden bg-sun px-5 py-16 md:py-24">
        <Mark className="pointer-events-none absolute -left-16 top-1/2 h-[480px] -translate-y-1/2 -scale-x-100 opacity-[.2]" />
        <div className="relative mx-auto max-w-[900px] text-center">
          <h2 className="text-[clamp(2rem,4.5vw,3.6rem)] font-bold leading-[1.05] tracking-[-0.03em] text-ink">Ready to talk to a specialist?</h2>
          <p className="mx-auto mt-4 max-w-[46ch] text-xl text-ink/80">{dept.closing}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/book" className="flex h-14 items-center gap-2 rounded-full bg-ink px-7 font-bold text-white hover:bg-ink-2"><CalendarPlus size={20} weight="bold" /> Book an appointment <ArrowRight size={18} weight="bold" /></Link>
            <a href={GROUP_WA} className="flex h-14 items-center gap-2 rounded-full bg-white px-7 font-bold text-ink hover:bg-white/80"><WhatsappLogo size={20} weight="bold" /> WhatsApp us</a>
          </div>
        </div>
      </section>
      <ConceptFooter tone="dark" />
    </Shell>
  )
}
