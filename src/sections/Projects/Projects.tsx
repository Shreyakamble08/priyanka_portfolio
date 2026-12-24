import { ExternalLink, Code2 } from 'lucide-react'
import { Reveal } from '../../components/motion/Reveal'
import { SectionLabel } from '../../components/ui/SectionLabel'
import { TechTag } from '../../components/ui/TechTag'
import { Button } from '../../components/ui/Button'
import { projects, type Project } from '../../data/projects'
import { ProjectPreview } from './ProjectPreview'
import './Projects.css'

/** One project block. The layout class (feature / half / wide) is what makes each one look different. */
function ProjectItem({ p, layout, variant }: { p: Project; layout: 'feature' | 'half' | 'wide'; variant: number }) {
  return (
    <article className={`proj proj--${layout}`} aria-labelledby={p.id}>
      <ProjectPreview name={p.name} image={p.image} variant={variant} />
      <div className="proj__info">
        <p className="mono proj__idx"><span className="outline">{p.index}</span> / 04</p>
        <Reveal as="h3" className="display-m proj__name"><span id={p.id}>{p.name}</span></Reveal>
        <Reveal as="p" className="proj__over">{p.overview}</Reveal>
        <p className="mono proj__role"><b>Role</b> — {p.role}</p>
        <ul className="tags">{p.tags.map((t, i) => <TechTag key={i}>{t}</TechTag>)}</ul>
        {/* Links render only when real URLs are supplied */}
        {(p.live || p.repo) && (
          <div className="proj__links">
            {p.live && <a className="link-ul" href={p.live} target="_blank" rel="noreferrer"><ExternalLink size={16} aria-hidden /> Live</a>}
            {p.repo && <a className="link-ul" href={p.repo} target="_blank" rel="noreferrer"><Code2 size={16} aria-hidden /> Code</a>}
          </div>
        )}
      </div>
    </article>
  )
}

/** Editorial gallery: 1 featured, 2 staggered halves, 1 wide closer. `compact` adds a CTA for the home page. */
export function Projects({ compact = false }: { compact?: boolean }) {
  const [a, b, c, d] = projects
  return (
    <section className="section projects" id="projects" aria-labelledby="projects-title">
      <div className="container">
        <div className="section-head">
          <div>
            <Reveal><SectionLabel index="04">Selected Projects</SectionLabel></Reveal>
            <Reveal as="h2" className="display-l"><span id="projects-title">Four builds, <em className="serif">no filler</em></span><span className="thin">.</span></Reveal>
          </div>
          {compact && <Button to="/projects" variant="ghost">All projects</Button>}
        </div>

        <ProjectItem p={a} layout="feature" variant={1} />
        <div className="proj-split">
          <ProjectItem p={b} layout="half" variant={2} />
          <ProjectItem p={c} layout="half" variant={3} />
        </div>
        <ProjectItem p={d} layout="wide" variant={4} />
      </div>
    </section>
  )
}
