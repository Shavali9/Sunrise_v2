import { useEffect, useRef, useState } from 'react'
import { BeadHelix } from './BeadHelix'

/**
 * The scene's purple highlights are shifted to Sunrise gold with a CSS hue-rotate; for exact brand colours edit the scene in Spline and drop the filter.
 * "Glass Knot Vortex" Spline scene, loaded only when the panel nears the viewport so the rest of the page stays light.
 * The viewer script comes from Spline's CDN (pinned version). If the script or the scene fails to load, or after a
 * timeout, the three.js bead helix is shown instead.
 */
const VIEWER = 'https://cdn.spline.design/@splinetool/viewer@2.0.225/build/spline-viewer.js'
const SCENE = 'https://prod.spline.design/Rl1GmxRKI1Xfhgki/scene.splinecode'

let loading: Promise<void> | null = null
const loadViewer = () => (loading ??= new Promise<void>((resolve, reject) => {
  if (customElements.get('spline-viewer')) return resolve()
  const s = document.createElement('script')
  s.type = 'module'; s.src = VIEWER
  s.onload = () => customElements.whenDefined('spline-viewer').then(() => resolve())
  s.onerror = () => { loading = null; reject(new Error('Spline viewer failed to load')) }
  document.head.appendChild(s)
}))

export function SplineKnot({ className }: { className?: string }) {
  const host = useRef<HTMLDivElement>(null)
  const [fallback, setFallback] = useState(false)

  useEffect(() => {
    const el = host.current
    if (!el) return
    let cancelled = false, started = false, timer = 0
    const start = () => {
      if (started) return
      started = true
      timer = window.setTimeout(() => !cancelled && setFallback(true), 12000)
      loadViewer().then(() => {
        if (cancelled) return
        const v = document.createElement('spline-viewer')
        v.setAttribute('url', SCENE)
        v.setAttribute('loading-anim-type', 'spinner-small-light')
        v.setAttribute('aria-hidden', 'true')
        v.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;filter:hue-rotate(140deg) saturate(1.5)'
        v.addEventListener('load-complete', () => window.clearTimeout(timer))
        el.appendChild(v)
      }).catch(() => !cancelled && setFallback(true))
    }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { start(); io.disconnect() } }, { rootMargin: '400px' })
    io.observe(el)
    return () => { cancelled = true; io.disconnect(); window.clearTimeout(timer); el.querySelector('spline-viewer')?.remove() }
  }, [])

  return (
    <div ref={host} aria-hidden className={className}>
      {fallback && <BeadHelix className="absolute inset-0" />}
    </div>
  )
}
