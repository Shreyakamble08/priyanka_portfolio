import { useRef } from 'react'
import { gsap, useGSAP } from '../../animations/gsap'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { Reveal } from '../../components/motion/Reveal'
import { SectionLabel } from '../../components/ui/SectionLabel'
import { Button } from '../../components/ui/Button'
import { journey } from '../../data/journey'
import './Journey.css'

/** Vertical technical timeline. A fine purple line "fills" as you scroll; entries alternate sides on desktop. */
export function Journey({ compact = false }: { compact?: boolean }) {
  const root = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const items = compact ? journey.slice(0, 3) : journey

  useGSAP(() => {
    if (reduced) {
      gsap.set('.tl__fill', { scaleY: 1 })
      return
    }
    gsap.fromTo(
      '.tl__fill',
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: '.tl',
          start: 'top 70%',
          end: 'bottom 60%',
          scrub: 0.5,
        },
      },
    )
  }, { scope: root, dependencies: [reduced, compact] })

  return (
    <section className="section journey" id="journey" ref={root} aria-labelledby="journey-title">
      <div className="container">
        <div className="section-head">
          <div>
            <Reveal><SectionLabel index="03">Journey</SectionLabel></Reveal>
            <Reveal as="h2" className="display-l">
              <span id="journey-title">
                The path <span className="thin">so far</span>
              </span>
              <span className="serif">.</span>
            </Reveal>
          </div>
          {compact && <Button to="/journey" variant="ghost">Full journey</Button>}
        </div>

        <ol className="tl">
          <div className="tl__line" aria-hidden><div className="tl__fill" /></div>
          {items.map((e, i) => (
            <li key={e.title} className={`tl__item ${i % 2 ? 'tl__item--r' : ''}`}>
              <span className="tl__node" aria-hidden />
              <Reveal className="tl__card">
                <p className="mono tl__meta">
                  <b>{e.place}</b> · {e.when}
                </p>
                <h3 className="display-m">{e.title}</h3>
                <p className="tl__org">
                  <span className="ul">{e.place}</span>
                </p>
                <p className="tl__text">{e.detail}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}