import { motion, AnimatePresence } from 'motion/react'
import { ArrowUpRight, MapPin, Phone, SealCheck, Siren } from '@phosphor-icons/react'
import { useState } from 'react'
import { hospitals } from '../data'
import { Mark } from '../components/ui/logo'
import { Eyebrow, Reveal } from '../components/ui/reveal'
import { CountUp } from '../components/ui/count-up'
import { Marquee } from '../components/ui/marquee'
import { specialities } from '../data'
import { cn } from '../lib/cn'

/** Expanding hospital panels (skiper "expandable gallery" pattern). */
export function Network() {
  const [active, setActive] = useState(0)
  return (
    <section id="hospitals" className="relative scroll-mt-24 px-5 pb-24 pt-10 md:pb-32">
      <div className="mx-auto max-w-[1320px]">
        <div className="mb-12 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <Reveal>
            <Eyebrow>Our six-hospital network</Eyebrow>
            <h2 className="max-w-[20ch] text-[clamp(2.2rem,5vw,4.2rem)] font-semibold leading-[1] tracking-[-0.035em] text-ink">One Group. Six Hospitals. A Shared Commitment to Care.</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-[44ch] text-lg leading-relaxed text-muted">From our founding location in Kochi to our growing presence across Kerala, Sunrise has developed a network of hospitals serving diverse communities.</p>
          </Reveal>
        </div>

        <div className="flex h-auto flex-col gap-3 lg:h-[560px] lg:flex-row">
          {hospitals.map((h, i) => {
            const on = active === i
            return (
              <motion.article
                key={h.id}
                layout
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                transition={{ type: 'spring', stiffness: 200, damping: 30 }}
                className={cn('on-dark relative isolate overflow-hidden rounded-[28px] text-white', on ? 'min-h-[420px] lg:flex-[4]' : 'min-h-[88px] lg:min-h-0 lg:flex-1')}
                style={{ background: `linear-gradient(160deg, ${h.hue[0]}, ${h.hue[1]})` }}
              >
                <div aria-hidden className="grain absolute inset-0" />
                <Mark className={cn('pointer-events-none absolute right-0 top-1/2 h-[130%] -translate-y-1/2 origin-right opacity-25 transition-[transform,opacity] duration-[1.2s]', on && 'scale-110 opacity-40')} />
                <button
                  onClick={() => setActive(i)}
                  aria-expanded={on}
                  aria-controls={`hosp-${h.id}`}
                  className="absolute inset-0 z-10 lg:pointer-events-none"
                  aria-label={`${h.town} hospital details`}
                />
                {/* collapsed label */}
                <div className={cn('absolute inset-0 flex items-center gap-4 px-6 transition-opacity duration-300 lg:flex-col lg:items-start lg:justify-end lg:pb-7', on ? 'pointer-events-none opacity-0' : 'opacity-100')}>
                  <span className="font-display text-2xl font-semibold tracking-tight lg:origin-bottom-left lg:-rotate-90 lg:translate-x-8 lg:whitespace-nowrap lg:text-3xl">{h.town}</span>
                  <span className="ml-auto text-sm font-semibold text-white/70 lg:hidden">{h.district}</span>
                </div>
                <AnimatePresence>
                  {on && (
                    <motion.div
                      id={`hosp-${h.id}`}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0, transition: { delay: 0.18, duration: 0.5 } }}
                      exit={{ opacity: 0, transition: { duration: 0.1 } }}
                      className="relative z-20 flex h-full flex-col p-7 [container-type:inline-size] md:p-9"
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-wider backdrop-blur">{h.district}</span>
                        {h.nabh && <span className="inline-flex items-center gap-1 rounded-full bg-sun px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-ink"><SealCheck size={14} weight="fill" /> NABH</span>}
                      </div>
                      {/* Sized from the panel width (container units) and the name length so long names such as Changaramkulam never clip. */}
                      <h3 style={{ fontSize: `clamp(2rem, ${Math.min(14, 100 / (h.town.length * 0.6)).toFixed(2)}cqw, 5.5rem)` }} className="mt-auto max-w-full pt-10 font-display font-semibold leading-[1.05] tracking-[-0.04em]">{h.town}</h3>
                      <p lang="ml" className="font-ml text-2xl text-white/70">{h.ml}</p>
                      <p className="mt-3 text-white/85">{h.note}</p>
                      <dl className="mt-6 grid gap-3 text-[15px] sm:grid-cols-2">
                        <div className="flex gap-2"><dt className="sr-only">Address</dt><MapPin size={18} weight="fill" className="mt-0.5 shrink-0 text-sun" /><dd>{h.address ?? 'Address to be confirmed'}</dd></div>
                        <div className="flex gap-2"><dt className="sr-only">Phone</dt><Phone size={18} weight="fill" className="mt-0.5 shrink-0 text-sun" /><dd>{h.tel ? <a className="relative z-30 underline-offset-4 hover:underline" href={`tel:${h.tel}`}>{h.phone}</a> : 'Number to be confirmed'}</dd></div>
                        <div className="flex gap-2"><dt className="sr-only">Emergency</dt><Siren size={18} weight="fill" className="mt-0.5 shrink-0 text-sun" /><dd>Emergency 24×7 · OP Mon–Sat</dd></div>
                      </dl>
                      <a href={`#/hospitals/${h.id}`} className="relative z-30 mt-7 inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-3 font-bold text-ink transition-colors hover:bg-sun">
                        Visit {h.town} hospital <ArrowUpRight size={18} weight="bold" />
                      </a>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            )
          })}
        </div>
        <Reveal className="mt-10 max-w-[62ch]">
          <p className="text-lg leading-relaxed text-muted">Each hospital contributes to the larger Sunrise network through its medical teams, speciality services and healthcare facilities.</p>
          <p className="mt-3 text-lg leading-relaxed text-muted">Our network allows us to bring the Sunrise philosophy and medical expertise closer to the communities we serve.</p>
          <a href="#/hospitals" className="mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-sun px-5 font-bold text-ink transition-colors hover:bg-chrome">Explore All Six Hospitals <ArrowUpRight size={18} weight="bold" /></a>
        </Reveal>
      </div>
    </section>
  )
}

export function Stats() {
  const items = [
    { n: 2005, label: 'Caring for Kerala since', plain: true },
    { n: 6, label: 'Hospitals across Kerala' },
    { n: 37, label: 'Specialities and departments' },
    { n: 24, suffix: '×7', label: 'Emergency care, every hospital' },
  ]
  return (
    <section aria-label="Sunrise in numbers" className="border-y border-line bg-white">
      <div className="mx-auto grid max-w-[1320px] grid-cols-2 divide-line md:grid-cols-4 md:divide-x">
        {items.map((s, i) => (
          <div key={i} className="px-6 py-10 md:px-10">
            <p className="font-display text-[clamp(2.6rem,5vw,4.2rem)] font-semibold leading-none tracking-[-0.04em] text-ink">
              {s.plain ? s.n : <CountUp to={s.n} suffix={s.suffix} />}
            </p>
            <p className="mt-2 text-[15px] font-semibold text-muted">{s.label}</p>
          </div>
        ))}
      </div>
      <div className="border-t border-line py-5">
        <Marquee duration={55}>
          {specialities.map((s) => (
            <span key={s} className="flex items-center gap-4 whitespace-nowrap font-display text-xl font-medium text-ink/80">
              {s} <span className="h-2 w-2 rounded-full bg-chrome" aria-hidden />
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  )
}
