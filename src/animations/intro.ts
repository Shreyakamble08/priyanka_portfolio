import { gsap } from './gsap'

/**
 * Intro timeline: ring draws (0→100%) -> ring scales up and fades -> monogram appears -> overlay lifts.
 * `onProgress` receives 0-100 so the % counter can follow the real animation (no fake waiting).
 */
export function buildIntro(
  parts: { ring: SVGCircleElement; mark: HTMLElement; root: HTMLElement },
  onProgress: (n: number) => void,
  onDone: () => void,
) {
  const circ = 2 * Math.PI * 54
  const counter = { v: 0 }
  gsap.set(parts.ring, { strokeDasharray: circ, strokeDashoffset: circ })
  gsap.set(parts.mark, { autoAlpha: 0, scale: 0.85 })
  return gsap
    .timeline({ onComplete: onDone })
    .to(parts.ring, { strokeDashoffset: 0, duration: 1.1, ease: 'power2.inOut' }, 0)
    .to(counter, { v: 100, duration: 1.1, ease: 'power2.inOut', onUpdate: () => onProgress(Math.round(counter.v)) }, 0)
    .to(parts.mark, { autoAlpha: 1, scale: 1, duration: 0.5, ease: 'power3.out' }, 1.0)
    .to(parts.ring, { scale: 1.35, autoAlpha: 0, transformOrigin: '50% 50%', duration: 0.5, ease: 'power2.in' }, 1.15)
    .to(parts.root, { yPercent: -100, duration: 0.7, ease: 'power4.inOut' }, 1.6)
}
