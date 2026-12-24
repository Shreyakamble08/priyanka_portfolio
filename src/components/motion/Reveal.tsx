import { useRef, type ElementType, type ReactNode } from 'react'
import { useGSAP } from '../../animations/gsap'
import { revealOnScroll } from '../../animations/scroll'
import { useReducedMotion } from '../../hooks/useReducedMotion'

interface Props { children: ReactNode; as?: ElementType; className?: string; delay?: number; y?: number }

/** Wrap any block to get a scroll-triggered blur-to-focus entrance (GSAP). Skipped for reduced-motion users. */
export function Reveal({ children, as: Tag = 'div', className, delay, y }: Props) {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  useGSAP(() => {
    if (reduced || !ref.current) return
    revealOnScroll(ref.current, { delay, y })
  }, { scope: ref, dependencies: [reduced] }) // useGSAP auto-reverts tweens + ScrollTriggers on unmount
  return <Tag ref={ref} className={className}>{children}</Tag>
}
