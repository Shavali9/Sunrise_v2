import { useEffect, useRef } from 'react'
import * as THREE from 'three'

/**
 * Decorative 3D element for the Editorial concept: ribbons of beads twisting into a helix (a nod to DNA and to
 * the Sunrise burst). Built with three.js so it needs no external scene file. Idles with a slow turn, follows the
 * pointer a little, pauses when off-screen, stays still under prefers-reduced-motion, and degrades to nothing
 * if WebGL is unavailable. Purely decorative: aria-hidden.
 */
export function BeadHelix({ className }: { className?: string }) {
  const host = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = host.current
    if (!el) return
    let renderer: THREE.WebGLRenderer
    try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' }) } catch { return }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0x000000, 0)
    el.appendChild(renderer.domElement)
    renderer.domElement.style.cssText = 'display:block;width:100%;height:100%'

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100)
    camera.position.set(0, 0, 13)

    scene.add(new THREE.HemisphereLight(0xffffff, 0xcfd6d8, 1.15))
    const key = new THREE.DirectionalLight(0xffffff, 2.1); key.position.set(4, 6, 8); scene.add(key)
    const rim = new THREE.DirectionalLight(0xffe9a0, 0.9); rim.position.set(-6, -2, -4); scene.add(rim)

    // Ribbons of beads: each strand is a helix whose ribbon width tilts as it turns.
    const STRANDS = 3, ALONG = 120, ACROSS = 6, LEN = 15, R = 1.9, TURNS = 1.35
    const count = STRANDS * ALONG * ACROSS
    const geo = new THREE.SphereGeometry(0.1, 20, 14)
    const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.55, metalness: 0 })
    const mesh = new THREE.InstancedMesh(geo, mat, count)
    const m = new THREE.Matrix4(), c = new THREE.Color(), up = new THREE.Vector3(0, 1, 0)
    const white = new THREE.Color(0xf7f7f5), sun = new THREE.Color(0xffcc00)
    let n = 0
    for (let s = 0; s < STRANDS; s++) {
      for (let i = 0; i < ALONG; i++) {
        const t = i / (ALONG - 1)
        const y = (t - 0.5) * LEN
        const th = t * TURNS * Math.PI * 2 + (s * Math.PI * 2) / STRANDS
        const radial = new THREE.Vector3(Math.cos(th), 0, Math.sin(th))
        const p = radial.clone().multiplyScalar(R).setY(y)
        const tilt = th * 0.5 + s
        const w = radial.clone().multiplyScalar(Math.cos(tilt)).addScaledVector(up, Math.sin(tilt)).normalize()
        for (let j = 0; j < ACROSS; j++) {
          const off = (j - (ACROSS - 1) / 2) * 0.2
          const q = p.clone().addScaledVector(w, off)
          const sc = 0.85 + 0.3 * (1 - Math.abs(j - (ACROSS - 1) / 2) / ACROSS)
          m.makeScale(sc, sc, sc).setPosition(q)
          mesh.setMatrixAt(n, m)
          // one strand carries the Sunrise yellow, fading in and out along its length
          const k = s === 2 ? Math.pow(Math.sin(t * Math.PI), 1.4) * 0.9 : 0
          mesh.setColorAt(n, c.copy(white).lerp(sun, k))
          n++
        }
      }
    }
    mesh.instanceMatrix.needsUpdate = true
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
    const group = new THREE.Group()
    group.add(mesh)
    group.rotation.z = -0.28
    scene.add(group)

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let visible = true, raf = 0, px = 0, py = 0
    const size = () => {
      const w = el.clientWidth || 1, h = el.clientHeight || 1
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.position.z = w / h < 0.8 ? 17 : 13
      camera.updateProjectionMatrix()
    }
    size()
    const ro = new ResizeObserver(size); ro.observe(el)
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !raf && !reduce) raf = requestAnimationFrame(tick) }); io.observe(el)
    const onMove = (e: PointerEvent) => { px = (e.clientX / window.innerWidth - 0.5); py = (e.clientY / window.innerHeight - 0.5) }
    if (!reduce) window.addEventListener('pointermove', onMove, { passive: true })

    const clock = new THREE.Clock()
    const draw = () => {
      const t = clock.getElapsedTime()
      group.rotation.y = reduce ? 0.5 : t * 0.22 + px * 0.6
      group.rotation.x = reduce ? 0 : py * 0.25
      renderer.render(scene, camera)
    }
    function tick() { raf = 0; if (!visible) return; draw(); raf = requestAnimationFrame(tick) }
    draw()
    if (!reduce) raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); window.removeEventListener('pointermove', onMove)
      geo.dispose(); mat.dispose(); mesh.dispose(); renderer.dispose(); renderer.domElement.remove()
    }
  }, [])

  return <div ref={host} aria-hidden className={className} />
}
