import { Hero } from '../sections/Hero/Hero'
import { About } from '../sections/About/About'
import { Journey } from '../sections/Journey/Journey'
import { Projects } from '../sections/Projects/Projects'
import { Skills } from '../sections/Skills/Skills'
import { InnovationLab } from '../sections/InnovationLab/InnovationLab'
import { Contact } from '../sections/Contact/Contact'
import { SignaturePlate } from '../components/motion/SignaturePlate'

/** Home = the full story in order: Hero → About → Journey → Projects → (signature plate) → Skills → Lab → Contact. */
export default function Home() {
  return (
    <>
      <Hero ready={true} />
      <About compact />
      <Journey compact />
      <Projects compact />
      <SignaturePlate />
      <Skills compact />
      <InnovationLab compact />
      <Contact />
    </>
  )
}
