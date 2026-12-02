import { useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { ArrowRight, Check, Siren, VideoCamera, Wrench } from '@phosphor-icons/react'
import { GROUP_PHONE, GROUP_TEL, GROUP_WA } from '../content'
import { Accordion } from '../components/ui/accordion'
import { LinkButton } from '../components/ui/button'
import { Eyebrow, Reveal } from '../components/ui/reveal'
import { Mark } from '../components/ui/logo'
import { Page, PageHero, Section } from '../components/page'
import { cn } from '../lib/cn'

/**
 * Treatment detail: Hernia Treatment & Advanced Hernia Surgery (Sunrise Hospital, Kochi).
 * Copy is the client's, verbatim, from the content PDF "Hernia Treatment & Advanced Hernia Surgery in Kochi".
 * Signature element: the hernia-type explorer (body map), because hernias are classified by where they occur.
 * Clinical copy still needs review by the surgical team before launch.
 */

const jump = (id: string) => () => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
const photo = (n: string) => `${import.meta.env.BASE_URL}images/${n}.jpg`

const nav: [string, string][] = [['overview', 'Overview'], ['symptoms', 'Symptoms'], ['types', 'Types'], ['diagnosis', 'Diagnosis'], ['treatment', 'Treatment'], ['robotic', 'Robotic'], ['specialist', 'Specialist'], ['journey', 'Your journey'], ['cost', 'Cost'], ['faq', 'FAQ']]

/* ------------------------------ hernia types (body map) ------------------------------ */
type HType = { id: string; name: string; where: string; pins: [number, number][]; internal?: boolean; band?: boolean; about: string[]; symptomsTitle?: string; symptoms: string[]; repair: string }

const types: HType[] = [
  { id: 'inguinal', name: 'Inguinal hernia', where: 'Groin', pins: [[96, 268], [144, 268]],
    about: ['An inguinal hernia develops in the groin when tissue, often part of the intestine or fatty tissue, protrudes through a weak area in the lower abdominal wall.', 'It is one of the most common types of abdominal wall hernia and occurs more frequently in men, although women can also develop it.'],
    symptoms: ['A bulge in the groin.', 'Discomfort while walking, coughing or lifting.', 'A pulling or heavy sensation.', 'Pain that may increase during physical activity.'],
    repair: 'Open, laparoscopic or robotic-assisted techniques may be considered for suitable patients. TAPP and TEP are established laparoscopic approaches.' },
  { id: 'umbilical', name: 'Umbilical hernia', where: 'Belly button', pins: [[120, 206]],
    about: ['An umbilical hernia develops near the belly button when tissue pushes through a weak area in the abdominal wall around the umbilicus.', 'It may occur in adults and children. In adults, it can be associated with obesity, pregnancy, abdominal pressure or previous abdominal wall weakness.'],
    symptoms: ['A bulge around the belly button.', 'Localised discomfort or tenderness.', 'Swelling that becomes more prominent during coughing or straining.'],
    repair: 'The surgeon repairs the defect near the belly button. Mesh reinforcement may be considered depending on the size and characteristics of the hernia. Surgical repair may be recommended depending on the size, symptoms and risk of complications.' },
  { id: 'incisional', name: 'Incisional hernia', where: 'Previous surgical scar', pins: [[152, 236]],
    about: ['An incisional hernia occurs when tissue protrudes through a weakened area at the site of a previous abdominal surgical incision.', 'It may develop months or even years after an operation.'],
    symptoms: ['Swelling around a previous surgical scar.', 'Discomfort while standing or lifting.', 'A bulge that becomes more noticeable when coughing.', 'Pain or pressure around the incision site.'],
    repair: 'Treatment focuses on repairing the defect at a previous surgical incision. Larger or recurrent cases may require more complex reconstruction. Some cases may require specialised mesh repair or abdominal wall reconstruction.' },
  { id: 'ventral', name: 'Ventral hernia', where: 'Front abdominal wall', pins: [[120, 160], [120, 206], [152, 236]], band: true,
    about: ['A ventral hernia is a broad category of abdominal wall hernias that develop through weakened areas in the front abdominal wall. Umbilical, epigastric and many incisional hernias fall within this category.'],
    symptoms: [],
    repair: 'Depending on the size and location, repair may involve open, laparoscopic or robotic-assisted techniques and mesh reinforcement. Mesh-based repair may be considered in suitable patients to reinforce the abdominal wall.' },
  { id: 'epigastric', name: 'Epigastric hernia', where: 'Upper abdomen', pins: [[120, 160]],
    about: ['An epigastric hernia develops through a weak area in the upper abdominal wall, usually between the breastbone and the belly button.', 'It may involve protrusion of fatty tissue through a small opening in the abdominal muscles.'],
    symptoms: ['A small lump in the upper abdomen.', 'Localised tenderness.', 'Discomfort during coughing, bending or physical activity.'],
    repair: 'The surgeon repairs the weakness in the upper abdominal wall, with mesh considered in selected cases. Treatment depends on the size of the defect and the symptoms experienced by the patient.' },
  { id: 'femoral', name: 'Femoral hernia', where: 'Upper thigh and groin', pins: [[102, 300], [138, 300]],
    about: ['A femoral hernia occurs when tissue pushes through the femoral canal, a passage near the upper thigh and groin.', 'It is less common than an inguinal hernia but has a relatively higher risk of becoming trapped or strangulated.'],
    symptoms: ['A small bulge near the upper thigh or groin.', 'Groin discomfort.', 'Pain that may worsen while standing or straining.'],
    repair: 'Surgical treatment aims to reduce the hernia and close or reinforce the defect in the femoral region. Prompt surgical evaluation is important when a femoral hernia is suspected.' },
  { id: 'hiatal', name: 'Hiatal hernia', where: 'Inside: stomach and diaphragm', pins: [[120, 112]], internal: true,
    about: ['A hiatal hernia develops when part of the stomach moves upward through the opening in the diaphragm through which the oesophagus passes.', 'Unlike abdominal wall hernias, a hiatal hernia is an internal condition and may not cause a visible external swelling.'],
    symptoms: ['Heartburn.', 'Acid reflux.', 'Regurgitation.', 'Chest or upper abdominal discomfort.', 'Difficulty swallowing in some cases.'],
    symptomsTitle: 'Possible symptoms',
    repair: 'Treatment is different from abdominal wall hernia repair. Surgery may involve returning the stomach to its appropriate position and addressing the diaphragmatic opening, with additional procedures when indicated. Many hiatal hernias can be managed without surgery. Surgical treatment may be considered when symptoms are significant, complications develop or medical management is insufficient.' },
]

function BodyMap({ active, onPick }: { active: HType; onPick: (id: string) => void }) {
  const body = 'fill-none stroke-peacock/45 stroke-[1.6]'
  return (
    <svg viewBox="0 0 240 372" role="img" aria-label={`Body map: ${active.name} occurs at the ${active.where.toLowerCase()}`} className="mx-auto h-auto w-full max-w-[300px]">
      {/* torso outline */}
      <path className={body} strokeLinecap="round" d="M104 18 v26 M136 18 v26 M104 44 C84 48 56 54 48 80 C44 98 52 152 64 192 C70 217 70 247 62 292 C60 312 66 344 70 360 M136 44 C156 48 184 54 192 80 C196 98 188 152 176 192 C170 217 170 247 178 292 C180 312 174 344 170 360" />
      <path className={body} strokeLinecap="round" strokeDasharray="3 5" d="M120 44 V76 M84 92 C98 84 142 84 156 92" />
      {/* ribcage hint + diaphragm */}
      <path className={body} strokeLinecap="round" d="M78 100 C82 140 96 150 120 150 C144 150 158 140 162 100" opacity=".55" />
      <path className={cn(body, '!stroke-peacock/70')} strokeLinecap="round" strokeDasharray="5 4" d="M84 122 C100 108 140 108 156 122" />
      {/* groin creases */}
      <path className={body} strokeLinecap="round" d="M64 262 C84 270 104 284 120 310 C136 284 156 270 176 262" />
      {/* belly button + scar */}
      <path className="stroke-peacock/55 stroke-[2]" fill="none" strokeLinecap="round" d="M114 206 q6 -6 12 0" />
      <path className="stroke-peacock/35 stroke-[2]" fill="none" strokeLinecap="round" strokeDasharray="1 5" d="M152 214 V258" />
      {/* ventral band */}
      <rect x="92" y="140" width="56" height="124" rx="26" className={cn('fill-sun/25 stroke-sun stroke-[1.5] transition-opacity duration-300', active.band ? 'opacity-100' : 'opacity-0')} />
      {/* pins for every type (quiet) and for the active type (loud) */}
      {types.filter((t) => !t.band).flatMap((t) => t.pins.map(([x, y], i) => (
        <circle key={`${t.id}${i}`} cx={x} cy={y} r="6" onClick={() => onPick(t.id)} className={cn('cursor-pointer fill-white stroke-peacock/50 stroke-[1.5] transition-opacity', active.id === t.id ? 'opacity-0' : 'opacity-100 hover:fill-sun/60')} />
      )))}
      {active.pins.map(([x, y], i) => (
        <g key={`${active.id}${i}`}>
          <circle cx={x} cy={y} r="13" className="fill-chrome/30 motion-safe:animate-ping" style={{ transformOrigin: `${x}px ${y}px` }} />
          <circle cx={x} cy={y} r="8" className={cn('fill-sun stroke-ink stroke-2', active.internal && '[stroke-dasharray:3_2]')} />
        </g>
      ))}
      {active.internal && <text x="120" y="82" textAnchor="middle" className="fill-peacock-600 text-[10px] font-bold uppercase tracking-[.14em]">internal</text>}
    </svg>
  )
}

function TypeExplorer() {
  const [id, setId] = useState('inguinal')
  const active = types.find((t) => t.id === id)!
  const refs = useRef<(HTMLButtonElement | null)[]>([])
  const onKey = (e: KeyboardEvent, i: number) => {
    const n = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? i - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? types.length - 1 : null
    if (n === null) return
    e.preventDefault()
    const j = (n + types.length) % types.length
    setId(types[j].id)
    refs.current[j]?.focus()
  }
  return (
    <div className="grid gap-8 lg:grid-cols-[320px_1fr] xl:grid-cols-[360px_1fr]">
      <div className="min-w-0 lg:sticky lg:top-40 lg:self-start">
        <div className="rounded-[28px] bg-white p-6 ring-1 ring-line">
          <BodyMap active={active} onPick={setId} />
          <p className="mt-2 text-center text-sm font-bold text-peacock-600" aria-live="polite">{active.name}: {active.where.toLowerCase()}</p>
        </div>
      </div>
      <div className="min-w-0">
        <div role="tablist" aria-label="Types of hernia" aria-orientation="vertical" className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] sm:flex-wrap sm:overflow-visible">
          {types.map((t, i) => (
            <button
              key={t.id} ref={(el) => { refs.current[i] = el }} role="tab" id={`tab-${t.id}`} aria-selected={id === t.id} aria-controls={`panel-${t.id}`} tabIndex={id === t.id ? 0 : -1}
              onClick={() => setId(t.id)} onKeyDown={(e) => onKey(e, i)}
              className={cn('min-h-11 shrink-0 rounded-full px-4 text-[15px] font-bold ring-1 transition-colors', id === t.id ? 'bg-ink text-white ring-ink' : 'bg-white text-ink ring-line hover:bg-sun/30')}
            >{t.name}</button>
          ))}
        </div>
        <div role="tabpanel" id={`panel-${active.id}`} aria-labelledby={`tab-${active.id}`} tabIndex={0} className="mt-5 rounded-[28px] bg-white p-7 ring-1 ring-line outline-none focus-visible:ring-2 focus-visible:ring-peacock-600 md:p-9">
          <p className="text-sm font-extrabold uppercase tracking-[.14em] text-peacock-600">{active.where}</p>
          <h3 className="mt-1 text-3xl font-semibold tracking-[-0.03em] text-ink">{active.name}</h3>
          <div className="mt-4 space-y-3 text-lg leading-relaxed text-muted">{active.about.map((p) => <p key={p}>{p}</p>)}</div>
          <div className="mt-7 grid gap-6 md:grid-cols-2">
            {active.symptoms.length > 0 && (
              <div>
                <h4 className="font-extrabold text-ink">{active.symptomsTitle ?? 'Common symptoms'}</h4>
                <ul className="mt-3 space-y-2 text-ink">{active.symptoms.map((s) => <li key={s} className="flex gap-2"><span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-chrome" />{s}</li>)}</ul>
              </div>
            )}
            <div className={cn(!active.symptoms.length && 'md:col-span-2')}>
              <h4 className="font-extrabold text-ink">Repair</h4>
              <p className="mt-3 leading-relaxed text-muted">{active.repair}</p>
            </div>
          </div>
        </div>
        <p className="mt-4 text-muted">The exact technique is determined after a specialist assessment. Not every surgical approach is suitable for every type of hernia.</p>
      </div>
    </div>
  )
}

/* ---------------------------------------- content ---------------------------------------- */
const symptoms: [string, string][] = [
  ['Visible swelling or bulge', 'A lump in the abdomen, groin or around the belly button that may become more noticeable while standing or coughing.'],
  ['Pain or discomfort', 'A dull ache, pulling sensation or sharp discomfort near the affected area.'],
  ['Heaviness or pressure', 'A feeling of weight or pressure in the abdomen or groin.'],
  ['Discomfort during physical activity', 'Pain or swelling that becomes more noticeable while lifting, bending, exercising or straining.'],
  ['Changes in the swelling', 'The bulge may become more prominent during coughing or physical exertion and may reduce when lying down.'],
  ['Digestive symptoms', 'Some patients with certain hernias may experience symptoms such as heartburn, reflux or difficulty swallowing.'],
]
const urgent = ['Sudden or severe pain around the hernia.', 'A bulge that becomes firm, tender or cannot be pushed back.', 'Redness or significant discolouration over the swelling.', 'Nausea or vomiting.', 'Abdominal swelling with inability to pass stool or gas.', 'Fever associated with a painful hernia.']
const causes: [string, string][] = [
  ['Weakness in the abdominal wall', 'Some people have naturally weaker areas in the abdominal muscles or connective tissue. These areas may become more vulnerable over time.'],
  ['Previous abdominal surgery', 'A hernia can develop at the site of a previous surgical incision. This is known as an incisional hernia and may occur when the abdominal wall does not maintain its full strength after surgery.'],
  ['Heavy lifting and physical strain', 'Repeated heavy lifting or activities that increase pressure inside the abdomen may contribute to the development or worsening of a hernia, particularly when an underlying weakness is present.'],
  ['Chronic cough', 'Persistent coughing can repeatedly increase pressure within the abdomen and may contribute to hernia development.'],
  ['Constipation and straining', 'Frequent straining during bowel movements can increase intra-abdominal pressure and may aggravate an existing hernia.'],
  ['Obesity', 'Excess body weight can increase pressure on the abdominal wall and may contribute to hernia development or recurrence.'],
  ['Age and previous hernia', 'Age-related changes in muscle strength and connective tissue can increase the likelihood of hernia development. A previous hernia or hernia repair may also be relevant when assessing risk.'],
  ['Congenital factors', 'Some hernias are associated with openings or weaknesses that are present from birth, although symptoms may only become noticeable later in life.'],
]
const diagnosis: [string, string][] = [
  ['Clinical examination', 'The surgeon evaluates the affected area and checks for swelling, tenderness and changes in the bulge while the patient stands, coughs or strains, when appropriate.'],
  ['Medical history', 'The doctor reviews the patient’s symptoms, previous surgeries, medical conditions, physical activities and any history of hernia repair.'],
  ['Ultrasound', 'Ultrasound imaging may be used to examine the abdominal wall or groin and identify a hernia, particularly when the physical examination is inconclusive.'],
  ['CT scan', 'A CT scan may be recommended for complex, recurrent or larger hernias, and when more detailed information about the abdominal wall and surrounding structures is required.'],
  ['Additional investigations', 'Patients may require blood tests, cardiac assessment or other pre-operative investigations depending on their age, medical history and planned procedure.'],
]
const whenSurgery = ['The swelling becomes larger over time.', 'Pain or discomfort affects daily activities.', 'The hernia interferes with work, exercise or physical movement.', 'The hernia becomes difficult to reduce.', 'There are concerns about obstruction or strangulation.', 'A previous hernia repair has failed or the hernia has recurred.']
const options: [string, string[]][] = [
  ['Open hernia repair', ['Open hernia repair involves making an incision near the hernia to access the affected area. The surgeon returns the protruding tissue to its appropriate position and repairs the weakened area.', 'Mesh may be used to reinforce the abdominal wall, depending on the hernia type and the surgical plan.', 'Open repair may be appropriate for selected primary, complex or recurrent hernias. It remains an important surgical option in modern hernia care.']],
  ['Laparoscopic hernia repair', ['Laparoscopic hernia repair is a minimally invasive technique performed through small incisions using a camera and specialised surgical instruments.', 'The surgeon views the operating area on a monitor and repairs the hernia from within the abdominal wall or surrounding tissue planes, depending on the technique.', 'Mesh may be placed to reinforce the weakened area when clinically appropriate.', 'For selected patients, laparoscopic repair may offer smaller incisions, less wound-related discomfort and an earlier return to routine activities compared with certain open procedures. Individual outcomes vary.']],
  ['Robotic-assisted hernia surgery', ['Robotic-assisted hernia surgery uses a robotic surgical platform controlled by the surgeon from a console. Specialised instruments and a camera allow the surgeon to perform precise movements within the operating area.', 'Robotic techniques may be considered for selected abdominal wall and complex hernia repairs. The suitability of robotic surgery depends on the hernia type, complexity, previous operations and the patient’s overall condition.', 'At Sunrise Hospital, robotic-assisted hernia surgery is included among the available treatment approaches. The surgical team can explain whether this option is appropriate for an individual patient.']],
  ['Mesh-based hernia repair', ['Surgical mesh is a medical implant used in many hernia repairs to reinforce a weakened area of the abdominal wall.', 'Depending on the procedure, mesh may be placed over or behind the defect to provide additional support while the body heals.', 'Mesh selection and placement depend on the hernia type, surgical technique, patient factors and the surgeon’s assessment. Mesh is not required in every case.']],
]
const roboticBenefits = ['Enhanced visualisation of the surgical area.', 'Articulated instruments that allow controlled movement.', 'Greater flexibility when working in confined surgical spaces.', 'Support for complex abdominal wall reconstruction.', 'A minimally invasive approach in suitable cases.']
const why: [string, string][] = [
  ['Specialised hernia surgery services', 'Hernia repair is included among the key services of the hospital’s General Surgery department, with treatment options covering different types of abdominal wall hernias.'],
  ['Expertise in minimally invasive surgery', 'The hospital provides laparoscopic surgical services, including hernia repair using established techniques.'],
  ['Laparoscopic and robotic approaches', 'Patients can be evaluated for open, laparoscopic and robotic-assisted surgery, depending on their condition and clinical suitability.'],
  ['Abdominal wall reconstruction expertise', 'The hospital’s surgical team includes a specialist whose listed areas of expertise include hernia and abdominal wall reconstruction.'],
  ['Advanced surgical infrastructure', 'The hospital’s published facilities include specialised laparoscopic equipment and operation theatres with HEPA filtration and laminar flow.'],
  ['Individualised treatment planning', 'The surgical approach is selected after evaluating the hernia, the patient’s medical history and the expected benefits and risks of the available procedures.'],
]
const quals = ['MBBS', 'MS (General Surgery)', 'DNB (General Surgery)', 'MRCS (England)', 'Fellowship in Colorectal Surgery', 'M.Ch. Minimal Access Surgery – AIIMS, New Delhi', 'Fellowship in Bariatric Surgery']
const expertise = ['Hernia and Abdominal Wall Reconstruction', 'Minimal Access GI Surgery', 'Laparoscopic and Robotic Surgery', 'Bariatric and Metabolic Surgery', 'GI Oncology', 'Video-Assisted Thoracoscopic Surgery']
const tech: [string, string][] = [
  ['MGB Germany Laparoscopic System', 'The hospital’s General Surgery department lists the MGB Germany Laparoscopic System among its surgical equipment.'],
  ['Full HD 4K Laparoscopic Tower', 'Advanced laparoscopic visualisation technology supports the surgeon in viewing the operating area during minimally invasive procedures.'],
  ['Robotic Surgical Technology', 'Robotic-assisted surgical procedures are among the treatment approaches offered at Sunrise Hospital. Patients can discuss the relevant robotic platform and its suitability with the surgical team.'],
  ['HEPA-Filtered Operation Theatres', 'The hospital’s published General Surgery information includes operation theatres equipped with HEPA filtration and laminar flow systems.'],
  ['Advanced Patient Monitoring', 'Patient monitoring and perioperative care form part of the hospital’s surgical infrastructure and support the clinical team during treatment.'],
]
const journey: [string, string][] = [
  ['Initial consultation', 'The process begins with a consultation with the surgeon. You can discuss symptoms, medical history, previous surgeries and any concerns related to the hernia.'],
  ['Diagnosis and evaluation', 'The surgeon examines the affected area and may recommend ultrasound, CT imaging or other investigations depending on the type and complexity of the hernia.'],
  ['Treatment planning', 'Based on the findings, the surgeon explains whether observation or surgery is appropriate. If surgery is recommended, the available approaches, including open, laparoscopic and robotic-assisted repair, may be discussed.'],
  ['Pre-operative preparation', 'Patients may undergo blood tests, anaesthesia evaluation and other assessments. Instructions regarding food, medication and preparation before surgery will be provided by the treating team.'],
  ['Hernia repair procedure', 'The procedure is performed under the anaesthesia plan appropriate for the patient and the type of surgery. The surgical team repairs the hernia using the selected approach.'],
  ['Post-operative monitoring', 'After surgery, the patient is monitored by the hospital team. Pain management, wound care, mobility and oral intake are assessed according to the procedure and recovery progress.'],
  ['Recovery and follow-up', 'The surgeon provides instructions about activity, lifting restrictions, wound care, medication and follow-up visits. Recovery time varies depending on the operation and individual health factors.'],
]
const costFactors = ['Type and size of the hernia.', 'Open, laparoscopic or robotic-assisted surgery.', 'Use and type of surgical mesh.', 'Anaesthesia and operating-room requirements.', 'Pre-operative investigations.', 'Hospital stay and post-operative care.', 'Additional procedures required for complex or recurrent hernias.']
const faqs = [
  ['Can a hernia go away without surgery?', 'Most adult abdominal wall hernias do not close permanently on their own. Some small or minimally symptomatic hernias may be monitored under medical supervision. The need for surgery depends on the type, symptoms and risk of complications.'],
  ['Is hernia surgery a major operation?', 'The complexity of hernia surgery depends on the type, size and location of the hernia. Some repairs are relatively straightforward, while large, recurrent or complex hernias may require more extensive surgery and reconstruction.'],
  ['Which is better: open or laparoscopic hernia surgery?', 'Both approaches have a role in hernia treatment. Laparoscopic repair may offer advantages for selected patients, including smaller incisions and potentially less wound-related discomfort. Open repair may be more appropriate in other cases. The surgeon recommends an approach based on the patient’s condition.'],
  ['What is the difference between TAPP and TEP hernia surgery?', 'Both TAPP and TEP are laparoscopic approaches used for inguinal hernia repair. TAPP involves entering the abdominal cavity to access the preperitoneal space, whereas TEP accesses that space without intentionally entering the abdominal cavity.'],
  ['Is robotic hernia surgery available at Sunrise Hospital?', 'Sunrise Hospital offers robotic-assisted hernia surgery. Whether it is suitable depends on the hernia type, complexity, medical history and the surgeon’s assessment. Discuss the available robotic approach during consultation.'],
  ['Is mesh always required for hernia surgery?', 'No. Mesh is commonly used in many adult hernia repairs to reinforce the weakened area, but it is not necessary in every case. The surgeon considers the hernia type, size, patient factors and repair technique before deciding.'],
  ['How long does it take to recover after hernia surgery?', 'Recovery varies depending on the type of hernia, the surgical technique, the patient’s general health and the nature of daily activities. Your surgeon will provide specific guidance about returning to work, exercise and lifting.'],
  ['Can a hernia come back after surgery?', 'Hernia recurrence is possible after repair. The risk depends on several factors, including the type and complexity of the hernia, surgical technique, wound healing and individual health factors. Following post-operative instructions and attending follow-up appointments are important.'],
  ['Can I exercise after hernia surgery?', 'Patients are generally encouraged to return to activity gradually, according to the surgeon’s instructions. Strenuous exercise and heavy lifting may need to be restricted for a period after surgery. The timing depends on the procedure and recovery.'],
  ['When does a hernia become an emergency?', 'Sudden severe pain, a firm or tender bulge that cannot be reduced, vomiting, abdominal swelling or inability to pass stool or gas may indicate an emergency complication. Seek immediate medical attention if these symptoms occur.'],
  ['Is robotic hernia surgery suitable for recurrent hernias?', 'Robotic-assisted surgery may be considered for selected recurrent or complex hernias. Suitability depends on previous surgical techniques, the location of the recurrence, scar tissue and the patient’s overall health.'],
  ['How can I consult a hernia surgeon at Sunrise Hospital, Kochi?', 'You can contact Sunrise Hospital or submit an appointment request through the website to arrange a consultation with the surgical team. The surgeon will evaluate your condition and explain the available treatment options.'],
].map(([q, a]) => ({ q, a }))

function Dot() { return <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-chrome" /> }
function Lead({ children }: { children: ReactNode }) { return <p className="mb-8 max-w-[70ch] text-lg leading-relaxed text-muted">{children}</p> }

export function HerniaPage() {
  return (
    <Page title="Hernia Treatment & Advanced Hernia Surgery in Kochi — Sunrise">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }) }} />
      <PageHero
        eyebrow="Treatment · Laparoscopic & General Surgery"
        title="Hernia Treatment & Advanced Hernia Surgery in Kochi"
        intro="A hernia occurs when an internal organ or tissue pushes through a weak area in the surrounding muscle or connective tissue. It commonly develops in the abdominal wall or groin and may appear as a visible swelling, accompanied by pain, discomfort or a feeling of pressure."
        image="surgery"
        crumbs={[{ label: 'Treatments', to: '/treatments' }, { label: 'Hernia surgery' }]}
      >
        <LinkButton href="#/book" size="lg">Book a Consultation <ArrowRight size={18} weight="bold" /></LinkButton>
        <button type="button" onClick={jump('specialist')} className="inline-flex h-14 items-center justify-center rounded-full bg-white/10 px-7 font-bold text-white ring-1 ring-white/30 backdrop-blur transition-colors hover:bg-white/20">Consult a Hernia Surgeon</button>
      </PageHero>

      <nav aria-label="On this page" className="sticky top-[76px] z-30 border-b border-line bg-white/90 backdrop-blur md:top-[88px]">
        <ul className="mx-auto flex max-w-[1320px] gap-1 overflow-x-auto px-5 py-2 [scrollbar-width:none]">
          {nav.map(([id, label]) => <li key={id} className="shrink-0"><button type="button" onClick={jump(id)} className="min-h-11 rounded-full px-4 text-sm font-bold text-ink/80 transition-colors hover:bg-sun/30 hover:text-ink">{label}</button></li>)}
        </ul>
      </nav>

      {/* Overview */}
      <section id="overview" className="scroll-mt-40 bg-white px-5 py-14 md:py-20">
        <div className="mx-auto grid max-w-[1320px] gap-10 lg:grid-cols-[1.15fr_.85fr]">
          <Reveal>
            <Eyebrow>Advanced hernia care at Sunrise Hospital</Eyebrow>
            <p className="text-[clamp(1.25rem,2.3vw,1.8rem)] font-semibold leading-[1.35] tracking-[-0.015em] text-ink">At Sunrise Hospital, Kochi, we provide specialised hernia treatment with surgical options that include open, laparoscopic and robotic-assisted hernia repair.</p>
            <div className="mt-5 max-w-[70ch] space-y-4 text-lg leading-relaxed text-muted">
              <p>Our General Surgery and minimally invasive surgery teams focus on accurate diagnosis, appropriate surgical planning and individualised treatment.</p>
              <p>With expertise in hernia repair, abdominal wall reconstruction and minimally invasive procedures, our team evaluates each patient’s condition to recommend a suitable treatment approach.</p>
              <p>Whether you are experiencing an inguinal hernia, umbilical hernia, incisional hernia or another type of abdominal wall hernia, timely consultation can help you understand your treatment options.</p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="h-full rounded-[28px] bg-mist p-7 ring-1 ring-line md:p-9">
              <h2 className="text-2xl font-semibold tracking-[-0.02em] text-ink">Hernia Treatment at Sunrise Hospital, Kochi</h2>
              <div className="mt-4 space-y-3 text-muted">
                <p>Sunrise Hospital has established expertise in minimally invasive and laparoscopic surgery, with hernia surgery identified as an important area of its General Surgery services. The department offers surgical approaches for different types of hernias, including laparoscopic hernia repair, TAPP, TEP and mesh-based repair techniques.</p>
                <p>Our surgical team evaluates the location, size and complexity of the hernia, along with the patient’s general health and previous surgical history, before recommending a treatment plan.</p>
                <p>The focus is not simply on repairing the hernia, but on selecting an appropriate surgical approach, addressing the underlying abdominal wall weakness and supporting recovery through proper post-operative care.</p>
                <p>At Sunrise Hospital, patients can access specialist consultations, surgical evaluation, advanced laparoscopic technology and hospital-based care throughout their treatment journey.</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* What is a hernia + symptoms + urgent */}
      <Section id="symptoms" eyebrow="Understanding hernia" title="What Is a Hernia?">
        <div className="grid gap-10 lg:grid-cols-2">
          <Reveal className="space-y-4 text-lg leading-relaxed text-muted">
            <p>A hernia develops when an internal organ, fatty tissue or part of the intestine pushes through a weak area in the muscle or connective tissue that normally holds it in place.</p>
            <p>Hernias most commonly occur in the abdominal wall. They may develop in the groin, around the belly button, at the site of a previous surgical incision or in other areas of the abdominal wall. Some hernias, such as hiatal hernias, develop internally when part of the stomach moves through an opening in the diaphragm.</p>
          </Reveal>
          <Reveal delay={0.1} className="space-y-4 text-lg leading-relaxed text-muted">
            <p>A hernia may initially appear as a small swelling that becomes more noticeable when standing, coughing, bending or lifting something heavy. Some hernias cause little discomfort in the early stages, while others may gradually become painful or increase in size.</p>
            <p>A hernia does not usually disappear permanently on its own. Although some can be monitored under medical supervision, surgical repair may be recommended depending on the type, symptoms and risk of complications.</p>
            <p>An evaluation by a qualified surgeon helps determine the nature of the hernia and the most appropriate management approach.</p>
          </Reveal>
        </div>

        <h3 className="mb-2 mt-14 text-3xl font-semibold tracking-[-0.03em] text-ink">Signs and Symptoms of Hernia</h3>
        <Lead>Hernia symptoms vary depending on the type, size and location of the condition. Some patients notice a visible bulge, while others experience pain or discomfort during physical activity. Common signs and symptoms include:</Lead>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {symptoms.map(([t, d]) => (
            <Reveal key={t} className="h-full"><li className="h-full rounded-[20px] bg-white p-6 ring-1 ring-line"><h4 className="font-extrabold text-ink">{t}</h4><p className="mt-1.5 text-muted">{d}</p></li></Reveal>
          ))}
        </ul>

        {/* emergency */}
        <Reveal className="mt-10">
          <div role="note" className="overflow-hidden rounded-[28px] bg-alert text-white">
            <div className="grid gap-6 p-7 md:grid-cols-[1fr_1.1fr] md:p-10">
              <div>
                <p className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-[.14em]"><Siren size={20} weight="fill" /> Emergency signs</p>
                <h3 className="mt-2 text-[clamp(1.6rem,3vw,2.3rem)] font-semibold leading-[1.1] tracking-[-0.03em]">When Should You Seek Urgent Medical Attention?</h3>
                <div className="mt-4 space-y-3 text-white/90">
                  <p>A hernia can sometimes become trapped or obstructed. In more serious cases, the blood supply to the trapped tissue may be reduced or cut off, resulting in strangulation.</p>
                  <p className="font-bold text-white">These symptoms may indicate a serious complication requiring emergency assessment. Do not attempt to force a painful or trapped hernia back into place.</p>
                </div>
                <a href={`tel:${GROUP_TEL}`} className="mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-white px-5 font-bold text-alert transition-colors hover:bg-sun hover:text-ink">Call Sunrise Emergency · {GROUP_PHONE}</a>
              </div>
              <div>
                <p className="mb-3 font-extrabold">Seek immediate medical attention if you experience:</p>
                <ul className="space-y-2.5">{urgent.map((u) => <li key={u} className="flex gap-3 rounded-2xl bg-white/12 px-4 py-3 font-semibold"><Check size={20} weight="bold" className="mt-0.5 shrink-0" aria-hidden />{u}</li>)}</ul>
              </div>
            </div>
          </div>
        </Reveal>
      </Section>

      {/* Causes */}
      <Section tone="white" eyebrow="Causes and risk factors" title="Causes and Risk Factors of Hernia" intro="Hernias generally develop when there is a weakness in the muscle or connective tissue, combined with pressure that pushes tissue through that weakened area. Several factors can contribute to hernia development.">
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {causes.map(([t, d], i) => (
            <Reveal key={t} delay={(i % 4) * 0.05} className="h-full"><li className="h-full rounded-[24px] bg-mist p-6 ring-1 ring-line"><h3 className="text-lg font-extrabold text-ink">{t}</h3><p className="mt-2 text-[15px] text-muted">{d}</p></li></Reveal>
          ))}
        </ul>
        <p className="mt-8 max-w-[70ch] text-lg text-muted">Understanding these risk factors can help patients take appropriate preventive measures. However, not all hernias can be prevented.</p>
      </Section>

      {/* Types: signature */}
      <Section id="types" eyebrow="Types of hernia" title="Different Types of Hernia" intro="Hernias are classified according to where they develop and the tissues involved. Identifying the type is important because the surgical approach and treatment plan may differ. Choose a type to see where it occurs.">
        <TypeExplorer />
      </Section>

      {/* Diagnosis + when surgery */}
      <Section id="diagnosis" tone="white" eyebrow="Diagnosis" title="How Is a Hernia Diagnosed?" intro="Accurate diagnosis is essential for identifying the type of hernia and deciding whether surgery is necessary.">
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {diagnosis.map(([t, d], i) => (
            <Reveal key={t} delay={(i % 5) * 0.05} className="h-full"><li className="h-full rounded-[24px] bg-mist p-6 ring-1 ring-line"><h3 className="text-lg font-extrabold text-ink">{t}</h3><p className="mt-2 text-[15px] text-muted">{d}</p></li></Reveal>
          ))}
        </ul>
        <p className="mt-6 max-w-[70ch] text-muted">The choice of investigations depends on the type of hernia and the surgeon’s clinical assessment.</p>

        <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_1fr]">
          <Reveal>
            <h3 className="text-3xl font-semibold tracking-[-0.03em] text-ink">When Do You Need Hernia Surgery?</h3>
            <div className="mt-4 space-y-3 text-lg leading-relaxed text-muted">
              <p>Not every hernia requires immediate surgery. Some small or minimally symptomatic hernias may be monitored under medical supervision. However, surgical repair is often recommended when symptoms develop, the hernia increases in size or there is a risk of complications.</p>
              <p>The decision to operate depends on the hernia type, the patient’s health, symptom severity and the balance between the benefits and risks of surgery.</p>
              <p>A consultation with a hernia surgeon can help determine whether observation, planned surgical repair or urgent treatment is appropriate.</p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="rounded-[28px] bg-mist p-7 ring-1 ring-line md:p-9">
              <p className="font-extrabold text-ink">Your surgeon may discuss hernia surgery when:</p>
              <ul className="mt-4 space-y-3">{whenSurgery.map((w) => <li key={w} className="flex gap-3 text-ink"><span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-sun text-ink"><Check size={14} weight="bold" /></span>{w}</li>)}</ul>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Treatment options */}
      <Section id="treatment" eyebrow="Treatment options" title="Hernia Treatment Options at Sunrise Hospital" intro="Hernia repair aims to return the protruding tissue to its appropriate position and strengthen the weakened area of the abdominal wall. The choice of procedure depends on the type and size of the hernia, previous operations, patient health and the surgeon’s assessment.">
        <div className="grid gap-5 md:grid-cols-2">
          {options.map(([t, ps], i) => (
            <Reveal key={t} delay={(i % 2) * 0.07} className="h-full">
              <article className="h-full rounded-[28px] bg-white p-7 ring-1 ring-line md:p-9">
                <h3 className="text-2xl font-semibold tracking-[-0.02em] text-ink">{t}</h3>
                <div className="mt-4 space-y-3 text-muted">{ps.map((p) => <p key={p}>{p}</p>)}</div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* TAPP vs TEP */}
        <div className="on-dark relative mt-14 overflow-hidden rounded-[32px] bg-ink p-7 text-white md:p-12">
          <Mark className="pointer-events-none absolute -right-10 top-1/2 h-[130%] -translate-y-1/2 opacity-[.1]" />
          <div className="relative">
            <Eyebrow dark>Advanced laparoscopic hernia surgery</Eyebrow>
            <h3 className="max-w-[22ch] text-[clamp(1.8rem,3.6vw,2.8rem)] font-semibold leading-[1.05] tracking-[-0.03em]">Advanced Laparoscopic Hernia Surgery – TAPP and TEP</h3>
            <p className="mt-4 max-w-[70ch] text-lg text-white/80">Laparoscopic hernia repair is commonly performed using specialised approaches that allow the surgeon to access the hernia and place reinforcement mesh through small incisions. Two established techniques used in laparoscopic inguinal hernia repair are TAPP and TEP.</p>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {[['TAPP', 'Transabdominal Preperitoneal Repair', ['TAPP is a laparoscopic technique in which the surgeon enters the abdominal cavity and creates access to the preperitoneal space, the area between the abdominal lining and the abdominal wall.', 'The hernia is reduced, and a mesh is positioned in the preperitoneal space to reinforce the weakened area. The tissue layer over the mesh is then closed.', 'This approach allows the surgeon to examine the groin region from inside the abdominal cavity.']],
                ['TEP', 'Totally Extraperitoneal Repair', ['TEP is another laparoscopic technique used for inguinal hernia repair. Unlike TAPP, the surgeon works in the space outside the abdominal cavity without intentionally entering it.', 'The hernia is reduced and mesh is placed in the preperitoneal space to strengthen the affected area.']]].map(([k, n, ps]) => (
                <div key={k as string} className="rounded-[24px] bg-white/[.07] p-6 ring-1 ring-white/15">
                  <p className="font-display text-4xl font-semibold tracking-[-0.03em] text-sun">{k as string}</p>
                  <p className="mt-1 font-extrabold">{n as string}</p>
                  <div className="mt-3 space-y-3 text-white/80">{(ps as string[]).map((p) => <p key={p}>{p}</p>)}</div>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-[24px] bg-sun p-6 text-ink md:p-8">
              <h4 className="text-xl font-extrabold">TAPP vs TEP – What Is the Difference?</h4>
              <div className="mt-3 max-w-[75ch] space-y-3 font-semibold">
                <p>Both procedures aim to repair an inguinal hernia using a minimally invasive approach, but they differ in how the surgeon accesses the repair site.</p>
                <p>The selection depends on the surgeon’s experience, the patient’s anatomy, previous abdominal surgery, whether the hernia is recurrent or bilateral and other clinical considerations.</p>
                <p>Neither technique is automatically better for every patient. A specialist consultation helps determine the most suitable method.</p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Robotic */}
      <Section id="robotic" tone="white" eyebrow="Robotic hernia surgery" title="Robotic Hernia Surgery at Sunrise Hospital">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_.9fr]">
          <Reveal className="space-y-4 text-lg leading-relaxed text-muted">
            <p>Robotic-assisted surgery is an advanced form of minimally invasive surgery in which the surgeon controls specialised instruments through a robotic platform.</p>
            <p>The system provides a magnified three-dimensional view of the surgical area and allows controlled movement of the instruments. The surgeon remains responsible for the procedure and operates the system from the console.</p>
            <h3 className="pt-4 text-2xl font-semibold tracking-[-0.02em] text-ink">How Does Robotic Hernia Surgery Work?</h3>
            <p>After the patient receives anaesthesia, the surgical team creates access to the operating area through small incisions. The robotic camera and instruments are positioned, and the surgeon performs the repair by controlling the instruments from the console.</p>
            <p>Depending on the type of hernia and the planned approach, the surgeon may reposition the protruding tissue, close the defect and reinforce the abdominal wall with mesh.</p>
          </Reveal>
          <Reveal delay={0.1} className="space-y-5">
            <div className="rounded-[28px] bg-mist p-7 ring-1 ring-line">
              <h3 className="text-xl font-extrabold text-ink">Potential Benefits of Robotic-Assisted Repair</h3>
              <p className="mt-2 text-muted">For appropriately selected patients, robotic-assisted surgery may offer:</p>
              <ul className="mt-4 space-y-2">{roboticBenefits.map((b) => <li key={b} className="flex gap-2 text-ink"><Dot />{b}</li>)}</ul>
              <p className="mt-4 text-sm text-muted">The benefits depend on the procedure and the individual patient. Robotic surgery does not guarantee fewer complications or faster recovery, and it is not necessary for every hernia.</p>
            </div>
            <div className="rounded-[28px] bg-sun/30 p-7 ring-1 ring-sun">
              <h3 className="text-xl font-extrabold text-ink">Is Robotic Hernia Surgery Suitable for Everyone?</h3>
              <p className="mt-2 text-ink/80">No. The surgeon evaluates the type of hernia, its size and complexity, previous surgical history, general health and other relevant factors before recommending robotic-assisted repair.</p>
              <p className="mt-2 text-ink/80">During consultation, patients can discuss the expected benefits, risks, alternatives and costs of the available surgical approaches.</p>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Why Sunrise */}
      <Section eyebrow="Why Sunrise" title="Why Choose Sunrise Hospital for Hernia Surgery?" intro="Selecting a hospital for hernia surgery involves considering the experience of the surgical team, the available treatment options, surgical technology and post-operative care. Sunrise Hospital, Kochi, offers:">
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
      </Section>

      {/* Specialist */}
      <Section id="specialist" tone="white" eyebrow="Our specialist" title="Meet Our Hernia Surgery Specialist">
        <Reveal>
          <article className="grid gap-8 rounded-[32px] bg-mist p-7 ring-1 ring-line md:p-10 lg:grid-cols-[260px_1fr]">
            <div className="grid aspect-[4/5] max-w-[260px] place-items-center rounded-[24px] bg-gradient-to-br from-peacock to-ink text-white" aria-hidden>
              <span className="font-display text-7xl font-semibold tracking-[-0.04em]">PJ</span>
            </div>
            <div>
              <h3 className="text-3xl font-semibold tracking-[-0.03em] text-ink">Dr. Prasanth J</h3>
              <p className="mt-1 text-lg font-bold text-peacock-600">Consultant – Minimal Access, General & Bariatric Surgery</p>
              <p className="mt-4 max-w-[70ch] text-lg text-muted">Dr. Prasanth J is a surgeon at Sunrise Hospital with expertise in minimal access surgery, general surgery, robotic surgery and hernia and abdominal wall reconstruction.</p>
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                <div><h4 className="font-extrabold text-ink">His listed qualifications include:</h4><ul className="mt-3 space-y-2">{quals.map((q) => <li key={q} className="flex gap-2 text-ink"><Dot />{q}</li>)}</ul></div>
                <div><h4 className="font-extrabold text-ink">His areas of specialisation include:</h4><ul className="mt-3 space-y-2">{expertise.map((q) => <li key={q} className="flex gap-2 text-ink"><Dot />{q}</li>)}</ul></div>
              </div>
              <p className="mt-6 max-w-[70ch] text-muted">Patients seeking hernia treatment can consult the surgical team to discuss their condition, available procedures and the most appropriate treatment plan.</p>
              <p className="mt-2 text-sm text-muted">Prototype: Dr. Prasanth J’s profile page, photo and registration number are not yet on the site.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <LinkButton href="#/doctors" variant="outline">View Doctor Profile</LinkButton>
                <LinkButton href="#/book">Book an Appointment <ArrowRight size={16} weight="bold" /></LinkButton>
              </div>
            </div>
          </article>
        </Reveal>

        <h3 className="mb-2 mt-16 text-3xl font-semibold tracking-[-0.03em] text-ink">Advanced Surgical Technology & Facilities</h3>
        <Lead>Hernia surgery requires appropriate surgical infrastructure, imaging and monitoring facilities. Sunrise Hospital’s General Surgery and Laparoscopic Surgery services list specialised equipment and operating-room infrastructure to support minimally invasive procedures.</Lead>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tech.map(([t, d], i) => (
            <Reveal key={t} delay={(i % 3) * 0.06} className="h-full">
              <li className="h-full rounded-[24px] bg-mist p-6 ring-1 ring-line">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-sun/30 text-peacock-600"><Wrench size={24} weight="duotone" /></span>
                <h4 className="mt-4 text-lg font-extrabold text-ink">{t}</h4><p className="mt-2 text-[15px] text-muted">{d}</p>
              </li>
            </Reveal>
          ))}
        </ul>
      </Section>

      {/* Journey: a true sequence, so numbered */}
      <Section id="journey" eyebrow="Your journey" title="Your Hernia Surgery Journey at Sunrise Hospital" intro="Understanding the steps involved in surgery can help patients prepare for treatment and know what to expect.">
        <ol className="relative max-w-[900px] space-y-4 border-l-2 border-sun/60 pl-8">
          {journey.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.03}>
              <li className="relative rounded-[24px] bg-white p-6 ring-1 ring-line">
                <span aria-hidden className="absolute -left-[45px] top-6 grid h-8 w-8 place-items-center rounded-full border-4 border-mist bg-chrome font-display text-sm font-semibold text-ink">{i + 1}</span>
                <h3 className="text-lg font-extrabold text-ink">{t}</h3>
                <p className="mt-1.5 text-muted">{d}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </Section>

      {/* Gallery + stories: placeholders */}
      <Section tone="white" eyebrow="Gallery" title="Hernia Surgery Gallery" intro="Explore the surgical facilities and care environment at Sunrise Hospital.">
        <div className="grid gap-3 md:grid-cols-3">
          {[['surgery', 'Operating theatre'], ['centres/minimal-access', 'Minimally invasive surgery'], ['gynae/surgery', 'Surgical team']].map(([n, c]) => (
            <figure key={n} className="overflow-hidden rounded-[24px]"><img src={photo(n)} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover" /><figcaption className="bg-mist px-4 py-3 text-sm font-bold text-ink">{c}</figcaption></figure>
          ))}
        </div>
        <p className="mt-4 max-w-[75ch] text-sm text-muted">Illustrative stock photos. To be replaced with the General Surgery operating theatre, laparoscopic equipment, robotic system, surgical team and approved procedure photographs. Patient-identifiable photographs and videos only with appropriate consent.</p>
      </Section>

      <Section eyebrow="Patient testimonials & experiences" title="Patient Testimonials & Experiences">
        <div className="grid items-center gap-8 rounded-[28px] bg-white p-8 ring-1 ring-line md:p-12 lg:grid-cols-[1fr_auto]">
          <div className="max-w-[70ch] space-y-3 text-lg leading-relaxed text-muted">
            <p>Every patient’s treatment journey is different. Hear from patients who have undergone hernia evaluation and treatment at Sunrise Hospital.</p>
            <p>Our patient stories and testimonials can help visitors understand the consultation experience, treatment journey and recovery process.</p>
            <p className="text-sm">Prototype placeholder: no testimonials are shown. NMC advertising rules restrict testimonials, so Sunrise must confirm what can be published. Any story must reflect a genuine experience and must not imply that every patient will achieve the same outcome.</p>
          </div>
          <span className="grid h-24 w-24 place-items-center rounded-3xl bg-sun/40 text-ink"><VideoCamera size={44} weight="duotone" /></span>
        </div>
      </Section>

      {/* Cost */}
      <Section id="cost" tone="white" eyebrow="Cost" title="Hernia Surgery Cost in Kochi">
        <div className="grid gap-8 lg:grid-cols-2">
          <Reveal className="space-y-4 text-lg leading-relaxed text-muted">
            <p>The cost of hernia surgery in Kochi can vary depending on the type of hernia, the surgical approach and the complexity of the repair.</p>
            <p>Robotic-assisted and complex abdominal wall procedures may have different cost considerations compared with routine repairs.</p>
            <p>At Sunrise Hospital, the surgical team can assess your condition and explain the appropriate treatment options. For an accurate estimate, patients should consult the hospital after clinical evaluation.</p>
            <div className="pt-2"><LinkButton href="#/book">Request a Hernia Surgery Consultation <ArrowRight size={16} weight="bold" /></LinkButton></div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="rounded-[28px] bg-mist p-7 ring-1 ring-line md:p-9">
              <p className="font-extrabold text-ink">Factors that may influence the overall treatment cost include:</p>
              <ul className="mt-4 space-y-3">{costFactors.map((c) => <li key={c} className="flex gap-2 text-ink"><Dot />{c}</li>)}</ul>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section id="faq" eyebrow="FAQ" title="Frequently Asked Questions About Hernia Surgery">
        <div className="max-w-[900px]"><Accordion items={faqs} /></div>
      </Section>

      {/* Closing */}
      <section className="relative overflow-hidden bg-gradient-to-br from-sun to-chrome px-5 py-20 text-ink md:py-28">
        <Mark className="pointer-events-none absolute -right-8 top-1/2 h-[140%] -translate-y-1/2 opacity-30" variant="white" />
        <Reveal className="relative mx-auto max-w-[1100px]">
          <h2 className="max-w-[20ch] text-[clamp(2.2rem,5.4vw,4.4rem)] font-semibold leading-[1] tracking-[-0.04em]">Consult a Hernia Surgeon at Sunrise Hospital, Kochi</h2>
          <div className="mt-6 max-w-[62ch] space-y-4 text-xl font-semibold leading-relaxed text-ink/85">
            <p>Do not ignore a persistent abdominal or groin swelling. Early medical evaluation can help identify the type of hernia and determine the most appropriate treatment approach.</p>
            <p>At Sunrise Hospital, our surgical team provides evaluation and treatment options that include open, laparoscopic and robotic-assisted hernia repair.</p>
            <p>Take the next step towards appropriate treatment and personalised surgical care.</p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <LinkButton href="#/book" size="lg" variant="ink">Book an Appointment <ArrowRight size={18} weight="bold" /></LinkButton>
            <LinkButton href={`tel:${GROUP_TEL}`} size="lg" variant="outline">Call Sunrise Hospital · {GROUP_PHONE}</LinkButton>
            <LinkButton href={GROUP_WA} target="_blank" rel="noopener" size="lg" variant="outline">WhatsApp Us</LinkButton>
          </div>
        </Reveal>
      </section>
    </Page>
  )
}
