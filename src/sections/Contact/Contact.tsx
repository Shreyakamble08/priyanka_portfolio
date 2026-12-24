import { useRef } from 'react'
import { Mail } from 'lucide-react'
import { gsap, useGSAP } from '../../animations/gsap'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { Reveal } from '../../components/motion/Reveal'
import { MagneticButton } from '../../components/motion/MagneticButton'
import { SectionLabel } from '../../components/ui/SectionLabel'
import { Button } from '../../components/ui/Button'
import { site } from '../../data/site'
import './Contact.css'

/**
 * Closing section. Several blue lines are drawn (GSAP, scrubbed) and converge on one pulsing "signal point",
 * the end of the light stream that ran through the whole site.
 */
export function Contact() {
  const root = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()

  useGSAP(() => {
    const lines = gsap.utils.toArray<SVGPathElement>('.conv path')
    lines.forEach((p) => {
      const len = p.getTotalLength()
      gsap.set(p, { strokeDasharray: len, strokeDashoffset: reduced ? 0 : len })
      if (!reduced) gsap.to(p, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top 80%', end: 'center 55%', scrub: 0.6 } })
    })
  }, { scope: root, dependencies: [reduced] })

  return (
    <section className="section contact" id="contact" ref={root} aria-labelledby="contact-title">
      {/* converging lines: each ends at the centre point (200,200) */}
      <svg className="conv" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" aria-hidden>
        <g fill="none" stroke="url(#cg)" strokeWidth="1" vectorEffect="non-scaling-stroke">
          <defs><linearGradient id="cg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#A9C9FF" stopOpacity="0" /><stop offset="1" stopColor="#5685FF" /></linearGradient></defs>
          <path d="M0 40 C120 60 160 160 200 200" /><path d="M400 20 C300 80 240 150 200 200" /><path d="M0 330 C100 300 160 240 200 200" />
          <path d="M400 360 C300 320 240 250 200 200" /><path d="M200 0 C190 80 205 140 200 200" /><path d="M200 400 C210 330 195 260 200 200" />
        </g>
        <circle className="conv__dot" cx="200" cy="200" r="3.5" fill="#D8E7FF" />
        <circle className="conv__halo" cx="200" cy="200" r="3.5" fill="none" stroke="#5685FF" />
      </svg>

      <div className="container contact__inner">
        <Reveal><SectionLabel index="07">Contact</SectionLabel></Reveal>
        <Reveal as="h2" className="display-xl contact__title">
          <span id="contact-title">Got an idea?<br />Let’s <em className="serif">connect</em><span className="hl">.</span></span>
        </Reveal>
        <Reveal as="p" className="lead">[ADD A SHORT INVITATION — what kind of work or conversations you welcome.]</Reveal>
        <Reveal className="contact__cta">
          <MagneticButton><Button href={`mailto:${site.email}`}>Email me</Button></MagneticButton>
          <a className="contact__mail link-ul" href={`mailto:${site.email}`}><Mail size={18} aria-hidden /> {site.email}</a>
        </Reveal>
        <Reveal as="ul" className="contact__social">
          {site.socials.map((s) => (
            <li key={s.label}>
              {s.href ? <a className="link-ul" href={s.href} target="_blank" rel="noreferrer">{s.label}</a>
                : <span className="contact__off">{s.label} <small className="mono">[ADD LINK]</small></span>}
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
