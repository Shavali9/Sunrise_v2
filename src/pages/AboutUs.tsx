import type { ReactNode } from 'react'
import { ArrowRight, Check, Eye, Handshake, Heart, HeartStraight, Lightbulb, Scales, Stethoscope, Target, UsersThree } from '@phosphor-icons/react'
import { Page, PageHero } from '../components/page'
import { LinkButton } from '../components/ui/button'
import { Eyebrow, Reveal } from '../components/ui/reveal'
import { Spotlight } from '../components/ui/spotlight'
import { Mark } from '../components/ui/logo'
import { Block, Ctas, Head } from '../sections/Corporate'
import { cn } from '../lib/cn'

/**
 * /about — "About Us" page, from the client content PDF "Pages – Kochi Hospital".
 * Copy is the client's, verbatim; only the layout is ours.
 */

const h2 = 'text-[clamp(2rem,4.6vw,3.8rem)] font-semibold leading-[1.02] tracking-[-0.035em]'
const lede = 'text-lg leading-relaxed'
const photo = (name: string) => `${import.meta.env.BASE_URL}images/about/${name}.jpg`

const values: [typeof Heart, string, string][] = [
  [Heart, 'Compassion', 'We treat every patient and family with empathy, kindness and respect, recognising the emotional and physical challenges that accompany illness.'],
  [Stethoscope, 'Clinical Excellence', 'We strive to maintain high standards of medical practice through skilled professionals, evidence-based treatment and continuous improvement.'],
  [Scales, 'Integrity', 'We believe in ethical medical practices, honest communication and transparency in every aspect of patient care.'],
  [Lightbulb, 'Innovation', 'We embrace medical advancements and modern technologies that can support better diagnosis, treatment and patient outcomes.'],
  [Handshake, 'Collaboration', 'We encourage teamwork and coordination among doctors, nurses, technicians and other healthcare professionals to deliver integrated patient care.'],
  [UsersThree, 'Patient-Centred Care', 'We place patients at the heart of our decisions, respecting their needs, preferences and individual healthcare journeys.'],
]

const expertise = ['Obstetrics, Gynaecology and Infertility', 'General and Minimally Invasive Surgery', 'Laparoscopic and Robotic Surgery', 'Orthopaedics and Joint Replacement', 'Cardiology and Cardiothoracic Surgery', 'Neurology and Neurosurgery', 'Urology', 'Gastroenterology', 'Medical and Surgical Oncology', 'Paediatrics and Neonatology', 'ENT', 'Plastic and Reconstructive Surgery', 'Critical Care and Emergency Medicine', 'Radiology and Diagnostic Services']

const tech: [string, string][] = [
  ['Advanced Surgical Facilities', 'Modern operating theatres and specialised surgical infrastructure support a range of routine and complex surgical procedures.'],
  ['Minimally Invasive and Robotic Surgery', 'Our surgical teams offer advanced minimally invasive approaches, including laparoscopic and robotic-assisted procedures for suitable patients.'],
  ['Advanced Diagnostic Imaging', 'Modern imaging and diagnostic technologies support the evaluation and management of a wide range of medical conditions.'],
  ['Critical Care and Emergency Support', 'Dedicated critical care facilities and emergency services support patients who require immediate medical attention and close monitoring.'],
  ['Specialised Treatment Facilities', 'Our hospitals offer specialised facilities and treatment services across multiple medical departments, supported by trained healthcare professionals.'],
]

const milestones: [string, string][] = [
  ['2005', 'Sunrise Hospital began operations in Kochi as a 20-bed hospital with two departments.'],
  ['2006', 'Diagnostic capabilities expanded with the introduction of CT scanning facilities.'],
  ['2009', 'Sunrise hosted a National Hernia Conference, contributing to professional knowledge-sharing in surgical care.'],
  ['2013 onwards', 'The organisation continued expanding its hospital presence and speciality services across Kerala.'],
  ['2018–2019', 'Further developments in minimally invasive surgical techniques, medical education and specialist programmes.'],
  ['2025', 'Newer infrastructure and specialised facilities, including a Cath Lab, strengthened the group’s healthcare capabilities.'],
  ['2026', 'Sunrise continued its focus on advanced medical practice, specialist services and international medical education initiatives.'],
]

const places = ['Kochi', 'Kozhikode', 'Erattupetta', 'Changaramkulam', 'Kulanada', 'Kanhangad', 'Kasaragod']

const commitments = ['Access to experienced specialist doctors.', 'Clear communication about diagnosis and treatment options.', 'Coordinated care across relevant medical departments.', 'Modern diagnostic and treatment facilities.', 'Respect for patient privacy, dignity and individual needs.', 'Guidance through consultation, treatment and follow-up.']

function Body({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn(lede, 'space-y-4 text-muted', className)}>{children}</div>
}

export function AboutUsPage() {
  return (
    <Page title="About us">
      {/* 1 · Hero */}
      <PageHero
        eyebrow="About us"
        title="Where Medical Excellence Meets Care and Compassion"
        intro="At Sunrise Group of Hospitals, we believe that healthcare is about more than treating an illness. It is about understanding people, restoring confidence and supporting every individual through their journey towards better health."
        crumbs={[{ label: 'About us' }]}
      >
        <LinkButton href="#/book" size="lg">Book an Appointment <ArrowRight size={18} weight="bold" /></LinkButton>
        <LinkButton href="#/hospitals" size="lg" variant="ghost">Explore Our Hospitals</LinkButton>
      </PageHero>

      {/* 2 · Introduction */}
      <section className="border-b border-line bg-white px-5 py-16 md:py-24">
        <div className="mx-auto grid max-w-[1320px] items-center gap-10 lg:grid-cols-[1.1fr_.9fr]">
          <Reveal>
            <p className="text-[clamp(1.4rem,2.6vw,2.1rem)] font-semibold leading-[1.3] tracking-[-0.02em] text-ink">Founded in 2005, Sunrise has grown from a hospital in Kochi into a multi-speciality healthcare network serving communities across Kerala and beyond.</p>
            <p className={cn(lede, 'mt-5 max-w-[60ch] text-muted')}>With experienced medical professionals, advanced healthcare facilities and a commitment to compassionate service, we continue to make quality healthcare more accessible to people who need it.</p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-sun to-chrome p-8 text-ink md:p-10">
              <Mark className="pointer-events-none absolute -right-6 top-1/2 h-[140%] -translate-y-1/2 opacity-30" variant="white" />
              <p className="relative text-sm font-extrabold uppercase tracking-[.14em]">Our philosophy is simple</p>
              <p className="relative mt-2 font-display text-[clamp(2.2rem,4.4vw,3.4rem)] font-semibold leading-none tracking-[-0.04em]">Care Beyond Cure.</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3 · Our story */}
      <Block id="story">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr]">
          <Reveal>
            <img src={photo('about-1')} alt="Sunrise doctors and care team" loading="lazy" className="aspect-[4/5] w-full rounded-[32px] object-cover" />
          </Reveal>
          <Reveal delay={0.1}>
            <Eyebrow>Our story</Eyebrow>
            <h2 className={cn(h2, 'text-ink')}>A Journey of Care Since 2005</h2>
            <Body className="mt-6">
              <p>Sunrise Group of Hospitals was founded in 2005 by Dr. Hafeez Rahman Padiyath and Mrs. Parveen Hafeez with a vision to make quality healthcare accessible through clinical expertise, innovation and compassionate patient care.</p>
              <p>What began as a 20-bed hospital with two departments has evolved into a multi-speciality healthcare network with a growing presence across Kerala.</p>
              <p>Over the years, Sunrise has expanded its medical specialities, strengthened its surgical capabilities and invested in advanced diagnostic and treatment technologies. From minimally invasive surgeries and complex procedures to comprehensive speciality care, our journey has been shaped by continuous learning, medical innovation and the trust of our patients.</p>
              <p>Today, we remain committed to the same founding belief: <strong className="text-ink">every patient deserves expert medical attention, dignity, transparency and genuine care.</strong></p>
            </Body>
          </Reveal>
        </div>
      </Block>

      {/* 4 · Philosophy */}
      <section className="on-dark relative isolate overflow-hidden bg-ink px-5 py-24 text-white md:py-36">
        <div aria-hidden className="grain absolute inset-0" />
        <div aria-hidden className="absolute -bottom-[30vw] left-1/2 h-[70vw] w-[70vw] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(247,166,0,.35),transparent_65%)]" />
        <Mark className="pointer-events-none absolute -left-10 top-1/2 h-[90%] -translate-y-1/2 -scale-x-100 opacity-[.08]" />
        <div className="relative mx-auto max-w-[980px] text-center">
          <Reveal>
            <Eyebrow dark>The Sunrise philosophy</Eyebrow>
            <h2 className="text-[clamp(2.8rem,8vw,6.5rem)] font-semibold leading-[.95] tracking-[-0.045em]">Care <span className="bg-gradient-to-b from-sun to-chrome bg-clip-text text-transparent">Beyond</span> Cure</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mx-auto mt-10 max-w-[60ch] space-y-5 text-xl leading-relaxed text-white/80">
              <p>At Sunrise, we believe that successful healthcare extends beyond diagnosis and treatment.</p>
              <p>Every patient has a unique story, individual needs and personal concerns. We recognise the importance of listening, explaining treatment options clearly and providing the right support at every stage of care.</p>
              <p>Our approach brings together medical expertise, modern technology and human compassion to create a healthcare experience centred on the patient.</p>
              <p>From the first consultation to treatment, recovery and follow-up, we strive to make every interaction reassuring, respectful and meaningful.</p>
            </div>
            <p className="mt-10 font-display text-[clamp(1.4rem,2.6vw,2rem)] font-semibold text-sun">Because we don’t just treat medical conditions. We care for people.</p>
          </Reveal>
        </div>
      </section>

      {/* 5 · Mission and vision */}
      <Block id="mission" tone="white">
        <div className="grid gap-4 md:grid-cols-2">
          {([[Target, 'Our Mission', 'To provide patient-focused, ethical and high-quality healthcare through medical expertise, advanced technology and compassionate service.'], [Eye, 'Our Vision', 'To be a beacon of world-class healthcare, delivering clinical excellence with empathy and redefining healing through our commitment to Care Beyond Cure.']] as const).map(([Icon, t, d], i) => (
            <Reveal key={t} delay={i * 0.08} className="h-full">
              <Spotlight className="h-full rounded-[28px] bg-mist p-8 ring-1 ring-line md:p-12">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-sun text-ink"><Icon size={28} weight="bold" /></span>
                <h2 className="mt-6 text-3xl font-semibold tracking-[-0.03em] text-ink">{t}</h2>
                <p className="mt-3 text-xl leading-relaxed text-muted">{d}</p>
              </Spotlight>
            </Reveal>
          ))}
        </div>
      </Block>

      {/* 6 · Core values */}
      <Block id="values">
        <Head eyebrow="What guides us" title="Our Core Values" />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {values.map(([Icon, t, d], i) => (
            <Reveal key={t} delay={(i % 3) * 0.06} className="h-full">
              <li className="group h-full rounded-[24px] bg-white p-7 ring-1 ring-line transition-shadow hover:shadow-[0_18px_40px_-24px_rgba(6,42,51,.35)]">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-sun/25 text-peacock-600 transition-colors group-hover:bg-sun group-hover:text-ink"><Icon size={26} weight="duotone" /></span>
                <h3 className="mt-5 text-xl font-extrabold text-ink">{t}</h3>
                <p className="mt-2 text-muted">{d}</p>
              </li>
            </Reveal>
          ))}
        </ul>
      </Block>

      {/* 7 · Multi-speciality */}
      <Block id="specialities" tone="white">
        <div className="grid gap-12 lg:grid-cols-[.9fr_1.1fr]">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <Eyebrow>Our departments</Eyebrow>
            <h2 className={cn(h2, 'text-ink')}>Comprehensive Multi-Speciality Healthcare</h2>
            <Body className="mt-5">
              <p>Sunrise brings together a wide range of medical specialities to address diverse healthcare needs under one healthcare network.</p>
              <p>Our departments combine specialist knowledge, diagnostic support and treatment facilities to provide coordinated care across different stages of life and health.</p>
              <p>Our multidisciplinary approach helps patients access appropriate specialist consultations, investigations and treatment within the Sunrise healthcare network.</p>
            </Body>
            <Ctas items={[['Explore Our Departments', '/departments']]} />
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mb-4 font-extrabold text-ink">Our areas of medical expertise include:</p>
            <ul className="flex flex-wrap gap-2.5">
              {expertise.map((e) => (
                <li key={e} className="rounded-full bg-mist px-4 py-2.5 text-[15px] font-bold text-ink ring-1 ring-line">{e}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Block>

      {/* 8 · Technology */}
      <section className="on-dark relative overflow-hidden bg-ink px-5 py-20 text-white md:py-28">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(60%_90%_at_100%_0%,rgba(247,166,0,.2),transparent_60%)]" />
        <div className="relative mx-auto max-w-[1320px]">
          <Head dark eyebrow="Facilities and capabilities" title="Advanced Technology. Experienced Medical Teams.">
            <div className="mt-5 max-w-[62ch] space-y-3 text-lg leading-relaxed text-white/80">
              <p>Modern healthcare requires the right combination of medical expertise, technology and clinical infrastructure.</p>
              <p>At Sunrise, we continue to invest in advanced medical equipment and specialised facilities to support accurate diagnosis, effective treatment planning and patient care.</p>
            </div>
          </Head>
          <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {tech.map(([t, d], i) => (
              <Reveal key={t} delay={(i % 3) * 0.06} className="h-full">
                <li className="h-full rounded-[24px] bg-white/[.07] p-7 ring-1 ring-white/15">
                  <span className="font-display text-sm font-semibold text-sun">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="mt-2 text-xl font-extrabold">{t}</h3>
                  <p className="mt-2 text-white/75">{d}</p>
                </li>
              </Reveal>
            ))}
          </ul>
          <p className="mt-8 max-w-[70ch] text-white/70">The choice of technology and treatment approach is guided by each patient’s medical condition and the treating specialist’s assessment.</p>
        </div>
      </section>

      {/* 9 · Leadership */}
      <Block id="leadership">
        <Head eyebrow="Leadership" title="Leadership That Inspires Healthcare Excellence">
          <p className={cn(lede, 'mt-5 text-muted')}>Sunrise’s journey has been shaped by the vision, leadership and commitment of its founders and medical professionals.</p>
        </Head>
        <div className="grid gap-6 md:grid-cols-2">
          {[
            ['team-hafeez', 'Dr. Hafeez Rahman Padiyath', 'Founding Chairman | Chief Gynaecologist and Laparoscopic Surgeon', ['Dr. Hafeez Rahman Padiyath founded Sunrise with a vision to advance minimally invasive surgery and deliver quality healthcare with compassion.', 'With extensive experience in laparoscopic surgery, he has contributed to surgical practice, medical education and the development of advanced minimally invasive procedures. His work has also involved training surgeons and sharing surgical knowledge with medical professionals across different countries.']],
            ['team-parveen', 'Mrs. Parveen Hafeez', 'Managing Director, Sunrise Group of Hospitals', ['As Managing Director, Mrs. Parveen Hafeez contributes to the strategic development and growth of Sunrise, supporting the organisation’s commitment to accessible, quality healthcare.']],
          ].map(([img, name, role, paras], i) => (
            <Reveal key={name as string} delay={i * 0.08} className="h-full">
              <article className="flex h-full flex-col overflow-hidden rounded-[28px] bg-white ring-1 ring-line">
                <img src={photo(img as string)} alt={name as string} loading="lazy" className="aspect-[4/3] w-full object-cover object-top" />
                <div className="flex flex-1 flex-col p-7 md:p-9">
                  <h3 className="text-2xl font-semibold tracking-[-0.02em] text-ink">{name as string}</h3>
                  <p className="mt-1 font-bold text-peacock-600">{role as string}</p>
                  <div className="mt-4 space-y-3 text-muted">{(paras as string[]).map((p) => <p key={p}>{p}</p>)}</div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <Ctas items={[['Meet Our Leadership Team', '/about/leadership']]} />
      </Block>

      {/* 10 · Milestones */}
      <Block id="milestones" tone="white">
        <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <Eyebrow>Our journey and milestones</Eyebrow>
            <h2 className={cn(h2, 'text-ink')}>Our Journey and Milestones</h2>
            <p className={cn(lede, 'mt-5 text-muted')}>Every milestone in the history of Sunrise represents progress in healthcare delivery, medical innovation and our commitment to patients.</p>
            <p className={cn(lede, 'mt-3 text-muted')}>Our journey continues as we work towards making advanced and compassionate healthcare accessible to more people.</p>
            <Ctas items={[['Explore Our Complete Journey', '/about/history']]} />
          </Reveal>
          <ol className="relative space-y-4 border-l-2 border-sun/60 pl-8">
            {milestones.map(([y, d], i) => (
              <Reveal key={y} delay={i * 0.03}>
                <li className="relative rounded-[24px] bg-mist p-6 ring-1 ring-line">
                  <span aria-hidden className="absolute -left-[41px] top-7 h-4 w-4 rounded-full border-[3px] border-white bg-chrome" />
                  <p className="font-display text-3xl font-semibold tracking-[-0.03em] text-peacock-600">{y}</p>
                  <p className="mt-2 text-muted">{d}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </Block>

      {/* 11 · Network */}
      <Block id="network">
        <div className="grid items-start gap-12 lg:grid-cols-2">
          <Reveal>
            <Eyebrow>Our hospitals</Eyebrow>
            <h2 className={cn(h2, 'text-ink')}>A Healthcare Network Serving Communities Across Kerala</h2>
            <Body className="mt-5">
              <p>Sunrise Group of Hospitals has expanded its presence across Kerala to bring specialist healthcare closer to the communities we serve.</p>
              <p>Each location serves its community through medical specialities, experienced healthcare professionals and facilities suited to its services.</p>
              <p>Patients can explore individual hospital locations to find relevant departments, doctors, facilities and appointment information.</p>
            </Body>
            <Ctas items={[['Find a Sunrise Hospital Near You', '/hospitals']]} />
          </Reveal>
          <Reveal delay={0.1}>
            <div className="rounded-[28px] bg-white p-7 ring-1 ring-line md:p-9">
              <p className="font-extrabold text-ink">Our hospitals are located in:</p>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {places.map((p) => (
                  <li key={p} className="flex items-center gap-3 rounded-2xl bg-mist px-4 py-3 font-bold text-ink">
                    <HeartStraight size={18} weight="fill" className="text-chrome" aria-hidden /> {p}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Block>

      {/* 12 · Commitment */}
      <Block id="commitment" tone="white">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1fr]">
          <Reveal>
            <Eyebrow>Our commitment</Eyebrow>
            <h2 className={cn(h2, 'text-ink')}>Our Commitment to Every Patient</h2>
            <Body className="mt-5">
              <p>We understand that visiting a hospital can be an important and sometimes difficult moment for patients and their families.</p>
              <p>That is why we strive to make healthcare more approachable through:</p>
            </Body>
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="space-y-3">
              {commitments.map((c) => (
                <li key={c} className="flex items-start gap-3 rounded-2xl bg-mist p-4 ring-1 ring-line">
                  <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-sun text-ink"><Check size={16} weight="bold" /></span>
                  <span className="font-semibold text-ink">{c}</span>
                </li>
              ))}
            </ul>
            <p className={cn(lede, 'mt-6 text-muted')}>Our commitment is to make every patient feel heard, respected and supported throughout their healthcare journey.</p>
          </Reveal>
        </div>
      </Block>

      {/* 13 · Trust and closing CTA */}
      <section className="relative overflow-hidden bg-gradient-to-br from-sun to-chrome px-5 py-24 text-ink md:py-32">
        <Mark className="pointer-events-none absolute -right-8 top-1/2 h-[140%] -translate-y-1/2 opacity-30" variant="white" />
        <div className="relative mx-auto max-w-[1100px]">
          <Reveal>
            <p className="text-sm font-extrabold uppercase tracking-[.14em]">The trust behind every healthcare journey</p>
            <h2 className="mt-3 max-w-[18ch] text-[clamp(2.4rem,6vw,5rem)] font-semibold leading-[1] tracking-[-0.04em]">Your Health Matters. We Are Here to Care.</h2>
            <div className="mt-8 max-w-[62ch] space-y-4 text-xl font-semibold leading-relaxed text-ink/85">
              <p>For more than two decades, patients and families have placed their trust in Sunrise. We value that trust and continue to work towards earning it through responsible medical practice, continuous improvement and compassionate care.</p>
              <p>Whether you are seeking a specialist consultation, diagnostic evaluation, surgical treatment or preventive healthcare, our teams are here to help you take the next step.</p>
              <p>Discover the right medical speciality, meet our doctors or find the Sunrise Hospital closest to you.</p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <LinkButton href="#/book" size="lg" variant="ink">Book an Appointment <ArrowRight size={18} weight="bold" /></LinkButton>
              <LinkButton href="#/doctors" size="lg" variant="outline">Find a Doctor</LinkButton>
              <LinkButton href="#/hospitals" size="lg" variant="outline">Explore Our Hospitals</LinkButton>
            </div>
          </Reveal>
        </div>
      </section>
    </Page>
  )
}
