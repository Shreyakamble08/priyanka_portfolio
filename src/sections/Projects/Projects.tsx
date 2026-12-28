import { ExternalLink } from "lucide-react";
import { Reveal } from "../../components/motion/Reveal";
import { SectionLabel } from "../../components/ui/SectionLabel";
import { TechTag } from "../../components/ui/TechTag";
import { Button } from "../../components/ui/Button";
import { projects, type Project } from "../../data/projects";
import { ProjectPreview } from "./ProjectPreview";
import "./Projects.css";

/** One project block. The layout class (feature / half / wide) is what makes each one look different. */
function ProjectItem({
  p,
  layout,
  variant,
  index,
}: {
  p: Project;
  layout: "feature" | "half" | "wide";
  variant: number;
  index: number;
}) {
  const num = String(index).padStart(2, "0");

  return (
    <article className={`proj proj--${layout}`} aria-labelledby={p.id}>
      <ProjectPreview name={p.title} image={p.image} variant={variant} />

      <div className="proj__info">
        <p className="mono proj__idx">
          <span className="outline">{num}</span> / {String(projects.length).padStart(2, "0")}
        </p>

        <Reveal as="h3" className="display-m proj__name">
          <span id={p.id}>{p.title}</span>
        </Reveal>

        <Reveal as="p" className="proj__over">
          {p.overview}
        </Reveal>

        <p className="mono proj__role">
          <b>Role</b> — {p.role}
        </p>

        <ul className="tags">
          {p.tools.map((t: string, i: number) => (
            <TechTag key={i}>{t}</TechTag>
          ))}
        </ul>

        {/* Link renders only when a real URL is supplied */}
        {p.link && (
          <div className="proj__links">
            <a
              className="link-ul"
              href={p.link}
              target="_blank"
              rel="noreferrer"
            >
              <ExternalLink size={16} aria-hidden /> View project
            </a>
          </div>
        )}
      </div>
    </article>
  );
}

/** Editorial gallery: 1 featured, 2 staggered halves, 1 wide closer. `compact` adds a CTA for the home page. */
export function Projects({ compact = false }: { compact?: boolean }) {
  const [a, b, c, d] = projects;

  return (
    <section
      className="section projects"
      id="projects"
      aria-labelledby="projects-title"
    >
      <div className="container">
        <div className="section-head">
          <div>
            <Reveal>
              <SectionLabel index="04">Selected Projects</SectionLabel>
            </Reveal>
            <Reveal as="h2" className="display-l">
              <span id="projects-title">
                Four builds, <em className="serif">no filler</em>
              </span>
              <span className="thin">.</span>
            </Reveal>
          </div>
          {compact && (
            <Button to="/projects" variant="ghost">
              All projects
            </Button>
          )}
        </div>

        {a && <ProjectItem p={a} layout="feature" variant={1} index={1} />}

        <div className="proj-split">
          {b && <ProjectItem p={b} layout="half" variant={2} index={2} />}
          {c && <ProjectItem p={c} layout="half" variant={3} index={3} />}
        </div>

        {d && <ProjectItem p={d} layout="wide" variant={4} index={4} />}
      </div>
    </section>
  );
}