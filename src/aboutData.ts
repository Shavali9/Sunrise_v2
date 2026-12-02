/**
 * Content copied from the existing Sunrise "About us" page (sunrisehospitalcochin.com/our_team).
 * Text is verbatim. Source inconsistencies to confirm with Sunrise before launch:
 *  - the intro says "eight hospitals … over 250 specialist doctors"; the Doctors page says 7 hospitals and 300+ doctors;
 *    the counter says 240+ doctors. Our network pages list six hospitals.
 *  - the stats and "Kerala's fastest growing" line are promotional claims (NMC review).
 */
export const about = {
  title: 'Committed to Healing and Lasting Recovery',
  paras: [
    'Sunrise Group of Hospitals was born from a belief that quality healthcare should not be a privilege — it should be a right. Founded in 2005 by Dr. Hafeez Rahman Padiyath and Mrs. Parveen Hafeez, Sunrise began as a centre of excellence for minimally invasive surgery and gynaecology in Kochi. Today, it has grown into Kerala\'s fastest growing multi-speciality hospital network — eight hospitals, 36+ specialties, and a team of over 250 specialist doctors committed to one thing: the health of every patient who walks through our doors.',
    'We have always believed that healing is as much about how you are treated as it is about what you are treated for. At Sunrise, clinical excellence is not separate from compassion — it is inseparable from it. From complex laparoscopic surgeries performed to global benchmarks, to maternity care that feels like home, to corporate health programmes that protect thousands of employees — every service we offer carries the same foundational commitment: Care Beyond Cure.',
  ],
}

export const stats: { n: number; suffix: string; label: string }[] = [
  { n: 20, suffix: '+', label: 'Years of Service' },
  { n: 20, suffix: 'M+', label: 'Patients Served' },
  { n: 240, suffix: '+', label: 'Specialist Doctors' },
  { n: 4.5, suffix: 'L+', label: 'Surgeries Performed' },
  { n: 800, suffix: '', label: 'Hospital Beds' },
]

export const chairman = {
  name: 'Dr. Hafeez Rahman Padiyath',
  role: 'Founding Chairman, Chief Gynaecologist and Laparoscopic Surgeon',
  heading: 'Chairman\'s Message',
  paras: [
    'For Sunrise, it has been 20 glorious years of caring - the pain, the labour, the sweat and blood, tears of joy and sorrow, countless ups and downs - until the present!',
    'As a doctor, and specially as a fellow human being, healthcare has always been particularly challenging and exciting for me. Dabbling with life is never easy. But the kind of fulfilment I have experienced from caring and curing countless people from Kochi, Kerala, India and beyond, is matchless.',
    'At Sunrise Hospital, we follow the decorum of placing the patient first. It\'s not the treatment of the disease per se, but the experience that comes first - the feeling of belongingness, his/her mental condition, the trust and confidence that every staff at Sunrise Hospital is out to help him/her, hold his/her hand, guide every step to achieve complete cure and heal wholly.',
    'We treat medical conditions; but we heal people, families, friends, societies, communities - just like the way the light of the sun lights up every nook and corner. We wish to touch upon the hearts of every single person who steps into our premises - the patients, the staff, people from every walk of life.',
    'For 20 years, you have put your trust in us. We are now stronger and surer of how we can continue and serve you better every single day through our most advanced treatment facilities, procedures, medications and above all, love and care.',
  ],
}

export type Member = { img: string; name: string; role: string }
export const team: Member[] = [
  { img: 'team-hafeez', name: 'Dr Hafeez Rahman Padiyath', role: 'Founding Chairman, Chief Gynaecologist and Laparoscopic Surgeon' },
  { img: 'team-parveen', name: 'Mrs. Parveen Hafeez', role: 'Managing Director, Sunrise Group of Hospitals' },
  { img: 'team-sonia', name: 'Dr Sonia Farhan PH', role: 'Additional Director, Chief Obstetrics and Gynaecologist' },
  { img: 'team-ayesha', name: 'Dr Ayesha Taniya Padiyath Hafeez', role: 'Additional Director' },
  { img: 'team-mariam', name: 'Mariam Hafeez Padiyath', role: 'Director: Group Corporate Office' },
  { img: 'team-nihal', name: 'Dr Nihal Yusuf', role: 'Consultant Plastic Surgeon & Board Member' },
  { img: 'team-ranjini', name: 'Dr Ranjini Raghavan', role: 'Medical Director, Chief ENT Consultant' },
]

export const mission = {
  intro: 'At Sunrise, world-class treatment is delivered with warmth, precision, and a genuine commitment to your recovery. Because care that goes beyond cure is not a promise - it is our practice.',
  mission: 'To provide patient-focused, ethical, and high-quality medical care using advanced technology and compassionate service.',
  vision: 'Be the beacon of world-class healthcare, delivering excellence with empathy and redefining healing for everyone through deep commitments to the motto – Care Beyond Cure.',
}
export const values: { t: string; d: string }[] = [
  { t: 'Compassion', d: 'Demonstrating empathy, kindness, and understanding towards patients and their families during times of illness and distress.' },
  { t: 'Excellence', d: 'Striving for excellence in healthcare delivery by maintaining high standards of clinical quality, patient safety, and service excellence.' },
  { t: 'Integrity', d: 'Upholding ethical principles, honesty, and transparency in all interactions and decision-making processes' },
  { t: 'Collaboration', d: 'Fostering teamwork, collaboration, and open communication among healthcare professionals, patients, and community partners to achieve optimal patient outcomes.' },
  { t: 'Innovation', d: 'Embracing innovation, creativity, and continuous improvement to enhance healthcare services, adopt new technologies, and drive advancements in medicine.' },
]

export const awards: { img: string; t: string }[] = [
  { img: 'award-5', t: 'Dubai Health Authority - Best Laparoscopic Surgeon Award' },
  { img: 'award-4', t: 'Excellence in Obstetrics & Gynaecology' },
  { img: 'award-3', t: 'World Association of Laparoscopic Surgeons' },
  { img: 'award-2', t: 'Dronacharya Award' },
  { img: 'award-1', t: 'NABH Accredited Hospitals' },
]

/** Timeline: the source lists 16 events and 16 years in the same order. */
export type Milestone = { year: number; t: string; d: string; img?: string }
export const timeline: Milestone[] = [
  { year: 2003, t: 'Iware Solutions - A software development company started in 2003', d: '' },
  { year: 2005, t: 'Launch & Start of Operations - Sunrise Hospital, Kochi', d: 'On 12 October 2005, 20-bed hospital with two departments: Gynaecology and Orthopaedics. Sunrise\'s first free medical camp held on 30 November, inaugurated by Thripunithura MLA Shri K Babu.' },
  { year: 2006, t: 'Facility Inauguration', d: 'CT Scan facility inaugurated by Dr. Azim Premji, Chairman, Wipro Ltd. — marking Sunrise\'s early commitment to diagnostic technology.', img: 'tl-facility' },
  { year: 2007, t: 'HQ Inaugration', d: 'Sunrise Hospital officially inaugurated on 11 August by late Shri Oommen Chandy, Shri Binoy Viswom, Superstar Mammootty, and prominent leaders from across Kerala.' },
  { year: 2008, t: 'Amnipatch (Dr Hafeez)', d: 'Dr. Hafeez Rahman performs Amniopatch — a novel, complex surgical procedure covered extensively across Kerala and UAE media.', img: 'tl-amnipatch' },
  { year: 2009, t: 'City Institute of Medical Sciences, Kanhangad in January 2009', d: '', img: 'tl-kanhangad' },
  { year: 2012, t: 'National Hernia Conference Held', d: 'National Hernia Conference hosted at Sunrise, inaugurated by then Health Minister Shri V.S. Sivakumar — establishing Sunrise as a centre for national-level medical discourse.', img: 'tl-hernia' },
  { year: 2013, t: 'Launch & Start of Operations - Sunrise Hospital, Changaramkulam', d: '', img: 'tl-changaramkulam' },
  { year: 2015, t: 'Dubai Health Authority Award', d: 'Dubai Health Authority Award for Information Technology received. Dr. Hafeez Rahman facilitated by the Health Attaché of the Sultanate of Oman for his services to Omani patients.' },
  { year: 2018, t: 'Kasaragod Institute Of Medical Sciences (KIMS)', d: '', img: 'tl-kasaragod' },
  { year: 2019, t: 'International Best Laparoscopic Surgeon Award', d: 'Dr. Hafeez Rahman receives the International Best Endoscopic Surgeon Award from the Asian Research Institution for Skill Trainer. Shouldercon 2019 and Medical Thoracoscopy Workshop hosted.', img: 'tl-award' },
  { year: 2022, t: 'New branch PVS Sunrise', d: '', img: 'tl-calicut' },
  { year: 2023, t: 'Pioneering Surgical Methods', d: 'Meshplasty — a new surgical method pioneered at Sunrise — successfully saves mother and child; covered in national medical media.', img: 'tl-pioneering' },
  { year: 2024, t: 'Sunrise Academy of Medical Specialities India pvt ltd (Eerattupetta)', d: '', img: 'tl-erattupetta' },
  { year: 2025, t: 'Cath Lab Inauguration', d: 'New Cath Lab inaugurated, March 2025. B Block 8th Floor expansion completed. Sunrise Haven — premium maternity suite — inaugurated on 10 December 2025.', img: 'tl-cathlab' },
  { year: 2026, t: 'Legends Go Live', d: 'LEGENDS Go Live — a 4-day International Gynaecology Conference conducted by Dr. Hafeez Rahman — held 16–19 April 2026, cementing Sunrise\'s position on the global surgical education stage.', img: 'tl-legends' },
]
