import { useRef, useState } from 'react'
import { useGSAP } from '../../animations/gsap'
import { buildIntro } from '../../animations/intro'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { site } from '../../data/site'
import './intro.css'

const KEY = 'intro-seen' // stored per-tab session so returning visitors don't wait again

/**
 * System-initialisation intro (~2s). Skippable via button or Escape.
 * Only plays once per session and only on the first page the visitor lands on.
 * It's an overlay on top of already-rendered content, so if animation/JS fails nothing is blocked.
 */
export function IntroLoader() {
  const seen = typeof window !== 'undefined' && sessionStorage.getItem(KEY) === '1'
  const reduced = useReducedMotion()
  const [done, setDone] = useState(seen || reduced)
  const [pct, setPct] = useState(0)
  const root = useRef<HTMLDivElement>(null)
  const ring = useRef<SVGCircleElement>(null)
  const mark = useRef<HTMLDivElement>(null)
  const tl = useRef<gsap.core.Timeline | null>(null)

  const finish = () => { try { sessionStorage.setItem(KEY, '1') } catch { /* private mode: ignore */ } setDone(true) }

  useGSAP(() => {
    if (done || !root.current || !ring.current || !mark.current) return
    tl.current = buildIntro({ root: root.current, ring: ring.current, mark: mark.current }, setPct, finish)
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && tl.current?.progress(1)
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, { scope: root, dependencies: [done] })

  if (done) return null
  return (
    <div className="intro" ref={root} role="status" aria-label="Loading">
      <div className="intro__core">
        <svg viewBox="0 0 120 120" className="intro__ring" aria-hidden>
          <circle cx="60" cy="60" r="54" fill="none" stroke="rgba(151,190,245,0.15)" strokeWidth="1.5" />
          <circle ref={ring} cx="60" cy="60" r="54" fill="none" stroke="#5685FF" strokeWidth="2" strokeLinecap="round" transform="rotate(-90 60 60)" />
        </svg>
        <div className="intro__mark" ref={mark}>{site.monogram}</div>
        <p className="mono intro__pct">SYSTEM INIT · {String(pct).padStart(3, '0')}%</p>
      </div>
      <button className="intro__skip mono" onClick={() => tl.current ? tl.current.progress(1) : finish()}>Skip ›</button>
    </div>
  )
}
