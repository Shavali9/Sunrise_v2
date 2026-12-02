import {
  Baby, Bandaids, Bone, Drop, Ear, FirstAid, Flask, GenderFemale, GenderMale, HandPalm, Pill, Pulse, Scan, Scissors, Stethoscope, Syringe, Target,
  TestTube, Tooth, Wind, type Icon,
} from '@phosphor-icons/react'
import { forwardRef, useEffect, useRef, type ForwardRefExoticComponent, type ReactNode, type RefAttributes } from 'react'
import { motion } from 'motion/react'
import AccessibilityBase from './ui/accessibility-icon'
import AmbulanceIcon from './ui/ambulance-icon'
import BrainCircuitIcon from './ui/brain-circuit-icon'
import HandHeartIcon from './ui/hand-heart-icon'
import HeartIcon from './ui/heart-icon'
import ScanHeartIcon from './ui/scan-heart-icon'
import UsersGroupIcon from './ui/users-group-icon'
import type { AnimatedIconHandle, AnimatedIconProps } from './ui/types'

/**
 * Icons for departments and treatments.
 * - Animated icons come from itshover.com (installed in components/ui/*-icon.tsx): they play on card hover/focus and
 *   replay every few seconds while idle.
 * - Everything itshover has no medical icon for uses a Phosphor icon with a CSS animation (gentle idle pulse,
 *   wiggle on card hover). Both react to the nearest ancestor with the `group` class (CardLink, Chips).
 */
type Anim = ForwardRefExoticComponent<AnimatedIconProps & RefAttributes<AnimatedIconHandle>>
// The itshover accessibility icon types its tuning props as required (they all have runtime defaults); pass the defaults here.
const AccessibilityIcon: Anim = forwardRef<AnimatedIconHandle, AnimatedIconProps>((p, ref) => (
  <AccessibilityBase ref={ref} rotateFrom={0} rotateTo={360} duration={1} ease="easeInOut" personDuration={0.6} personEase="easeInOut" exitDuration={0.3} {...p} />
))
AccessibilityIcon.displayName = 'AccessibilityIcon'
const animDept: Record<string, Anim> = {
  cardiology: HeartIcon, neurology: BrainCircuitIcon, neurosurgery: BrainCircuitIcon, 'emergency-medicine': AmbulanceIcon,
  psychiatry: HandHeartIcon, physiotherapy: AccessibilityIcon, 'family-medicine': UsersGroupIcon, radiology: ScanHeartIcon,
}
const animTreat: Record<string, Anim> = { angioplasty: HeartIcon, 'knee-replacement': AccessibilityIcon }

const dept: Record<string, Icon> = {
  'general-surgery': Scissors, gynaecology: GenderFemale, orthopaedics: Bone, paediatrics: Baby, 'developmental-paediatrics': Baby, ent: Ear,
  'plastic-surgery': Bandaids, dermatology: HandPalm, urology: Drop, nephrology: Flask, pulmonology: Wind, gastroenterology: Pill,
  'general-medicine': Stethoscope, endocrinology: Pill, diabetology: Drop, dentistry: Tooth, 'critical-care': Pulse, anaesthesiology: Syringe,
  'laboratory-medicine': TestTube,
}
const treat: Record<string, Icon> = {
  'hernia-surgery': FirstAid, 'piles-surgery': Target, 'fissure-treatment': Bandaids, 'gallbladder-removal': Scissors,
  'kidney-stone-removal': Drop, 'prostate-enlargement-treatment': GenderMale, 'laparoscopic-hysterectomy': GenderFemale, 'ivf-treatment': Baby, dialysis: Flask,
}

const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Plays an itshover icon when its card is hovered or focused, and replays it now and then while idle. */
function HoverAnimated({ Icon, size }: { Icon: Anim; size: number }) {
  const icon = useRef<AnimatedIconHandle>(null)
  const host = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    if (reduced()) return
    const group = host.current?.closest('.group')
    let hovering = false
    const on = () => { hovering = true; icon.current?.startAnimation() }
    const off = () => { hovering = false; icon.current?.stopAnimation() }
    group?.addEventListener('mouseenter', on); group?.addEventListener('mouseleave', off)
    group?.addEventListener('focusin', on); group?.addEventListener('focusout', off)
    let stopT: number
    const loop = window.setInterval(() => { if (hovering) return; icon.current?.startAnimation(); stopT = window.setTimeout(() => { if (!hovering) icon.current?.stopAnimation() }, 1100) }, 3600 + Math.random() * 1800)
    return () => {
      group?.removeEventListener('mouseenter', on); group?.removeEventListener('mouseleave', off)
      group?.removeEventListener('focusin', on); group?.removeEventListener('focusout', off)
      window.clearInterval(loop); window.clearTimeout(stopT)
    }
  }, [])
  return <span ref={host} className="grid place-items-center"><Icon ref={icon} size={size} strokeWidth={1.9} className="!cursor-[inherit]" /></span>
}

function Moving({ I, size }: { I: Icon; size: number }) {
  return (
    <motion.span className="grid place-items-center animate-[icon-breathe_3.4s_ease-in-out_infinite] group-hover:animate-[icon-wiggle_.8s_ease-in-out_infinite] motion-reduce:animate-none">
      <I size={size} weight="duotone" aria-hidden />
    </motion.span>
  )
}

export const DeptIcon = ({ slug, size = 24 }: { slug: string; size?: number }): ReactNode => {
  const A = animDept[slug]
  if (A) return <HoverAnimated Icon={A} size={size} />
  return <Moving I={dept[slug] ?? Stethoscope} size={size} />
}
export const TreatmentIcon = ({ slug, dept: d, size = 24 }: { slug: string; dept?: string; size?: number }): ReactNode => {
  const A = animTreat[slug]
  if (A) return <HoverAnimated Icon={A} size={size} />
  const I = treat[slug]
  if (I) return <Moving I={I} size={size} />
  return d ? <DeptIcon slug={d} size={size} /> : <Moving I={Stethoscope} size={size} />
}
// `Scan` is kept for callers that want a static scan glyph.
export { Scan }
