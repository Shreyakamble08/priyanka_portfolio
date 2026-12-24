import { PageHeader } from '../components/ui/PageHeader'
import { About } from '../sections/About/About'
import { Journey } from '../sections/Journey/Journey'
import { Projects } from '../sections/Projects/Projects'
import { Skills } from '../sections/Skills/Skills'
import { InnovationLab } from '../sections/InnovationLab/InnovationLab'
import { Contact } from '../sections/Contact/Contact'
import { Link } from 'react-router-dom'

/*
 * Inner pages: a big PageHeader followed by the full (non-compact) section.
 * Each is its own route, so the site is genuinely multipage with one consistent theme.
 */
export function AboutPage() {
  return (<><PageHeader index="02" label="About" title={<>Who’s behind <em className="serif">the build</em></>} /><About /></>)
}
export function JourneyPage() {
  return (<><PageHeader index="03" label="Journey" title={<>The <span className="hl">path</span> so far</>} lead="Education, experience and learning milestones." /><Journey /></>)
}
export function ProjectsPage() {
  return (<><PageHeader index="04" label="Projects" title={<>Selected <em className="serif">work</em></>} lead="Four completed projects." /><Projects /></>)
}
export function SkillsPage() {
  return (<><PageHeader index="05" label="Skills" title={<>Technical <span className="wavy">index</span></>} lead="Grouped by what they’re used for — no percentages." /><Skills /></>)
}
export function LabPage() {
  return (<><PageHeader index="06" label="Innovation Lab" title={<>Beyond <span className="outline">code</span></>} lead="Interests, experiments and things I’m learning outside project work." /><InnovationLab /></>)
}
export function ContactPage() { return <div style={{ paddingTop: 'var(--nav-h)' }}><Contact /></div> }

export function NotFound() {
  return (
    <div className="container page-head" style={{ minHeight: '70svh' }}>
      <p className="mono">ERROR 404 — SIGNAL LOST</p>
      <h1 className="display-xl">Page <em className="serif">not found</em></h1>
      <p style={{ marginTop: 24 }}><Link className="link-ul" to="/">Return home →</Link></p>
    </div>
  )
}
