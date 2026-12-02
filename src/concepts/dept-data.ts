import { allDoctors } from '../content'
import { conditions, facilities, faqs, procedures, services, specialistSlugs, why } from '../pages/DeptGynae'

/**
 * Shared content for the three department-page concepts: the Gynaecology page copy (client PDF, verbatim),
 * so the comparison is about structure and feel. Real structure would read this from the department record.
 */
export const dept = {
  slug: 'gynaecology',
  name: 'Gynaecology, Obstetrics & Infertility',
  short: 'Gynaecology, obstetrics and infertility',
  intro: 'Comprehensive women’s healthcare at every stage of life. Every woman deserves healthcare that understands her individual needs, supports her well-being and helps her make informed decisions about her health.',
  about: 'From routine gynaecological consultations and pregnancy care to complex laparoscopic procedures, fibroid treatment and fertility-related services, our team focuses on personalised care at every stage of a woman’s life.',
  quote: 'At Sunrise, we believe that informed decisions, timely medical attention and compassionate support are essential to better women’s health.',
  closing: 'Our specialists help patients understand their diagnosis and discuss suitable treatment options before proceeding with care.',
  services, conditions, procedures, why, facilities,
  faqs,
  doctors: specialistSlugs.map((s) => allDoctors.find((d) => d.slug === s)).filter(Boolean) as typeof allDoctors,
}
export const gp = (n: string) => `${import.meta.env.BASE_URL}images/gynae/${n}.jpg`
