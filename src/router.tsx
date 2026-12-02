import { useEffect, useRef, useState, type AnchorHTMLAttributes } from 'react'
import { hospitals } from './data'
import { redirects } from './sitemap'

/**
 * Tiny hash router. The production build is a single self-contained HTML file, so real
 * pathnames would 404 when opened from disk. `#/hospitals/kochi/doctors` maps to the path
 * `/hospitals/kochi/doctors`; the LinQMD build can swap this for history routing without touching
 * the page components. A hash that does not start with `#/` (e.g. `#doctors`) is an in-page anchor on home.
 */
const ids = new Set(hospitals.map((h) => h.id))

/** Old URLs → current ones: v1 paths, `/kochi/...` → `/hospitals/kochi/...`, branch treatment pages → the master page. */
export function normalize(path: string): string {
  const s = path.split('/').filter(Boolean)
  if (s.length && ids.has(s[0])) return normalize(`/hospitals/${s.join('/')}`)
  if (s[0] === 'hospitals' && ids.has(s[1]) && s[2] === 'treatments' && s[3]) return `/treatments/${s[3]}`
  if (s[0] === 'blog') return normalize(`/health-hub/${s.slice(1).join('/')}`.replace(/\/+$/, ''))
  return redirects[path] ?? path
}

const raw = () => {
  const h = window.location.hash
  if (!h.startsWith('#/')) return '/'
  return h.slice(1).split('?')[0].replace(/\/+$/, '') || '/'
}
export const getPath = () => normalize(raw())

/** Query string of the current hash route, e.g. `#/book?doctor=dr-x` → `{ doctor: 'dr-x' }`. */
export const getQuery = (): Record<string, string> => {
  const q = window.location.hash.split('?')[1] ?? ''
  return Object.fromEntries(new URLSearchParams(q))
}

export function usePath() {
  const [, tick] = useState(0)
  const prev = useRef(getPath())
  useEffect(() => {
    const on = () => {
      const r = raw(), next = normalize(r)
      if (r !== next && window.location.hash.startsWith('#/')) window.location.replace(`#${next}`)
      if (next !== prev.current) window.scrollTo(0, 0)
      prev.current = next
      tick((n) => n + 1)
    }
    on()
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return getPath()
}

export function Link({ to, ...p }: { to: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'>) {
  return <a href={`#${to}`} {...p} />
}

export const seg = (path: string) => path.split('/').filter(Boolean)
