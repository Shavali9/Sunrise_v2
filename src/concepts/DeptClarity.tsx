import { ArrowRight, CalendarPlus, CaretRight, Check, Phone, WhatsappLogo } from '@phosphor-icons/react'
import { Link } from '../router'
import { Accordion } from '../components/ui/accordion'
import { GROUP_PHONE, GROUP_TEL, GROUP_WA, img } from '../content'
import { ClarityHeader } from './Clarity'
import { dept, gp } from './dept-data'
import { Shell, ConceptFooter, useConceptTitle } from './shell'

/** Concept 1 · department page: a calm reference page. Sticky "On this page" list on the left, content in the middle, a booking rail on the right. */
const toc: [string, string][] = [['overview', 'Overview'], ['services', 'Services'], ['conditions', 'Conditions we treat'], ['procedures', 'Procedures'], ['doctors', 'Our doctors'], ['facilities', 'Facilities'], ['faq', 'Questions']]
const jump = (id: string) => (e: React.MouseEvent) => { e.preventDefault(); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }
const H2 = ({ id, children }: { id: string; children: string }) => <h2 id={id} className="scroll-mt-32 text-[clamp(1.5rem,2.6vw,2rem)] font-bold tracking-[-0.015em] text-ink">{children}</h2>

export function DeptClarity() {
  useConceptTitle('Concept 1 · Department page')
  return (
    <Shell id="clarity" page="department">
      <ClarityHeader />
      <section className="bg-mist px-5 pb-10 pt-8">
        <div className="mx-auto max-w-[1320px]">
          <nav aria-label="Breadcrumb"><ol className="flex flex-wrap items-center gap-1 text-sm font-bold text-muted">
            <li><Link to="/concepts/clarity" className="hover:underline">Home</Link></li><CaretRight size={12} weight="bold" aria-hidden />
            <li><Link to="/specialities" className="hover:underline">Departments</Link></li><CaretRight size={12} weight="bold" aria-hidden />
            <li aria-current="page" className="text-ink">{dept.short}</li>
          </ol></nav>
          <div className="mt-6 grid items-center gap-8 lg:grid-cols-[1.2fr_.8fr]">
            <div>
              <p className="text-[15px] font-extrabold text-peacock-600">Department at Sunrise Hospital, Kochi</p>
              <h1 className="mt-2 max-w-[18ch] text-[clamp(2.2rem,4.6vw,3.6rem)] font-bold leading-[1.04] tracking-[-0.025em] text-ink">{dept.name}</h1>
              <p className="mt-4 max-w-[58ch] text-lg leading-relaxed text-muted">{dept.intro}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link to="/book" className="flex h-14 items-center gap-2 rounded-full bg-sun px-7 font-bold text-ink hover:bg-sun-300"><CalendarPlus size={20} weight="bold" /> Book an appointment</Link>
                <a href={`tel:${GROUP_TEL}`} className="flex h-14 items-center gap-2 rounded-full bg-white px-7 font-bold text-ink ring-1 ring-line hover:ring-peacock-600"><Phone size={20} weight="bold" /> {GROUP_PHONE}</a>
              </div>
            </div>
            <img src={gp('hero')} alt="A doctor consulting an expectant mother (illustrative photo)" className="aspect-[4/3] w-full rounded-3xl object-cover" />
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-[1320px] gap-10 px-5 py-12 lg:grid-cols-[210px_minmax(0,1fr)_300px] lg:gap-12 lg:py-16">
        <nav aria-label="On this page" className="hidden lg:block">
          <ul className="sticky top-28 border-l-2 border-line">
            {toc.map(([id, l]) => <li key={id}><a href={`#${id}`} onClick={jump(id)} className="-ml-[2px] block min-h-11 border-l-2 border-transparent py-2.5 pl-4 text-[15px] font-bold text-ink/70 hover:border-peacock-600 hover:text-peacock-600">{l}</a></li>)}
          </ul>
        </nav>

        <div className="min-w-0 space-y-16">
          <section aria-labelledby="overview">
            <H2 id="overview">Overview</H2>
            <p className="mt-4 max-w-[68ch] text-lg leading-relaxed text-muted">{dept.about}</p>
            <p className="mt-4 rounded-2xl bg-peacock-100 p-5 text-lg font-bold leading-snug text-ink">{dept.quote}</p>
          </section>

          <section aria-labelledby="services">
            <H2 id="services">Services</H2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {dept.services.map(([Icon, t, d]) => (
                <li key={t} className="rounded-2xl bg-white p-5 ring-1 ring-line">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-peacock-100 text-peacock-600"><Icon size={24} weight="duotone" /></span>
                  <h3 className="mt-3 text-lg font-extrabold text-ink">{t}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-muted">{d}</p>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="conditions">
            <H2 id="conditions">Conditions we treat</H2>
            <div className="mt-4"><Accordion items={dept.conditions.map(([q, a]) => ({ q, a }))} /></div>
          </section>

          <section aria-labelledby="procedures">
            <H2 id="procedures">Procedures</H2>
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {dept.procedures.map(([t, d, to]) => (
                <li key={t} className="grid gap-1 py-4 sm:grid-cols-[1fr_1.4fr] sm:gap-6">
                  <h3 className="font-extrabold text-ink">{to ? <Link to={to} className="text-peacock-600 hover:underline">{t}</Link> : t}</h3>
                  <p className="text-[15px] leading-relaxed text-muted">{d}</p>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="doctors">
            <H2 id="doctors">Our doctors</H2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {dept.doctors.map((d) => (
                <li key={d.slug} className="flex gap-4 rounded-2xl bg-white p-4 ring-1 ring-line">
                  <img src={img(d.photo!)} alt="" loading="lazy" className="h-20 w-20 shrink-0 rounded-xl bg-mist object-cover object-top" />
                  <div className="min-w-0">
                    <h3 className="font-extrabold leading-snug text-ink">{d.name}</h3>
                    <p className="mt-0.5 line-clamp-2 text-sm text-muted">{d.area}</p>
                    <Link to={`/doctors/${d.slug}`} className="mt-2 inline-flex min-h-9 items-center gap-1 text-sm font-bold text-peacock-600 hover:underline">View profile <ArrowRight size={14} weight="bold" /></Link>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="facilities">
            <H2 id="facilities">Facilities</H2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {dept.facilities.map(([Icon, t, d]) => (
                <li key={t} className="flex gap-4 rounded-2xl bg-mist p-5">
                  <span className="mt-0.5 text-peacock-600"><Icon size={26} weight="duotone" /></span>
                  <div><h3 className="font-extrabold text-ink">{t}</h3><p className="mt-1 text-[15px] leading-relaxed text-muted">{d}</p></div>
                </li>
              ))}
            </ul>
            <ul className="mt-6 grid gap-2 sm:grid-cols-2">
              {dept.why.map(([t]) => <li key={t} className="flex items-center gap-2 text-[15px] font-bold text-ink"><Check size={18} weight="bold" className="text-peacock-600" /> {t}</li>)}
            </ul>
          </section>

          <section aria-labelledby="faq">
            <H2 id="faq">Questions people ask</H2>
            <div className="mt-4"><Accordion items={dept.faqs} /></div>
            <p className="mt-6 text-muted">{dept.closing}</p>
          </section>
        </div>

        <aside aria-label="Book" className="lg:block">
          <div className="sticky top-28 space-y-3">
            <div className="rounded-2xl bg-white p-5 ring-1 ring-line">
              <h2 className="text-lg font-extrabold text-ink">Book a visit</h2>
              <p className="mt-1 text-[15px] text-muted">Sunrise Hospital, Kochi. OPD Mon–Sat.</p>
              <Link to="/book" className="mt-4 flex h-12 items-center justify-center gap-2 rounded-full bg-sun font-bold text-ink hover:bg-sun-300"><CalendarPlus size={18} weight="bold" /> Book appointment</Link>
              <a href={`tel:${GROUP_TEL}`} className="mt-2 flex h-12 items-center justify-center gap-2 rounded-full font-bold text-ink ring-1 ring-line hover:ring-peacock-600"><Phone size={18} weight="bold" /> {GROUP_PHONE}</a>
              <a href={GROUP_WA} className="mt-2 flex h-12 items-center justify-center gap-2 rounded-full font-bold text-ink ring-1 ring-line hover:ring-peacock-600"><WhatsappLogo size={18} weight="bold" /> WhatsApp</a>
            </div>
          </div>
        </aside>
      </div>
      <ConceptFooter tone="light" />
    </Shell>
  )
}
