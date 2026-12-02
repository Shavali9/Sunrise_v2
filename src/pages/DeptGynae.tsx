import type { ReactNode } from 'react'
import { ArrowRight, Baby, Check, FirstAidKit, Flower, HeartStraight, Hospital, Microscope, Scan, Stethoscope, VideoCamera, Wrench } from '@phosphor-icons/react'
import { allDoctors, GROUP_TEL, GROUP_WA, GROUP_PHONE } from '../content'
import { Accordion } from '../components/ui/accordion'
import { LinkButton } from '../components/ui/button'
import { Eyebrow, Reveal } from '../components/ui/reveal'
import { Mark } from '../components/ui/logo'
import { DoctorCard, Page, PageHero, Section } from '../components/page'
import { cn } from '../lib/cn'

/**
 * Department detail: Gynaecology, Obstetrics & Infertility (Sunrise Hospital, Kochi).
 * Copy is the client's, verbatim, from the content PDF "Gynaecology, Obstetrics & Infertility";
 * the layout is ours. Clinical copy still needs review by the department before launch.
 */

const photo = (n: string) => `${import.meta.env.BASE_URL}images/gynae/${n}.jpg`
const jump = (id: string) => () => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

const nav: [string, string][] = [['about', 'About'], ['services', 'Services'], ['obstetrics', 'Pregnancy care'], ['conditions', 'Conditions'], ['procedures', 'Procedures'], ['mr-hifu', 'MR-HIFU'], ['fertility', 'Infertility'], ['specialists', 'Specialists'], ['faq', 'FAQ']]

export const services: [typeof Stethoscope, string, string][] = [
  [Flower, 'Gynaecology', 'Consultation, screening, diagnosis and treatment for menstrual, hormonal, uterine, ovarian and pelvic health conditions.'],
  [Baby, 'Obstetrics', 'Pregnancy monitoring, antenatal care, high-risk pregnancy management and childbirth services.'],
  [HeartStraight, 'Infertility & Reproductive Healthcare', 'Evaluation and specialist guidance for individuals and couples experiencing difficulties conceiving.'],
  [Wrench, 'Minimally Invasive Surgery', 'Laparoscopic procedures for selected gynaecological conditions, with treatment plans based on individual suitability.'],
  [Scan, 'Advanced Fibroid Treatment', 'MR-HIFU and surgical options for eligible patients with uterine fibroids.'],
]

export const conditions: [string, string][] = [
  ['Menstrual Disorders', 'Irregular periods, heavy menstrual bleeding and painful menstruation can be associated with hormonal changes or underlying gynaecological conditions. Evaluation helps identify possible causes and determine appropriate medical or surgical management.'],
  ['Polycystic Ovary Syndrome (PCOS)', 'PCOS is a hormonal condition that may affect menstrual cycles, ovulation, skin health and metabolism. Management may involve lifestyle guidance, medical treatment and fertility-related evaluation, depending on the patient’s symptoms and goals.'],
  ['Uterine Fibroids', 'Uterine fibroids are non-cancerous growths that develop in or around the uterus. Some women may experience heavy periods, pelvic pressure, pain or difficulties related to fertility. Treatment depends on factors such as fibroid size, location, symptoms and future pregnancy plans.'],
  ['Endometriosis', 'Endometriosis occurs when tissue similar to the lining of the uterus grows outside it. It may cause pelvic pain, painful periods and, in some cases, fertility difficulties. Treatment options may include medication, monitoring or surgery, depending on the severity and individual circumstances.'],
  ['Pelvic Floor & Urinary Conditions', 'Pelvic floor disorders may contribute to urinary incontinence, pelvic discomfort or pelvic organ prolapse. Urogynaecological assessment helps identify the underlying issue and determine whether non-surgical or surgical treatment is appropriate.'],
  ['Cervical Health Concerns', 'Cervical screening and colposcopy help evaluate certain abnormalities of the cervix. Early assessment and appropriate follow-up are important for identifying changes that may need further investigation or treatment.'],
]

export const procedures: [string, string, string?][] = [
  ['Total Laparoscopic Hysterectomy (TLH)', 'Removal of the uterus through minimally invasive surgical techniques in suitable cases.', '/treatments/laparoscopic-hysterectomy'],
  ['Laparoscopic Myomectomy', 'Surgical removal of uterine fibroids while preserving the uterus when clinically appropriate.'],
  ['MR-HIFU Fibroid Treatment', 'A non-invasive treatment option that uses focused ultrasound energy to target selected uterine fibroids.'],
  ['Laparoscopic Pelvic Floor Repair', 'Surgical treatment for selected pelvic floor conditions and pelvic organ prolapse.'],
  ['Endometriosis Management', 'Medical and surgical approaches based on symptoms, disease extent and treatment goals.'],
  ['Cervical & Uterine Cancer Surgery', 'Surgical evaluation and treatment planning for selected gynaecological cancers.'],
  ['Menstrual Disorder Management', 'Diagnosis and treatment of irregular, heavy or painful menstrual bleeding.'],
  ['PCOS Management', 'Individualised care for hormonal and metabolic concerns associated with PCOS.'],
  ['Colposcopy & Cervical Screening', 'Evaluation of cervical abnormalities and appropriate follow-up.'],
  ['Urogynaecology', 'Assessment and management of urinary incontinence and pelvic floor disorders.'],
  ['Antenatal Care & High-Risk Pregnancy Management', 'Monitoring and specialist care during pregnancy.'],
  ['Normal & Caesarean Delivery', 'Childbirth services based on maternal and fetal health needs.'],
]

export const specialistSlugs = ['dr-hafeez-rahman-padiyath', 'dr-sonia-farhan-p-h', 'dr-sumi-peter-maria', 'dr-aby-k-koshy', 'dr-shemini-saleem']

export const facilities: [typeof Hospital, string, string][] = [
  [Hospital, 'Operation Theatres with HEPA Filtration & Laminar Flow', 'Designed to support controlled operating-room environments.'],
  [Scan, 'MR-HIFU System', 'Used for MRI-guided focused ultrasound treatment of selected uterine fibroids.'],
  [Microscope, 'Advanced Laparoscopic Tower', 'Supports minimally invasive surgical procedures.'],
  [Baby, 'Fully Equipped Birthing Suites', 'Facilities for labour and delivery care.'],
  [FirstAidKit, 'Colposcopy Unit', 'Supports detailed examination of the cervix when clinically indicated.'],
]

export const why: [string, string][] = [
  ['Specialist-led care', 'A team of doctors with expertise in obstetrics, gynaecology and reproductive medicine.'],
  ['Laparoscopic surgical experience', 'A strong focus on minimally invasive gynaecological procedures.'],
  ['Advanced fibroid treatment', 'MR-HIFU as an option for selected patients.'],
  ['Pregnancy and maternity services', 'Antenatal monitoring, high-risk pregnancy management and delivery care.'],
  ['Specialised facilities', 'Dedicated equipment for laparoscopic surgery, fibroid treatment, cervical evaluation and childbirth.'],
  ['Individualised treatment planning', 'Care recommendations based on diagnosis, clinical suitability and patient needs.'],
]

export const faqs = [
  ['When should I consult a gynaecologist?', 'You can consult a gynaecologist for routine women’s health check-ups, irregular or painful periods, pelvic pain, unusual bleeding, pregnancy planning, menopause-related concerns or other reproductive health issues. Seek medical advice when symptoms are persistent, unusual or worrying.'],
  ['What are the common symptoms of uterine fibroids?', 'Symptoms may include heavy or prolonged menstrual bleeding, pelvic pressure, abdominal discomfort, frequent urination or difficulty conceiving. Some women may not experience symptoms. A clinical consultation and appropriate imaging can help assess fibroids.'],
  ['Can uterine fibroids be treated without surgery?', 'Some fibroids may be managed without conventional surgery. Depending on the patient’s condition, options may include medication or MR-HIFU. Suitability depends on fibroid size, location, symptoms and other clinical factors.'],
  ['What is MR-HIFU treatment?', 'MR-HIFU is a non-invasive procedure that uses focused ultrasound energy, guided by MRI, to target selected fibroid tissue. It does not require a surgical incision. A specialist assessment is necessary to determine whether it is suitable.'],
  ['What is laparoscopic hysterectomy?', 'A laparoscopic hysterectomy is a surgical procedure to remove the uterus using a camera and specialised instruments through small incisions. It may offer a quicker recovery for suitable patients compared with open surgery, although individual outcomes vary.'],
  ['What are the symptoms of PCOS?', 'PCOS may be associated with irregular periods, acne, excess facial or body hair, weight-related concerns and difficulties with ovulation. Symptoms differ between individuals, and a specialist can recommend appropriate evaluation and management.'],
  ['When should I start antenatal consultations?', 'It is advisable to arrange an antenatal consultation as soon as you know you are pregnant. Early assessment helps review your health, identify any risk factors and plan appropriate monitoring throughout pregnancy.'],
  ['When should couples seek an infertility evaluation?', 'Couples who have been unable to conceive despite regular unprotected intercourse should consider consulting a fertility specialist. The timing of evaluation may depend on age, medical history and known reproductive health concerns. Earlier consultation may be appropriate in certain circumstances.'],
  ['Is laparoscopic surgery suitable for every gynaecological condition?', 'No. Laparoscopic surgery is suitable for selected conditions and patients. The surgeon considers the diagnosis, medical history, previous surgeries and other clinical factors before recommending an approach.'],
  ['How can I book an appointment with a gynaecologist at Sunrise Hospital?', 'You can book an appointment through the Sunrise Hospital website or contact the hospital directly. You may also review the available doctor profiles and consultation schedules before choosing a specialist.'],
].map(([q, a]) => ({ q, a }))


function Cta({ to, children, variant = 'sun' }: { to: string; children: ReactNode; variant?: 'sun' | 'outline' | 'ink' | 'ghost' }) {
  return <LinkButton href={`#${to}`} variant={variant} className="h-auto min-h-12 whitespace-normal py-3 text-left">{children} <ArrowRight size={16} weight="bold" /></LinkButton>
}

export function GynaecologyPage() {
  const docs = specialistSlugs.map((s) => allDoctors.find((d) => d.slug === s)).filter(Boolean) as typeof allDoctors
  return (
    <Page title="Gynaecology, Obstetrics & Infertility — Sunrise Kochi">
      <PageHero
        eyebrow="Department at Sunrise Hospital, Kochi"
        title="Gynaecology, Obstetrics & Infertility"
        intro="Comprehensive women’s healthcare at every stage of life. Every woman deserves healthcare that understands her individual needs, supports her well-being and helps her make informed decisions about her health."
        image="gynae/hero"
        crumbs={[{ label: 'Specialities', to: '/specialities' }, { label: 'Gynaecology, Obstetrics & Infertility' }]}
      >
        <LinkButton href="#/book" size="lg">Book an Appointment <ArrowRight size={18} weight="bold" /></LinkButton>
        <button type="button" onClick={jump('specialists')} className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-white/10 px-7 font-bold text-white ring-1 ring-white/30 backdrop-blur transition-colors hover:bg-white/20">Meet Our Specialists</button>
      </PageHero>

      {/* in-page navigation */}
      <nav aria-label="On this page" className="sticky top-[76px] z-30 border-b border-line bg-white/90 backdrop-blur md:top-[88px]">
        <ul className="mx-auto flex max-w-[1320px] gap-1 overflow-x-auto px-5 py-2 [scrollbar-width:none]">
          {nav.map(([id, label]) => (
            <li key={id} className="shrink-0"><button type="button" onClick={jump(id)} className="min-h-11 rounded-full px-4 text-sm font-bold text-ink/80 transition-colors hover:bg-sun/30 hover:text-ink">{label}</button></li>
          ))}
        </ul>
      </nav>

      {/* Intro */}
      <section className="bg-white px-5 py-14 md:py-20">
        <Reveal className="mx-auto max-w-[1100px]">
          <p className="text-[clamp(1.25rem,2.3vw,1.8rem)] font-semibold leading-[1.35] tracking-[-0.015em] text-ink">At Sunrise Hospital, Kochi, our Department of Gynaecology, Obstetrics &amp; Infertility provides comprehensive women’s healthcare, combining specialist expertise, advanced medical technology and compassionate patient care.</p>
          <p className="mt-5 max-w-[70ch] text-lg leading-relaxed text-muted">From routine gynaecological consultations and pregnancy care to complex laparoscopic procedures, fibroid treatment and fertility-related services, our team focuses on personalised care at every stage of a woman’s life.</p>
        </Reveal>
      </section>

      {/* About */}
      <Section id="about" eyebrow="About the department" title="About the Department">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_.9fr]">
          <Reveal className="space-y-4 text-lg leading-relaxed text-muted">
            <p>The Department of Gynaecology, Obstetrics &amp; Infertility at Sunrise Hospital, Kochi, is dedicated to addressing the diverse healthcare needs of women. Our services cover reproductive health, menstrual disorders, pregnancy and childbirth, gynaecological conditions, minimally invasive surgery and infertility care.</p>
            <p>Led by Dr. Hafeez Rahman Padiyath, Chief Gynaecologist and Laparoscopic Surgeon, the department brings together experienced specialists and advanced surgical capabilities. The team focuses on accurate diagnosis, individualised treatment planning and appropriate care based on each patient’s medical condition and preferences.</p>
            <p>Our approach combines routine women’s health services with specialised treatment options, including laparoscopic gynaecological surgery and MR-HIFU for selected uterine fibroids. Whether you are seeking a regular consultation, planning a pregnancy or exploring treatment for a complex gynaecological condition, our specialists are committed to guiding you through your care journey.</p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="relative h-full overflow-hidden rounded-[28px] bg-gradient-to-br from-sun to-chrome p-8 text-ink md:p-10">
              <Mark className="pointer-events-none absolute -right-6 top-1/2 h-[140%] -translate-y-1/2 opacity-30" variant="white" />
              <p className="relative font-display text-[clamp(1.4rem,2.4vw,2rem)] font-semibold leading-[1.2] tracking-[-0.02em]">At Sunrise, we believe that informed decisions, timely medical attention and compassionate support are essential to better women’s health.</p>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Services */}
      <Section id="services" tone="white" eyebrow="Services" title="Our Women’s Healthcare Services" intro="We provide a range of services designed to support women through different phases of life.">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(([Icon, t, d], i) => (
            <Reveal key={t} delay={(i % 3) * 0.06} className="h-full">
              <li className="group h-full rounded-[24px] bg-mist p-7 ring-1 ring-line">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-sun/30 text-peacock-600 transition-colors group-hover:bg-sun group-hover:text-ink"><Icon size={26} weight="duotone" /></span>
                <h3 className="mt-5 text-xl font-extrabold text-ink">{t}</h3>
                <p className="mt-2 text-muted">{d}</p>
              </li>
            </Reveal>
          ))}
        </ul>
        <p className="mt-8 max-w-[70ch] text-lg text-muted">Our specialists help patients understand their diagnosis and discuss suitable treatment options before proceeding with care.</p>
      </Section>

      {/* Obstetrics */}
      <Section id="obstetrics" eyebrow="Obstetrics" title="Obstetrics & Pregnancy Care" intro="Pregnancy is an important journey that deserves careful monitoring, expert medical guidance and continuous support. At Sunrise Hospital, our obstetrics team provides care throughout pregnancy, childbirth and the postnatal period.">
        <Reveal className="mb-6"><img src={photo('pregnancy')} alt="Doctor performing an ultrasound scan during antenatal care" loading="lazy" className="aspect-[21/9] w-full rounded-[28px] object-cover object-[50%_65%]" /></Reveal>
        <div className="grid gap-5 lg:grid-cols-3">
          {[
            ['Pregnancy care', ['Our pregnancy care services include antenatal consultations, routine pregnancy monitoring, assessment of maternal health, pregnancy-related investigations and guidance through each trimester.', 'Regular consultations help the medical team monitor the progress of pregnancy and identify concerns that may require further evaluation.']],
            ['High-Risk Pregnancy Management', ['Some pregnancies require closer monitoring because of existing health conditions or complications that develop during pregnancy. High-risk pregnancy care involves individual assessment, appropriate investigations and specialist supervision to support the health of both mother and baby.', 'Conditions such as pregnancy-related hypertension, diabetes, previous pregnancy complications and other maternal health concerns may require additional attention. Our obstetric team evaluates each case and recommends a care plan according to the patient’s needs.']],
            ['Labour & Delivery', ['Sunrise Hospital provides normal and Caesarean delivery services in equipped birthing facilities. The mode of delivery is determined by the mother’s health, the baby’s condition and the clinical assessment of the obstetrician.', 'Our team supports expectant mothers with medical guidance, labour monitoring and care during delivery. Postnatal consultations also help mothers receive guidance during recovery and the early stages of caring for their newborn.']],
          ].map(([t, ps], i) => (
            <Reveal key={t as string} delay={i * 0.07} className="h-full">
              <article className="h-full rounded-[28px] bg-white p-7 ring-1 ring-line md:p-8">
                <span className="font-display text-sm font-semibold text-chrome">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-ink">{t as string}</h3>
                <div className="mt-4 space-y-3 text-muted">{(ps as string[]).map((p) => <p key={p}>{p}</p>)}</div>
              </article>
            </Reveal>
          ))}
        </div>
        <div className="mt-8"><Cta to="/book">Book a Pregnancy Consultation</Cta></div>
      </Section>

      {/* Conditions */}
      <Section id="conditions" tone="white" eyebrow="Conditions" title="Gynaecological Conditions We Treat" intro="Gynaecological conditions can affect women at different stages of life. Symptoms may vary, and some conditions require medical evaluation even when the symptoms appear mild. Our specialists provide assessment and treatment planning for a range of women’s health concerns.">
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {conditions.map(([t, d], i) => (
            <Reveal key={t} delay={(i % 3) * 0.06} className="h-full">
              <li className="h-full rounded-[24px] bg-mist p-7 ring-1 ring-line">
                <h3 className="text-xl font-extrabold text-ink">{t}</h3>
                <p className="mt-3 text-muted">{d}</p>
              </li>
            </Reveal>
          ))}
        </ul>
      </Section>

      {/* Procedures */}
      <section id="procedures" className="on-dark relative overflow-hidden bg-ink px-5 py-16 text-white md:py-24">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(60%_90%_at_100%_0%,rgba(247,166,0,.2),transparent_60%)]" />
        <div className="relative mx-auto max-w-[1320px]">
          <Reveal className="mb-10 max-w-[820px]">
            <Eyebrow dark>Procedures</Eyebrow>
            <h2 className="text-[clamp(1.8rem,3.8vw,3rem)] font-semibold leading-[1.05] tracking-[-0.03em]">Advanced Gynaecological Treatments &amp; Procedures</h2>
            <p className="mt-5 text-lg leading-relaxed text-white/80">Sunrise Hospital offers medical and surgical treatment options for a range of gynaecological conditions. The recommended approach depends on the diagnosis, severity of the condition, overall health and the patient’s preferences.</p>
            <p className="mt-3 text-lg leading-relaxed text-white/80">Our department’s listed procedures and services include:</p>
          </Reveal>
          <ul className="grid gap-3 md:grid-cols-2">
            {procedures.map(([t, d, to]) => (
              <Reveal key={t}>
                <li className="flex h-full gap-4 rounded-[20px] bg-white/[.07] p-5 ring-1 ring-white/15">
                  <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-sun text-ink"><Check size={16} weight="bold" /></span>
                  <div>
                    <h3 className="font-extrabold">{t}</h3>
                    <p className="mt-1 text-white/75">{d}</p>
                    {to && <a href={`#${to}`} className="mt-2 inline-flex items-center gap-1 text-sm font-bold text-sun hover:underline">About this treatment <ArrowRight size={14} weight="bold" /></a>}
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>
          <p className="mt-8 max-w-[70ch] text-white/75">Our specialists discuss the available options, expected outcomes, possible risks and recovery considerations before recommending a procedure.</p>
        </div>
      </section>

      {/* Laparoscopic */}
      <Section eyebrow="Minimally invasive" title="Minimally Invasive & Laparoscopic Gynaecological Surgery">
        <div className="grid items-center gap-10 lg:grid-cols-[.9fr_1.1fr]">
          <Reveal><img src={photo('surgery')} alt="Surgical team in an operating theatre" loading="lazy" className="aspect-[4/3] w-full rounded-[28px] object-cover" /></Reveal>
          <Reveal delay={0.1} className="space-y-4 text-lg leading-relaxed text-muted">
            <p>Laparoscopic surgery is a minimally invasive surgical approach that uses a small camera and specialised instruments introduced through small incisions. It can be used to treat selected gynaecological conditions without the larger incision required for conventional open surgery.</p>
            <p>At Sunrise Hospital, laparoscopic procedures include total laparoscopic hysterectomy, laparoscopic myomectomy and pelvic floor repair, among other selected surgeries.</p>
            <p>For suitable patients, minimally invasive surgery may offer advantages such as smaller incisions, reduced postoperative discomfort, shorter hospital stays and an earlier return to routine activities. However, outcomes and recovery vary according to the procedure and the patient’s health.</p>
            <p>The department is led by Dr. Hafeez Rahman Padiyath, whose work in laparoscopic surgery and surgeon training is a key part of Sunrise’s clinical profile. The hospital website reports extensive experience in laparoscopic procedures. Patients can discuss the surgeon’s experience, procedure-specific risks and treatment suitability during consultation.</p>
          </Reveal>
        </div>
      </Section>

      {/* MR-HIFU */}
      <section id="mr-hifu" className="relative overflow-hidden bg-gradient-to-br from-sun to-chrome px-5 py-16 text-ink md:py-24">
        <Mark className="pointer-events-none absolute -right-8 top-1/2 h-[140%] -translate-y-1/2 opacity-30" variant="white" />
        <div className="relative mx-auto grid max-w-[1320px] gap-10 lg:grid-cols-[.9fr_1.1fr]">
          <Reveal>
            <p className="mb-4 text-[13px] font-extrabold uppercase tracking-[.14em]">Advanced fibroid treatment</p>
            <h2 className="text-[clamp(1.9rem,4.2vw,3.4rem)] font-semibold leading-[1.02] tracking-[-0.035em]">MR-HIFU – Advanced Fibroid Treatment</h2>
            <div className="mt-8 flex flex-wrap gap-3"><Cta to="/book" variant="ink">Consult Our Specialists About Fibroid Treatment</Cta></div>
          </Reveal>
          <Reveal delay={0.1} className="space-y-4 text-lg font-semibold leading-relaxed text-ink/85">
            <p>Uterine fibroids are common non-cancerous growths that may cause heavy menstrual bleeding, pelvic discomfort, pressure symptoms and, in some cases, fertility-related concerns.</p>
            <p>MR-HIFU (Magnetic Resonance-guided High-Intensity Focused Ultrasound) is a non-invasive treatment option for selected patients with uterine fibroids. It uses focused ultrasound energy to heat and target fibroid tissue, with MRI guidance helping the treating team plan and monitor the procedure.</p>
            <p>Unlike conventional surgery, MR-HIFU does not require a surgical incision. However, it is not suitable for every type, size or location of fibroid. A detailed assessment is necessary to determine whether a patient may benefit from this treatment.</p>
            <p>At Sunrise Hospital, MR-HIFU is one of the department’s specialised fibroid treatment options. Our specialists can evaluate your symptoms, review relevant imaging and explain whether MR-HIFU, medication, surgery or another approach may be appropriate.</p>
          </Reveal>
        </div>
      </section>

      {/* Infertility */}
      <Section id="fertility" tone="white" eyebrow="Infertility" title="Infertility & Reproductive Healthcare">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_.9fr]">
          <Reveal className="space-y-4 text-lg leading-relaxed text-muted">
            <p>Experiencing difficulty conceiving can be emotionally and physically challenging. Infertility may have several contributing factors, involving either partner or both. A timely medical evaluation can help identify possible causes and guide the next steps.</p>
            <p>At Sunrise Hospital, patients can consult specialists in gynaecology and reproductive medicine for fertility-related assessment and guidance. Evaluation may include a review of medical history, menstrual and ovulation patterns, relevant investigations and assessment of reproductive health.</p>
            <p>Depending on the findings, treatment may involve medical management, ovulation-related care, surgical treatment of selected conditions or assisted reproductive techniques. Options such as IVF and ICSI should be discussed with the reproductive medicine team based on the services currently available and the patient’s clinical needs.</p>
            <p>Our approach aims to provide clear information, individualised guidance and appropriate support throughout the fertility journey.</p>
            <a href="#/treatments/ivf-treatment" className="inline-flex items-center gap-2 font-bold text-peacock-600 hover:underline">About IVF &amp; fertility treatment <ArrowRight size={16} weight="bold" /></a>
          </Reveal>
          <Reveal delay={0.1}><img src={photo('fertility')} alt="A couple in consultation with a doctor" loading="lazy" className="aspect-[4/3] w-full rounded-[28px] object-cover object-[40%_50%]" /></Reveal>
        </div>
      </Section>

      {/* Specialists */}
      <Section id="specialists" eyebrow="Our team" title="Meet Our Gynaecology & Obstetrics Specialists" intro="Our department is supported by specialists in obstetrics, gynaecology, laparoscopic surgery and reproductive medicine.">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{docs.map((d) => <DoctorCard key={d.slug} d={d} />)}</div>
        <p className="mt-6 max-w-[70ch] text-muted">Consultation availability and hospital location may vary. Patients are encouraged to check the current doctor schedule before booking an appointment.</p>
        <div className="mt-6 flex flex-wrap gap-3"><Cta to="/doctors" variant="outline">View Doctor Profiles</Cta><Cta to="/book">Book a Consultation</Cta></div>
      </Section>

      {/* Facilities */}
      <Section tone="white" eyebrow="Facilities" title="Advanced Technology & Facilities" intro="The department is supported by specialised facilities and equipment that assist in diagnosis, treatment and surgical care.">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {facilities.map(([Icon, t, d], i) => (
            <Reveal key={t} delay={(i % 3) * 0.06} className="h-full">
              <li className="h-full rounded-[24px] bg-mist p-7 ring-1 ring-line">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-sun/30 text-peacock-600"><Icon size={26} weight="duotone" /></span>
                <h3 className="mt-5 text-lg font-extrabold text-ink">{t}</h3>
                <p className="mt-2 text-muted">{d}</p>
              </li>
            </Reveal>
          ))}
        </ul>
        <p className="mt-8 max-w-[70ch] text-lg text-muted">These facilities complement the expertise of the medical team and support the delivery of appropriate care based on each patient’s requirements.</p>
      </Section>

      {/* Why Sunrise */}
      <Section eyebrow="Why Sunrise" title="Why Choose Sunrise Hospital for Women’s Healthcare?" intro="Choosing a hospital for women’s healthcare involves more than selecting a treatment. It means finding a team that listens, explains available options and supports patients throughout their care journey. At Sunrise Hospital, our department brings together:">
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {why.map(([t, d], i) => (
            <Reveal key={t} delay={(i % 3) * 0.06} className="h-full">
              <li className="flex h-full gap-4 rounded-[24px] bg-white p-6 ring-1 ring-line">
                <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-sun text-ink"><Check size={18} weight="bold" /></span>
                <div><h3 className="font-extrabold text-ink">{t}</h3><p className="mt-1 text-muted">{d}</p></div>
              </li>
            </Reveal>
          ))}
        </ul>
        <p className="mt-8 max-w-[70ch] text-lg font-semibold text-ink">Our goal is to make quality women’s healthcare accessible through informed medical decisions, responsible treatment and compassionate support.</p>
      </Section>

      {/* Patient stories: placeholder (NMC) */}
      <Section tone="white" eyebrow="Patient stories & experiences" title="Patient Stories & Experiences">
        <div className="grid items-center gap-8 rounded-[28px] bg-mist p-8 ring-1 ring-line md:p-12 lg:grid-cols-[1fr_auto]">
          <div className="max-w-[70ch] space-y-3 text-lg leading-relaxed text-muted">
            <p>Every patient’s healthcare journey is different. Patient experiences can help others understand what to expect when seeking consultation or treatment.</p>
            <p>Explore approved patient stories, treatment experiences and educational videos from Sunrise Hospital to learn more about the care journey and the specialists who support it.</p>
            <p className="text-sm">Prototype placeholder: no stories are shown until Sunrise confirms them and compliance (NMC) approves.</p>
          </div>
          <span className="grid h-24 w-24 place-items-center rounded-3xl bg-sun/40 text-ink"><VideoCamera size={44} weight="duotone" /></span>
        </div>
      </Section>

      {/* FAQ */}
      <Section id="faq" eyebrow="FAQ" title="Frequently Asked Questions">
        <div className="max-w-[900px]"><Accordion items={faqs} /></div>
      </Section>

      {/* Closing */}
      <section className="relative overflow-hidden bg-gradient-to-br from-sun to-chrome px-5 py-20 text-ink md:py-28">
        <Mark className="pointer-events-none absolute -right-8 top-1/2 h-[140%] -translate-y-1/2 opacity-30" variant="white" />
        <Reveal className="relative mx-auto max-w-[1100px]">
          <h2 className="max-w-[20ch] text-[clamp(2.2rem,5.4vw,4.4rem)] font-semibold leading-[1] tracking-[-0.04em]">Take the First Step Towards Better Women’s Health</h2>
          <div className="mt-6 max-w-[62ch] space-y-4 text-xl font-semibold leading-relaxed text-ink/85">
            <p>From routine gynaecological care and pregnancy support to advanced fibroid treatment and minimally invasive surgery, Sunrise Hospital is committed to supporting women with specialist-led, compassionate healthcare.</p>
            <p>Book your appointment with our Gynaecology, Obstetrics &amp; Infertility team today.</p>
          </div>
          <div className={cn('mt-8 flex flex-wrap gap-3')}>
            <LinkButton href="#/book" size="lg" variant="ink">Book an Appointment <ArrowRight size={18} weight="bold" /></LinkButton>
            <LinkButton href={`tel:${GROUP_TEL}`} size="lg" variant="outline">Call Us · {GROUP_PHONE}</LinkButton>
            <LinkButton href={GROUP_WA} target="_blank" rel="noopener" size="lg" variant="outline">WhatsApp Us</LinkButton>
          </div>
        </Reveal>
      </section>
    </Page>
  )
}
