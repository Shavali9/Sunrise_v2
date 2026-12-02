import { ArrowRight } from '@phosphor-icons/react'
import { Link } from '../router'
import { ConceptBar, concepts, useConceptTitle } from './shell'

const principles = [
  ['Content model first', 'Departments, doctors, treatments and hospitals are structured data. A redesign changes the skin, not the site.'],
  ['Tokens, not one-offs', 'Colour, type and spacing come from a small token set, so a future refresh is a token change.'],
  ['Accessible by default', 'WCAG 2.2 AA contrast, keyboard use, 44px touch targets and reduced-motion support in every direction.'],
  ['No trend dependence', 'No glass effects or scroll-jacking in the structure. Motion is optional and never carries information.'],
  ['Mobile and Malayalam ready', 'Designed at 390px first, with room for Malayalam text that runs longer than English.'],
]

export function ConceptsIndex() {
  useConceptTitle('Design concepts')
  return (
    <>
      <ConceptBar />
      <main id="main" tabIndex={-1} className="min-h-screen bg-mist px-5 py-14 outline-none md:py-20">
        <div className="mx-auto max-w-[1100px]">
          <p className="text-[13px] font-extrabold uppercase tracking-[.16em] text-peacock-600">Sunrise Group of Hospitals · homepage directions</p>
          <h1 className="mt-3 max-w-[18ch] text-[clamp(2.2rem,5vw,4rem)] font-bold leading-[1.02] tracking-[-0.03em] text-ink">Three directions for the Sunrise website.</h1>
          <p className="mt-5 max-w-[62ch] text-lg leading-relaxed text-muted">Each homepage uses the same real content (departments, doctors, hospitals, articles), so the comparison is about structure and feel, not copy. Photographs are illustrative stock. The current sunrise design remains the fourth option.</p>

          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {concepts.map((c) => (
              <li key={c.id} className="flex flex-col rounded-3xl bg-white p-6 ring-1 ring-line">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink font-bold text-white">{c.n}</span>
                <h2 className="mt-5 text-2xl font-bold text-ink">{c.name}</h2>
                <p className="mt-2 text-[16px] leading-relaxed text-muted">{c.line}</p>
                <p className="mt-4 text-sm font-bold text-ink/60">Draws on: {c.refs}</p>
                <Link to={`/concepts/${c.id}`} className="mt-6 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-sun font-bold text-ink hover:bg-sun-300">View homepage <ArrowRight size={18} weight="bold" /></Link>
                <Link to={`/concepts/${c.id}/department`} className="mt-2 inline-flex h-12 items-center justify-center gap-2 rounded-full font-bold text-ink ring-1 ring-line hover:ring-peacock-600">View department page</Link>
              </li>
            ))}
          </ul>

          <h2 className="mt-16 text-2xl font-bold text-ink">What every direction shares (built for 10 years)</h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {principles.map(([t, d]) => (
              <li key={t} className="rounded-2xl bg-white p-5 ring-1 ring-line"><h3 className="font-extrabold text-ink">{t}</h3><p className="mt-1 text-[15px] leading-relaxed text-muted">{d}</p></li>
            ))}
          </ul>
        </div>
      </main>
    </>
  )
}
