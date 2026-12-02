/* ------------------------------------------------------------------ *
 * Site map v2 ("Sunrise — Site map v2", Figma node 69:193), as data.  *
 * `siteTree` drives the mega menu, section hub pages, breadcrumbs and *
 * the HTML sitemap. `pages` holds the content of the generic pages;   *
 * pages with their own components (doctors, book, specialities, ...)  *
 * are routed in App.tsx and only appear in the tree.                  *
 * `confirm` = dashed amber box in the Figma map (needs Sunrise's      *
 * confirmation before design/launch).                                 *
 * ------------------------------------------------------------------ */

export type Item = { t: string; d: string }
export type Block =
  | { type: 'cards'; h: string; items: Item[] }
  | { type: 'steps'; h: string; items: Item[] }
  | { type: 'quotes'; h: string; note: string; items: { t: string; who: string }[] }
  | { type: 'videos'; h: string; note: string; items: string[] }
  | { type: 'downloads'; h: string; items: Item[] }
  | { type: 'faqs'; h: string }
  | { type: 'numbers'; h: string }
  | { type: 'gallery'; h: string }
export type PageDef = { title: string; intro: string; blocks?: Block[]; form?: string; confirm?: string }

export type NavNode = { path: string; title: string; note?: string; confirm?: boolean; tone?: 'teal' | 'yellow'; children?: NavNode[] }
const n = (path: string, title: string, note?: string, confirm?: boolean): NavNode => ({ path, title, note, confirm })

export const siteTree: NavNode[] = [
  { path: '/about', title: 'About Sunrise', tone: 'teal', children: [
    n('/about/history', 'Our journey / history'), n('/about/chairman', 'Chairman’s message'), n('/about/vision', 'Vision, mission & values'),
    n('/about/leadership', 'Leadership team'), n('/about/management', 'Management team'), n('/about/awards', 'Awards & achievements', 'factual, dated'),
    n('/about/foundation', 'Sunrise Foundation', 'CSR activities'), n('/about/initiatives', 'Initiatives', 'Pharmacy, Sunrise Select'), n('/careers', 'Careers', 'openings + apply'),
  ] },
  { path: '/hospitals', title: 'Our Hospitals', tone: 'teal', note: 'network + map' },
  { path: '/specialities', title: 'Specialities', tone: 'yellow', note: 'departments A–Z', children: [n('/specialities/centres-of-excellence', 'Centres of excellence', 'IVF, kidney transplant, minimal access surgery')] },
  { path: '/treatments', title: 'Treatments', tone: 'yellow', note: '50–100 · available at…' },
  { path: '/symptoms', title: 'Symptoms', tone: 'yellow', note: 'body-area filter' },
  { path: '/doctors', title: 'Find a Doctor', tone: 'yellow', children: [n('/book', 'Book appointment', '4-step flow')] },
  { path: '/services', title: 'Patient Services', tone: 'yellow', children: [
    n('/services/video-consultation', 'Video consultation'), n('/services/second-opinion', 'Second opinion'), n('/services/health-checks', 'Health check packages', 'patient · international · employee'),
    n('/services/insurance', 'Insurance & TPA'), n('/services/pharmacy', 'Pharmacy & home delivery'), n('/services/home-sample-collection', 'Home sample collection'),
    n('/services/lab-reports', 'Lab reports online'), n('/services/ambulance', 'Ambulance & emergency', '24×7 numbers'), n('/services/home-care', 'Home care services'),
    n('/services/feedback', 'Feedback / grievance'), n('/services/patient-experiences', 'Patient experiences', 'testimonials + stories', true),
  ] },
  { path: '/international', title: 'International', tone: 'teal', children: [
    n('/international/patient-services', 'International patient services', 'language & insurance support'), n('/international/treatment-plan', 'Treatment plan request', 'upload reports'),
    n('/international/visa', 'Medical visa assistance'), n('/international/travel', 'Travel & accommodation'), n('/international/health-checks', 'International health checks'),
    n('/international/gulf-middle-east', 'Gulf & Middle East', 'incl. GCC'), n('/international/africa', 'Africa'), n('/international/south-asia', 'Sri Lanka & South Asia'),
    n('/international/nri-care', 'NRI Care', 'service, not region'), n('/international/coordinator', 'Coordinator / contact'), n('/international/experiences', 'International experiences', 'testimonials + success stories', true),
  ] },
  { path: '/quality', title: 'Quality & Safety', tone: 'teal', children: [
    n('/quality/accreditations', 'Accreditations', 'NABH (Kochi)'), n('/quality/jci', 'JCI accreditation', 'only with certificate', true), n('/quality/standards', 'Quality standards'),
    n('/quality/patient-safety', 'Patient safety'), n('/quality/infection-control', 'Infection control'), n('/quality/biomedical-waste', 'Bio-medical waste reports', 'downloads'),
    n('/quality/patient-rights', 'Patient rights & responsibilities'), n('/quality/clinical-outcomes', 'Clinical outcomes', 'no success-rate claims', true),
  ] },
  { path: '/academy', title: 'Academics', tone: 'teal', note: 'Sunrise Academy', children: [
    n('/academy/research', 'Academic & research wing'), n('/academy/nursing', 'Nursing education'), n('/academy/training', 'Training & fellowships'),
    n('/academy/conferences', 'Conferences & CMEs'), n('/academy/videos', 'Surgery & seminar videos'), n('/academy/doctor-testimonials', 'Doctor testimonials', 'trainee voices', true),
  ] },
  { path: '/news', title: 'Newsroom', tone: 'teal', children: [
    n('/news/events', 'News & events'), n('/news/press', 'Media & press releases'), n('/news/webinars', 'Webinars'), n('/news/photo-gallery', 'Photo gallery'),
    n('/news/video-gallery', 'Video gallery'), n('/news/media-kit', 'Media kit', 'download'),
  ] },
  { path: '/health-hub', title: 'Health Hub', tone: 'teal', note: 'EN + മലയാളം', children: [n('/health-hub/faqs', 'FAQs')] },
  { path: '/contact', title: 'Contact', tone: 'teal', children: [n('/contact/emergency', 'Emergency numbers', 'all 6 hospitals'), n('/contact/locations', 'Locations map', 'directions')] },
]

export const footerCompanies: NavNode[] = [n('/companies', 'Corporate wellness programs'), n('/companies/health-checkups', 'Employee health checkups'), n('/companies/insurance', 'Insurance partnerships')]
export const footerUtility: NavNode[] = [n('/privacy', 'Privacy policy', 'DPDP notice'), n('/terms', 'Terms & conditions'), n('/downloads', 'Downloads', 'reports, brochures'), n('/accessibility', 'Accessibility'), n('/sitemap', 'HTML sitemap'), n('/search', 'Search results')]

/** Old (v1) URLs → v2. Applied by the router so earlier links and bookmarks keep working. */
export const redirects: Record<string, string> = {
  '/about-us': '/about', '/our-hospitals': '/hospitals', '/departments': '/specialities', '/patient-services': '/services', '/contact-us': '/contact',
  '/book-appointment': '/book', '/request-callback': '/book', '/blog': '/health-hub', '/teleconsultation': '/services/video-consultation',
  '/second-opinion': '/services/second-opinion', '/insurance': '/services/insurance', '/packages': '/services/health-checks',
  '/testimonials': '/services/patient-experiences', '/patient-stories': '/services/patient-experiences', '/csr': '/about/foundation',
  '/awards-accreditations': '/about/awards', '/clinical-outcomes': '/quality/clinical-outcomes', '/success-rates': '/quality/clinical-outcomes',
  '/news-events': '/news/events', '/facilities': '/hospitals', '/international/middle-east': '/international/gulf-middle-east',
}

const PH = 'Placeholder content — to be replaced with verified Sunrise information.'
const cards = (h: string, items: [string, string][]): Block => ({ type: 'cards', h, items: items.map(([t, d]) => ({ t, d })) })
const steps = (h: string, items: [string, string][]): Block => ({ type: 'steps', h, items: items.map(([t, d]) => ({ t, d })) })
const dl = (h: string, items: [string, string][]): Block => ({ type: 'downloads', h, items: items.map(([t, d]) => ({ t, d })) })
const ph = (h: string): Block => cards(h, [['Content to come', PH]])

export const pages: Record<string, PageDef> = {
  '/services': { title: 'Patient services', intro: 'Everything that makes a visit smoother, from booking to follow-up. Hospitals show the same services, filtered for their location.' },
  '/quality': { title: 'Quality & safety', intro: 'The standards, safeguards and accreditations behind care at Sunrise.' },
  '/academy': { title: 'Sunrise Academy', intro: 'Education, research and training for doctors, nurses and allied health teams.' },
  '/news': { title: 'Newsroom', intro: 'News, events, galleries and resources for the media.' },
  '/about/foundation': { title: 'Sunrise Foundation', intro: 'Community health work: camps, awareness drives and support for families who need it.', blocks: [cards('Programmes', [['Community health camps', PH], ['School health programmes', PH], ['Blood donation drives', PH]])] },
  '/about/initiatives': { title: 'Initiatives', intro: 'Programmes that extend Sunrise’s care beyond the hospital.', blocks: [cards('Initiatives', [['Sunrise Pharmacy', PH], ['Sunrise Select', PH]])] },
  '/careers': { title: 'Careers at Sunrise', intro: 'Join a growing hospital group. Open roles across clinical, nursing and support teams.', blocks: [cards('Open roles', [['Staff nurse', 'Multiple hospitals · Full time'], ['Consultant — General Surgery', 'Kochi · Full time'], ['Front-office executive', 'Calicut · Full time']])], form: 'Apply / careers enquiry' },

  '/specialities/centres-of-excellence': { title: 'Centres of excellence', intro: 'Focused centres that bring several departments together around one kind of care.', blocks: [cards('Centres', [['IVF centre', 'Fertility assessment and assisted reproduction.'], ['Kidney transplant', 'Evaluation, surgery and long-term follow-up.'], ['Minimal access surgery', 'Laparoscopic and keyhole procedures across specialities.']])] },

  '/services/video-consultation': { title: 'Video consultation', intro: 'See a Sunrise doctor by video from home.', blocks: [steps('How it works', [['Request', 'Tell us the department and a convenient time.'], ['Confirm', 'We confirm the doctor and send a link.'], ['Consult', 'Meet the doctor by video and receive an e-prescription.']])], form: 'Video consultation request' },
  '/services/second-opinion': { title: 'Second opinion', intro: 'Share your reports and get a specialist’s view before you decide on treatment.', blocks: [steps('How it works', [['Send reports', 'Upload or share your reports with our team.'], ['Doctor review', 'A specialist reviews your case.'], ['Written opinion', 'You receive a plan in writing, with options.']])], form: 'Second opinion request' },
  '/services/insurance': { title: 'Insurance & TPA', intro: 'Cashless treatment is available with many insurers and TPAs. Bring your card and photo ID.', blocks: [steps('How cashless works', [['Show your card', 'At the insurance desk with photo ID.'], ['Pre-authorisation', 'Our team sends the request to your insurer.'], ['Treatment', 'Approved costs are billed to the insurer; you pay anything not covered.']]), ph('Insurers and TPAs')] },
  '/services/pharmacy': { title: 'Pharmacy & home delivery', intro: 'In-house pharmacy at each hospital, with delivery to your home.', blocks: [cards('What we offer', [['In-hospital pharmacy', 'Open with the hospital.'], ['Home delivery', 'Send your prescription and we deliver. ' + PH]])], form: 'Pharmacy delivery request' },
  '/services/home-sample-collection': { title: 'Home sample collection', intro: 'A technician collects your blood sample at home; the report is shared online.', blocks: [steps('How it works', [['Book', 'Choose tests and a time slot.'], ['Collect', 'A trained technician visits.'], ['Report', 'Reports by SMS or WhatsApp.']])], form: 'Home sample collection request' },
  '/services/lab-reports': { title: 'Lab reports online', intro: 'Get your reports by SMS or WhatsApp link once ready.', blocks: [steps('How to get your report', [['Registered mobile', 'Reports are sent to the number given at registration.'], ['Link', 'Open the secure link and verify with an OTP.'], ['Collect', 'Printed reports are also available at the hospital.']])], confirm: 'Added back from v1. Patient login/OTP flow to be specified with LinQMD.' },
  '/services/ambulance': { title: 'Ambulance & emergency', intro: 'Emergency departments are open 24×7 at every Sunrise hospital.', blocks: [{ type: 'numbers', h: 'Emergency numbers' }] },
  '/services/home-care': { title: 'Home care services', intro: 'Nursing, physiotherapy and follow-up care at home after discharge.', blocks: [cards('Services', [['Nursing care', PH], ['Physiotherapy at home', PH], ['Post-surgery follow-up', PH]])], form: 'Home care enquiry' },
  '/services/feedback': { title: 'Feedback / grievance', intro: 'Tell us what went well and what did not. We respond to every grievance.', blocks: [steps('What happens next', [['Submit', 'Share your feedback or grievance.'], ['Review', 'The patient relations team reviews it.'], ['Reply', 'We respond within a stated time. ' + PH]])], form: 'Feedback / grievance' },
  '/services/patient-experiences': { title: 'Patient experiences', intro: 'Stories shared by patients and families, with written consent.', confirm: 'Dashed in site map v2: NMC review needed before any testimonial or story goes live.', blocks: [{ type: 'quotes', h: 'In their words', note: PH, items: [{ t: 'Patient story to be added after consent is recorded.', who: 'Patient, Kochi' }, { t: 'Patient story to be added after consent is recorded.', who: 'Patient, Calicut' }] }, { type: 'videos', h: 'Video experiences', note: PH, items: ['Video 1', 'Video 2'] }] },

  '/international/patient-services': { title: 'International patient services', intro: 'Language, insurance and coordination support for patients from outside India.', blocks: [cards('Support', [['Languages', 'Interpreters for Arabic, English and others. ' + PH], ['Insurance', 'Help with international insurers and direct billing where available.'], ['Coordinator', 'One person from first enquiry to discharge.']])] },
  '/international/treatment-plan': { title: 'Treatment plan request', intro: 'Send your reports. A doctor reviews them and replies with a treatment plan and estimate.', blocks: [steps('How it works', [['Upload reports', 'Share scans and reports securely.'], ['Doctor review', 'A Sunrise specialist reviews them.'], ['Plan & estimate', 'You receive a plan and cost estimate in writing.']])], form: 'Treatment plan request' },
  '/international/visa': { title: 'Medical visa assistance', intro: 'Invitation letters and documentation guidance for a medical visa.', blocks: [steps('Process', [['Share passport details', 'For the invitation letter.'], ['Letter issued', 'We prepare the hospital invitation.'], ['Apply', 'You apply with the Indian mission. ' + PH]])] },
  '/international/travel': { title: 'Travel & accommodation', intro: 'Airport pick-up, local transport and a place to stay near the hospital.', blocks: [cards('Arranged for you', [['Airport pick-up', PH], ['Accommodation', PH], ['Local transport', PH]])] },
  '/international/gulf-middle-east': { title: 'Gulf & Middle East', intro: 'Care for patients from the GCC and the wider Middle East, with Arabic-speaking support.', blocks: [cards('For Gulf patients', [['Arabic-speaking coordinators', PH], ['Travel from the Gulf', 'Direct flights to Kochi and Calicut. ' + PH], ['Insurance and sponsorship', PH]])], form: 'Gulf & Middle East enquiry' },
  '/international/africa': { title: 'Africa', intro: 'Medical visa guidance, airport support and a single point of contact for patients from Africa.', blocks: [cards('For African patients', [['Visa guidance', PH], ['Airport support', PH], ['Single coordinator', PH]])], form: 'Africa enquiry' },
  '/international/south-asia': { title: 'Sri Lanka & South Asia', intro: 'Care for patients from Sri Lanka, the Maldives and neighbouring countries.', blocks: [ph('Regional services')], form: 'South Asia enquiry' },
  '/international/nri-care': { title: 'NRI Care', intro: 'Care for non-resident Keralites visiting home, and a way to arrange treatment for family members here.', blocks: [cards('NRI services', [['Visit-home health checks', PH], ['Care for parents in Kerala', PH], ['Remote family coordination', PH]])], form: 'NRI Care enquiry' },
  '/international/coordinator': { title: 'International coordinator', intro: 'Speak to the team that looks after international patients.', blocks: [cards('Reach us', [['WhatsApp', PH], ['Email', PH]])], form: 'Contact the coordinator' },
  '/international/experiences': { title: 'International experiences', intro: 'Experiences shared by international patients, with consent.', confirm: 'Dashed in site map v2: NMC review needed before any testimonial or success story goes live.', blocks: [{ type: 'quotes', h: 'In their words', note: PH, items: [{ t: 'Story to be added after consent is recorded.', who: 'International patient' }] }] },

  '/quality/accreditations': { title: 'Accreditations', intro: 'Recognition of the quality and safety standards we follow.', blocks: [cards('Accreditations', [['NABH — Sunrise Kochi', 'National Accreditation Board for Hospitals & Healthcare Providers.'], ['Other hospitals', 'Status to be confirmed by Sunrise.']])] },
  '/quality/jci': { title: 'JCI accreditation', intro: 'Joint Commission International accreditation.', confirm: 'Dashed in site map v2: publish this page only if Sunrise holds the certificate.', blocks: [ph('Certificate details')] },
  '/quality/standards': { title: 'Quality standards', intro: 'The protocols and audits that keep care consistent across hospitals.', blocks: [cards('How we work', [['Clinical protocols', PH], ['Internal audits', PH], ['Continuous improvement', PH]])] },
  '/quality/patient-safety': { title: 'Patient safety', intro: 'How we reduce avoidable harm.', blocks: [cards('Safety practices', [['Patient identification', PH], ['Safe surgery checklist', PH], ['Medication safety', PH]])] },
  '/quality/infection-control': { title: 'Infection control', intro: 'Hygiene, sterilisation and surveillance practices.', blocks: [cards('Practices', [['Hand hygiene', PH], ['Sterilisation', PH], ['Surveillance', PH]])] },
  '/quality/biomedical-waste': { title: 'Bio-medical waste reports', intro: 'How we handle and report bio-medical waste.', blocks: [dl('Reports', [['Annual bio-medical waste report', 'PDF · ' + PH]])] },
  '/quality/patient-rights': { title: 'Patient rights & responsibilities', intro: 'What you can expect from us and what we ask of you.', blocks: [cards('Your rights', [['Information', 'To be told about your condition and options in plain language.'], ['Consent', 'To agree before treatment.'], ['Privacy', 'To have your records kept confidential.']])] },
  '/quality/clinical-outcomes': { title: 'Clinical outcomes', intro: 'How Sunrise measures and reports the quality of care.', confirm: 'Dashed in site map v2: “no success-rate claims”. This page describes how quality is measured and shows no outcome percentages. NMC review needed.', blocks: [cards('What we track', [['Infection prevention', 'Surveillance of hospital-acquired infections.'], ['Patient safety events', 'Reporting and review of incidents.'], ['Patient feedback', 'Structured feedback after discharge.']])] },

  '/academy/research': { title: 'Academic & research wing', intro: 'Research and academic activity across Sunrise hospitals.', blocks: [ph('Research areas')] },
  '/academy/nursing': { title: 'Nursing education', intro: 'Training programmes for nurses.', blocks: [ph('Programmes')] },
  '/academy/training': { title: 'Training & fellowships', intro: 'Clinical training and fellowships for doctors.', blocks: [ph('Programmes')] },
  '/academy/conferences': { title: 'Conferences & CMEs', intro: 'Continuing medical education events hosted by Sunrise Academy.', blocks: [cards('Upcoming', [['CME programme', PH]])] },
  '/academy/videos': { title: 'Surgery & seminar videos', intro: 'Recorded surgeries and seminars for medical professionals.', blocks: [{ type: 'videos', h: 'Videos', note: PH, items: ['Video 1', 'Video 2', 'Video 3'] }] },
  '/academy/doctor-testimonials': { title: 'Doctor testimonials', intro: 'Voices of trainees who have studied at Sunrise Academy.', confirm: 'Dashed in site map v2: confirm with Sunrise and NMC guidance.', blocks: [{ type: 'quotes', h: 'Trainee voices', note: PH, items: [{ t: 'Trainee testimonial to be added with consent.', who: 'Trainee doctor' }] }] },

  '/news/events': { title: 'News & events', intro: 'Health camps, awareness days and announcements from across the group.', blocks: [cards('Latest', [['Health camp', PH], ['Awareness week', PH]])] },
  '/news/press': { title: 'Media & press releases', intro: 'Press releases and coverage.', blocks: [ph('Press releases')] },
  '/news/webinars': { title: 'Webinars', intro: 'Live and recorded sessions by Sunrise doctors.', blocks: [{ type: 'videos', h: 'Webinars', note: PH, items: ['Webinar 1', 'Webinar 2'] }] },
  '/news/photo-gallery': { title: 'Photo gallery', intro: 'Photos from Sunrise hospitals, events and camps.', blocks: [{ type: 'gallery', h: 'Gallery' }] },
  '/news/video-gallery': { title: 'Video gallery', intro: 'Videos from Sunrise hospitals and events.', blocks: [{ type: 'videos', h: 'Videos', note: PH, items: ['Video 1', 'Video 2', 'Video 3'] }] },
  '/news/media-kit': { title: 'Media kit', intro: 'Logos, brand guidelines and fact sheet for journalists.', blocks: [dl('Downloads', [['Logo pack', 'ZIP · ' + PH], ['Fact sheet', 'PDF · ' + PH]])] },

  '/health-hub/faqs': { title: 'FAQs', intro: 'Quick answers to common questions.', blocks: [{ type: 'faqs', h: 'Frequently asked questions' }] },
  '/contact/emergency': { title: 'Emergency numbers', intro: 'Every Sunrise hospital runs a 24×7 emergency department. Call the hospital nearest to you.', blocks: [{ type: 'numbers', h: 'Emergency numbers' }] },

  '/companies': { title: 'Corporate wellness programmes', intro: 'Health programmes for employees: check-ups, camps and on-site clinics.', blocks: [cards('What we offer', [['Employee health checkups', 'Packages for teams of any size.'], ['On-site health camps', PH], ['Insurance partnerships', 'Help with group insurance claims and cashless care.']])], form: 'Corporate wellness enquiry' },
  '/companies/insurance': { title: 'Insurance partnerships', intro: 'Group insurance and TPA partnerships for companies and their employees.', blocks: [ph('Partner list')], form: 'Insurance partnership enquiry' },

  '/privacy': { title: 'Privacy notice', intro: 'How Sunrise uses the details you share on this website.', blocks: [cards('In short', [['What we collect', 'Name, phone number and the request you make.'], ['How we use it', 'Only to respond to your request, with your consent.'], ['Your rights', 'You can ask to see, correct or delete your data. ' + PH]])] },
  '/terms': { title: 'Terms & conditions', intro: 'The terms for using this website.', blocks: [ph('Terms')] },
  '/downloads': { title: 'Downloads', intro: 'Reports and brochures.', blocks: [dl('Available', [['Hospital brochure', 'PDF · ' + PH], ['Health check packages', 'PDF · ' + PH]])] },
  '/accessibility': { title: 'Accessibility', intro: 'Our commitment to a website everyone can use.', blocks: [cards('What we do', [['Keyboard and screen-reader support', 'Pages can be used without a mouse.'], ['Readable text', 'Clear type and contrast.'], ['Tell us', 'Report problems through the Contact page.']])] },
}

export const nodeTitle = (path: string): string | undefined => {
  const walk = (nodes: NavNode[]): string | undefined => {
    for (const x of nodes) { if (x.path === path) return x.title; const c = x.children && walk(x.children); if (c) return c }
  }
  return walk([...siteTree, ...footerCompanies, ...footerUtility])
}
/** Top-level section a path belongs to, including children whose URL is outside the section's prefix (/book → Find a Doctor, /careers → About). */
export const sectionOf = (path: string) => siteTree.find((s) => path === s.path || path.startsWith(`${s.path}/`) || s.children?.some((c) => c.path === path))
