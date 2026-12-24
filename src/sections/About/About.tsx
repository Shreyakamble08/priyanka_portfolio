import { Link } from 'react-router-dom'
import { Reveal } from '../../components/motion/Reveal'
import { SectionLabel } from '../../components/ui/SectionLabel'
import { Button } from '../../components/ui/Button'
import { about, site } from '../../data/site'
import './About.css'

/** Editorial about layout: oversized statement left, abstract monogram visual + fact list right. `compact` = home teaser. */
export function About({ compact = false }: { compact?: boolean }) {
  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <div className="container about__grid">
        <div className="about__text">
          <Reveal><SectionLabel index="02">About</SectionLabel></Reveal>
          <Reveal as="h2" className="display-l about__title">
            <span id="about-title" className="visually-hidden-title">About</span>
            Curious by <em className="serif">nature</em>, <span className="hl">precise</span> by <span className="ul">practice</span>.
          </Reveal>
          <Reveal as="p" className="lead about__statement">{about.statement}</Reveal>
          {!compact && about.paragraphs.map((p, i) => <Reveal as="p" key={i} className="about__p">{p}</Reveal>)}
          {compact && <Reveal><Button to="/about" variant="ghost">More about me</Button></Reveal>}
        </div>

        <div className="about__side">
          {/* Abstract typographic visual — swap for a real portrait later if you want */}
          <Reveal className="about__art">
            <div className="about__rings" aria-hidden>
              <i /><i /><i />
              <span>{site.monogram}</span>
            </div>
            <p className="mono about__cap">FIG. 01 — [ADD PORTRAIT OR KEEP THIS MARK]</p>
          </Reveal>
          <Reveal as="dl" className="about__facts">
            {about.facts.map((f) => (
              <div key={f.k}><dt className="mono">{f.k}</dt><dd>{f.v}</dd></div>
            ))}
          </Reveal>
          {compact && <Link to="/about" className="sr-only">Read more about me</Link>}
        </div>
      </div>
    </section>
  )
}
