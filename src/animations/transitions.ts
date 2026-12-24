import { gsap } from './gsap'

/** Staggered entrance for a group of text lines (hero headline, page titles). */
export function staggerLines(targets: gsap.TweenTarget, delay = 0) {
  return gsap.from(targets, { yPercent: 110, duration: 1, stagger: 0.09, delay, ease: 'power4.out' })
}
