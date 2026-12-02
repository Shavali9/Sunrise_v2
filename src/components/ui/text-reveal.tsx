import { motion, useScroll, useTransform, useReducedMotion, type MotionValue } from 'motion/react'
import { useRef } from 'react'

/** Scroll-linked word reveal (skiper "text reveal" pattern). */
export function TextReveal({ text, highlight = [] }: { text: string; highlight?: string[] }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 45%'] })
  const words = text.split(' ')
  return (
    <div ref={ref}>
      <p className="font-display text-[clamp(1.75rem,4.2vw,3.6rem)] font-semibold leading-[1.12] tracking-[-0.02em]">
        {words.map((w, i) => (
          <Word key={i} p={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} hi={highlight.includes(w.replace(/[.,—]/g, ''))} reduce={!!reduce}>
            {w}
          </Word>
        ))}
      </p>
    </div>
  )
}
function Word({ children, p, range, hi, reduce }: { children: string; p: MotionValue<number>; range: [number, number]; hi: boolean; reduce: boolean }) {
  const opacity = useTransform(p, range, [0.14, 1])
  return (
    <motion.span style={{ opacity: reduce ? 1 : opacity }} className={`mr-[0.25em] inline-block ${hi ? 'text-sun' : ''}`}>
      {children}
    </motion.span>
  )
}
