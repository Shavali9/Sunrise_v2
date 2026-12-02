import { ArrowRight, ArrowUpRight, CalendarPlus, Phone } from '@phosphor-icons/react'
import { Link } from '../router'
import { Accordion } from '../components/ui/accordion'
import { GROUP_PHONE, GROUP_TEL, img } from '../content'
import { EditorialHeader } from './Editorial'
import { dept, gp } from './dept-data'
import { ConceptFooter, Shell, useConceptTitle } from './shell'

/** Concept 3 · department page: one idea per screen, large type, the specialists given portrait space, long lists set as typographic indexes. */
const Kicker = ({ children, dark }: { children: string; dark?: boolean }) => <p className={`mb-5 text-[13px] font-extrabold uppercase tracking-[.18em] ${dark ? 'text-sun' : 'text-peacock-600'}`}>{children}</p>
const H2 = ({ children, dark }: { children: string; dark?: boolean }) => <h2 className={`max-w-[18ch] text-[clamp(2.2rem,5vw,4.2rem)] font-bold leading-[1] tracking-[-0.035em] ${dark ? 'text-white' : 'text-ink'}`}>{children}</h2>

export function DeptEditorial() {
  useConceptTitle('Concept 3 · Department page')
  return (
    <Shell id="editorial" page="department">
      <EditorialHeader />

      <section className="on-dark relative flex min-h-[min(88svh,780px)] flex-col justify-end overflow-hidden bg-ink px-5 pb-12 pt-40 text-white md:px-10 md:pb-16">
        <img src={gp('hero')} alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover opacity-50" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/65 to-ink/20" />
        <div className="relative mx-auto w-full max-w-[1440px]">
          <p className="mb-5 text-[13px] font-extrabold uppercase tracking-[.18em] text-sun">Department · Sunrise Hospital, Kochi</p>
          <h1 className="max-w-[14ch] text-[clamp(2.8rem,8vw,7rem)] font-bold leading-[.93] tracking-[-0.045em]">{dept.short}.</h1>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/book" className="flex h-14 items-center gap-2 rounded-full bg-sun px-8 font-bold text-ink hover:bg-sun-300"><CalendarPlus size={20} weight="bold" /> Book appointment</Link>
            <a href={`tel:${GROUP_TEL}`} className="flex h-14 items-center gap-2 rounded-full px-8 font-bold ring-2 ring-white/40 hover:ring-white"><Phone size={20} weight="bold" /> {GROUP_PHONE}</a>
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-[1100px]">
          <p className="text-[clamp(1.6rem,3.4vw,2.8rem)] font-bold leading-[1.15] tracking-[-0.025em] text-ink">{dept.intro}</p>
          <p className="mt-8 max-w-[62ch] text-lg leading-relaxed text-muted">{dept.about}</p>
        </div>
      </section>

      <section className="bg-mist px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-[1440px]">
          <Kicker>Services</Kicker>
          <H2>Care across every stage of life.</H2>
          <ul className="mt-12">
            {dept.services.map(([, t, d]) => (
              <li key={t} className="grid gap-3 border-t border-ink/15 py-8 last:border-b md:grid-cols-[1fr_1fr] md:gap-16">
                <h3 className="text-[clamp(1.5rem,2.8vw,2.4rem)] font-bold leading-tight tracking-[-0.02em] text-ink">{t}</h3>
                <p className="max-w-[52ch] text-lg leading-relaxed text-muted">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
          <div>
            <Kicker>Conditions</Kicker>
            <H2>What we diagnose and treat.</H2>
            <img src={gp('pregnancy')} alt="A doctor performing an ultrasound scan during antenatal care (illustrative photo)" loading="lazy" className="mt-10 hidden aspect-[4/3] w-full object-cover object-[50%_65%] lg:block" />
          </div>
          <Accordion items={dept.conditions.map(([q, a]) => ({ q, a }))} />
        </div>
      </section>

      <section className="on-dark bg-ink px-5 py-20 text-white md:px-10 md:py-28">
        <div className="mx-auto max-w-[1440px]">
          <Kicker dark>Procedures</Kicker>
          <H2 dark>Twelve procedures, one department.</H2>
          <ul className="mt-12 grid gap-x-16 md:grid-cols-2">
            {dept.procedures.map(([t, d, to]) => (
              <li key={t} className="border-t border-white/20 py-5">
                <h3 className="text-xl font-bold leading-snug">{to ? <Link to={to} className="inline-flex items-center gap-2 hover:text-sun">{t} <ArrowUpRight size={18} weight="bold" /></Link> : t}</h3>
                <p className="mt-1 max-w-[48ch] text-[15px] leading-relaxed text-white/65">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-[1440px]">
          <Kicker>Specialists</Kicker>
          <H2>The team behind the department.</H2>
          <ul className="mt-12 flex snap-x gap-6 overflow-x-auto pb-4">
            {dept.doctors.map((d) => (
              <li key={d.slug} className="w-[72vw] max-w-[340px] shrink-0 snap-start">
                <Link to={`/doctors/${d.slug}`} className="group block">
                  <img src={img(d.photo!)} alt="" loading="lazy" className="aspect-[4/5] w-full bg-mist object-cover object-top transition duration-700 group-hover:scale-[1.02] motion-reduce:group-hover:scale-100" />
                  <h3 className="mt-5 text-2xl font-bold leading-tight tracking-[-0.015em] text-ink group-hover:underline decoration-sun decoration-4 underline-offset-8">{d.name}</h3>
                  <p className="mt-1 line-clamp-2 text-[15px] text-muted">{d.area}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-mist px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-[1440px]">
          <Kicker>Facilities</Kicker>
          <H2>Built around the work.</H2>
          <ul className="mt-12">
            {dept.facilities.map(([, t, d]) => (
              <li key={t} className="grid gap-2 border-t border-ink/15 py-6 last:border-b md:grid-cols-[1.2fr_1fr] md:gap-16">
                <h3 className="text-[clamp(1.3rem,2.2vw,1.9rem)] font-bold leading-tight tracking-[-0.015em] text-ink">{t}</h3>
                <p className="text-[16px] leading-relaxed text-muted">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <div><Kicker>Questions</Kicker><H2>Answered plainly.</H2></div>
          <Accordion items={dept.faqs} />
        </div>
      </section>

      <section className="on-dark bg-ink px-5 py-20 text-white md:px-10 md:py-28">
        <div className="mx-auto max-w-[1440px]">
          <h2 className="max-w-[16ch] text-[clamp(2.4rem,6.5vw,5.6rem)] font-bold leading-[.95] tracking-[-0.045em]">Speak to a specialist.</h2>
          <p className="mt-6 max-w-[50ch] text-lg text-white/70">{dept.closing}</p>
          <Link to="/book" className="mt-10 inline-flex h-14 items-center gap-2 rounded-full bg-sun px-8 font-bold text-ink hover:bg-sun-300">Book appointment <ArrowRight size={18} weight="bold" /></Link>
        </div>
      </section>
      <ConceptFooter tone="dark" />
    </Shell>
  )
}
