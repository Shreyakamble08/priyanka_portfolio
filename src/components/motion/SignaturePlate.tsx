import { useRef } from 'react'
import { gsap, useGSAP } from '../../animations/gsap'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { site } from '../../data/site'
import './plate.css'

/**
 * SIGNATURE MID-PAGE INTERACTION
 * Two glass plates unfold out of the monogram as this block scrolls into view,
 * then fold back into the mark as it leaves. One scrubbed timeline (first half = open, second half = close).
 */
export function SignaturePlate() {
  const root = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  useGSAP(() => {
    if (reduced) { gsap.set('.plate--l, .plate--r', { scaleX: 1 }); return }
    const tl = gsap.timeline({
      defaults: { ease: 'power2.inOut' },
      scrollTrigger: { trigger: root.current, start: 'top 90%', end: 'bottom 10%', scrub: 0.8 },
    })
    tl.fromTo('.plate--l', { scaleX: 0, rotateY: 70 }, { scaleX: 1, rotateY: 0, duration: 1 }, 0)
      .fromTo('.plate--r', { scaleX: 0, rotateY: -70 }, { scaleX: 1, rotateY: 0, duration: 1 }, 0)
      .fromTo('.plate-note', { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.6 }, 0.5)
      .to({}, { duration: 0.8 }) // hold fully-open for a beat
      .to('.plate--l', { scaleX: 0, rotateY: 70, duration: 1 })
      .to('.plate--r', { scaleX: 0, rotateY: -70, duration: 1 }, '<')
      .to('.plate-note', { autoAlpha: 0, duration: 0.4 }, '<')
  }, { scope: root, dependencies: [reduced] })

  return (
    <div className="plate-wrap" ref={root} aria-hidden>
      <div className="plate plate--l glass" />
      <div className="plate-mark"><span>{site.monogram}</span></div>
      <div className="plate plate--r glass" />
      <p className="mono plate-note">// built with intent · {site.monogram}</p>
    </div>
  )
}
