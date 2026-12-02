import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { ArrowRight } from '@phosphor-icons/react'
import { LinkButton } from '../components/ui/button'
import { useMemo, useRef } from 'react'
import { Petals } from '../components/ui/logo'
import { cn } from '../lib/cn'

const copy = {
  en: {
    eyebrow: 'Sunrise Group of Hospitals · Kerala',
    h1: ['Advancing Healthcare.', 'Transforming Lives.'], h1b: 'Building a Healthier Tomorrow.',
    lede: 'Over two decades of healthcare excellence, surgical innovation, and specialised medical expertise.',
    sub: 'From pioneering minimally invasive surgical techniques to developing a multi-specialty hospital network, Sunrise Group of Hospitals continues to shape the future of healthcare through clinical expertise, advanced technology, medical education, and compassionate care.',
    tag: 'Care Beyond Cure.', cta1: 'Explore Our Hospitals', cta2: 'Discover Our Journey',
    end: 'Care', end2: 'Beyond Cure.',
  },
  // Malayalam is a draft for native review (see CLAUDE.md).
  ml: {
    eyebrow: 'സൺറൈസ് ഗ്രൂപ്പ് ഓഫ് ഹോസ്പിറ്റൽസ് · കേരളം',
    h1: ['ആരോഗ്യരംഗത്തെ മുന്നേറ്റം.', 'ജീവിതങ്ങളിൽ മാറ്റം.'], h1b: 'ആരോഗ്യകരമായ നാളേക്കായി.',
    lede: 'രണ്ട് പതിറ്റാണ്ടിലേറെയായുള്ള ആരോഗ്യസേവന മികവും ശസ്ത്രക്രിയാ നവീകരണവും വിദഗ്ധ വൈദ്യപരിജ്ഞാനവും.',
    sub: 'കീഹോൾ ശസ്ത്രക്രിയയുടെ തുടക്കം മുതൽ മൾട്ടി-സ്പെഷ്യാലിറ്റി ആശുപത്രി ശൃംഖല വരെ — ചികിത്സാ വൈദഗ്ധ്യം, നൂതന സാങ്കേതികവിദ്യ, വൈദ്യവിദ്യാഭ്യാസം, കരുണയുള്ള പരിചരണം എന്നിവയിലൂടെ സൺറൈസ് ആരോഗ്യരംഗത്തിന്റെ ഭാവി രൂപപ്പെടുത്തുന്നു.',
    tag: 'ചികിത്സയ്ക്കപ്പുറം കരുതൽ.', cta1: 'ഞങ്ങളുടെ ആശുപത്രികൾ', cta2: 'ഞങ്ങളുടെ യാത്ര',
    end: 'ചികിത്സയ്ക്കപ്പുറം', end2: 'കരുതൽ.',
  },
}

export function Hero({ lang }: { lang: 'en' | 'ml' }) {
  const t = copy[lang]
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  const sunTop = useTransform(p, [0, 0.85], ['116vh', '70vh'])
  const sunScale = useTransform(p, [0, 0.85], [0.92, 1.12])
  const petalRot = useTransform(p, [0, 1], [0, 120])
  const petalScale = useTransform(p, [0, 0.8], [0.7, 1.35])
  const dawn = useTransform(p, [0, 0.55], [0.15, 1])
  const day = useTransform(p, [0.55, 0.9], [0, 1])
  const contentY = useTransform(p, [0, 0.45], [0, -140])
  const contentO = useTransform(p, [0.18, 0.42], [1, 0])
  const wavesY = useTransform(p, [0, 0.9], [0, 120])
  const endO = useTransform(p, [0.66, 0.86], [0, 1])
  const endY = useTransform(p, [0.66, 0.9], [40, 0])

  return (
    <section ref={ref} id="top" className={cn('relative', reduce ? 'h-auto' : 'h-[210vh]')} aria-label="Introduction">
      <div className={cn('on-dark overflow-hidden bg-ink text-white', reduce ? 'relative min-h-[100svh]' : 'sticky top-0 h-[100svh]')}>
        {/* sky */}
        <motion.div aria-hidden style={{ opacity: reduce ? 0.8 : dawn }} className="absolute inset-0 bg-[radial-gradient(120%_70%_at_50%_100%,#F7A600_0%,#E0782A_18%,#7A3B3A_34%,#0B3A45_60%,#062A33_100%)]" />
        <div aria-hidden className="grain absolute inset-0" />
        <Stars />

        {/* sun */}
        <motion.div aria-hidden style={{ top: reduce ? '86vh' : sunTop, scale: reduce ? 1 : sunScale }} className="absolute left-1/2 aspect-square w-[min(92vw,680px)] -translate-x-1/2 -translate-y-1/2">
          <motion.div style={{ rotate: petalRot, scale: petalScale }} className="absolute -inset-[30%] opacity-60">
            <Petals className="h-full w-full animate-spin-slow" />
          </motion.div>
          <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_40%,#FFF3B0_0%,#FFCC00_38%,#F7A600_78%)] shadow-[0_0_120px_40px_rgba(255,204,0,.45),0_0_320px_120px_rgba(247,166,0,.25)]" />
        </motion.div>

        {/* backwater horizon */}
        <motion.svg aria-hidden style={{ y: reduce ? 0 : wavesY }} viewBox="0 0 1440 260" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[26vh] w-full">
          <path d="M0 120 C 240 70 420 150 720 112 S 1200 60 1440 104 V260 H0Z" fill="#0B3A45" opacity=".85" />
          <path d="M0 170 C 300 120 520 200 780 160 S 1220 120 1440 160 V260 H0Z" fill="#062A33" />
          <path d="M0 200 C 360 176 560 222 840 200 S 1260 180 1440 206" fill="none" stroke="#FFCC00" strokeOpacity=".25" strokeWidth="2" />
        </motion.svg>

        {/* daylight */}
        <motion.div aria-hidden style={{ opacity: reduce ? 0 : day }} className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_60%_at_50%_70%,#FFF6CC_0%,#F3F7F7_55%)]" />

        {/* content */}
        <motion.div style={reduce ? undefined : { y: contentY, opacity: contentO }} className="relative z-10 mx-auto flex h-full max-w-[1320px] flex-col items-center justify-center px-5 pb-[10vh] pt-24 text-center">
          <h1 lang={lang} className={cn('font-semibold', lang === 'ml' ? 'font-ml text-[clamp(1.9rem,5vw,4.2rem)] leading-[1.25]' : 'text-[clamp(2.3rem,min(5.6vw,8.5vh),5.4rem)] leading-[.98] tracking-[-0.04em]')}>
            <SplitLine text={t.h1[0]} delay={0.15} />
            <SplitLine text={t.h1[1]} delay={0.25} />
            <span className="block bg-gradient-to-b from-sun to-chrome bg-clip-text pb-[.08em] text-transparent">
              <SplitLine text={t.h1b} delay={0.35} />
            </span>
          </h1>
          <motion.p lang={lang} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7, duration: 0.8 }} className="mt-7 max-w-[46ch] text-[clamp(1.05rem,1.5vw,1.25rem)] leading-relaxed text-white/80">
            {t.lede}
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }} className="mt-9 flex flex-wrap justify-center gap-3" lang={lang}>
            <LinkButton href="#/hospitals" size="lg">{t.cta1} <ArrowRight size={18} weight="bold" /></LinkButton>
            <LinkButton href="#/about/history" variant="ghost" size="lg">{t.cta2}</LinkButton>
          </motion.div>
          {reduce && <p lang={lang} className="mt-8 max-w-[60ch] text-sm leading-relaxed text-white/70">{t.sub}</p>}
        </motion.div>

        {/* closing frame */}
        {!reduce && (
          <motion.div style={{ opacity: endO, y: endY }} className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-5 text-center text-ink" lang={lang}>
            <p className={cn('font-display text-[clamp(2.6rem,7.8vw,7.6rem)] font-semibold leading-[1] tracking-[-0.04em]', lang === 'ml' && 'font-ml leading-[1.3] tracking-normal')}>{t.end}</p>
            <p className={cn('font-display text-[clamp(2.6rem,7.8vw,7.6rem)] font-semibold leading-[1] tracking-[-0.04em] text-peacock-600', lang === 'ml' && 'font-ml leading-[1.3] tracking-normal')}>{t.end2}</p>
            <p className="mt-6 max-w-[58ch] text-[clamp(.95rem,1.4vw,1.15rem)] leading-relaxed text-ink/75">{t.sub}</p>
          </motion.div>
        )}
      </div>
    </section>
  )
}

function SplitLine({ text, delay }: { text: string; delay: number }) {
  return (
    <span className="block overflow-hidden pb-[.06em]">
      <motion.span className="block" initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ delay, duration: 1, ease: [0.22, 1, 0.36, 1] }}>
        {text}
      </motion.span>
    </span>
  )
}

function Stars() {
  const stars = useMemo(() => Array.from({ length: 40 }, (_, i) => ({ x: (i * 37.7) % 100, y: (i * 23.3) % 55, s: (i % 3) + 1, d: (i % 7) * 0.6 })), [])
  return (
    <div aria-hidden className="absolute inset-0">
      {stars.map((s, i) => (
        <span key={i} className="absolute animate-pulse rounded-full bg-white/60" style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.s, height: s.s, animationDelay: `${s.d}s` }} />
      ))}
    </div>
  )
}
