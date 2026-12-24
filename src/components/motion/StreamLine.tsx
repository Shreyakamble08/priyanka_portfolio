import { useRef } from 'react'
import { gsap, useGSAP, ScrollTrigger } from '../../animations/gsap'
import { useReducedMotion } from '../../hooks/useReducedMotion'

/**
 * THE BLUE LIGHT STREAM
 * A fixed full-screen SVG path that is progressively "drawn" as the visitor scrolls the page.
 * Two copies of the same path: a blurred one (glow) and a crisp one (core line).
 */
export function StreamLine() {
  const root = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  useGSAP(() => {
    const paths = gsap.utils.toArray<SVGPathElement>('.stream-path')
    paths.forEach((p) => {
      const len = p.getTotalLength()
      gsap.set(p, { strokeDasharray: len, strokeDashoffset: reduced ? 0 : len * 0.92 })
      if (reduced) return
      gsap.to(p, {
        strokeDashoffset: 0, ease: 'none',
        scrollTrigger: { trigger: document.documentElement, start: 'top top', end: 'bottom bottom', scrub: 0.6 },
      })
    })
    // Page height changes between routes, so recalc after layout settles
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 400)
    return () => window.clearTimeout(t)
  }, { scope: root, dependencies: [reduced] })

  const d = 'M 78 -2 C 78 12, 22 16, 24 30 S 80 44, 72 58 S 20 72, 30 86 S 60 96, 50 102'
  return (
    <div className="stream" ref={root} aria-hidden>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none">
        <defs>
          <linearGradient id="streamGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#A9C9FF" /><stop offset="0.5" stopColor="#5685FF" /><stop offset="1" stopColor="#3B82F6" />
          </linearGradient>
          <filter id="streamBlur"><feGaussianBlur stdDeviation="1.6" /></filter>
        </defs>
        <path className="stream-path" d={d} fill="none" stroke="url(#streamGrad)" strokeWidth="2.6" filter="url(#streamBlur)" vectorEffect="non-scaling-stroke" opacity="0.55" />
        <path className="stream-path" d={d} fill="none" stroke="url(#streamGrad)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  )
}
