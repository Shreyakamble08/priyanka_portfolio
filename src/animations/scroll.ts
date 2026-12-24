import { gsap } from './gsap'

/** Blur-to-focus reveal used by <Reveal/>. Starts when the element is 88% down the viewport, plays once. */
export function revealOnScroll(el: Element, opts: { delay?: number; y?: number } = {}) {
  gsap.from(el, {
    autoAlpha: 0,
    y: opts.y ?? 32,
    filter: 'blur(12px)',
    duration: 0.9,
    delay: opts.delay ?? 0,
    ease: 'power3.out',
    clearProps: 'filter,transform', // removes inline styles afterwards so hover/CSS effects keep working
    scrollTrigger: { trigger: el, start: 'top 88%', once: true },
  })
}
