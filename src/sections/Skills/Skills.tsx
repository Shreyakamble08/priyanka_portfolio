import { Reveal } from '../../components/motion/Reveal'
import { SectionLabel } from '../../components/ui/SectionLabel'
import { Button } from '../../components/ui/Button'
import { skillGroups } from '../../data/skills'
import './Skills.css'

/** Typography-led "technical index": big numbered rows, no bars or percentages. */
export function Skills({ compact = false }: { compact?: boolean }) {
  return (
    <section className="section skills" id="skills" aria-labelledby="skills-title">
      <div className="container">
        <div className="section-head">
          <div>
            <Reveal><SectionLabel index="05">Skills</SectionLabel></Reveal>
            <Reveal as="h2" className="display-l"><span id="skills-title">Tools of the <span className="wavy">trade</span></span></Reveal>
          </div>
          {compact && <Button to="/skills" variant="ghost">Full index</Button>}
        </div>
        <ul className="idx">
          {skillGroups.map((g, i) => (
            <Reveal as="li" key={g.id} className="idx__row">
              <span className="idx__n mono">0{i + 1}</span>
              <div className="idx__title"><h3 className="display-m">{g.title}</h3><p className="mono">{g.blurb}</p></div>
              <ul className="idx__items">
                {g.items.map((s, j) => <li key={j}>{s}</li>)}
              </ul>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
