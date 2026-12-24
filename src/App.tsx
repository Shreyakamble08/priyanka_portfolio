import { useEffect, useState } from "react";
import { AnimatePresence, motion, MotionConfig, useScroll } from "motion/react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Nav } from "./components/Nav";
import { Intro } from "./intro/Intro";
import { Hero } from "./sections/Hero";
import { About } from "./sections/About";
import { Work, CaseLayer } from "./sections/Work";
import { Process } from "./sections/Process";
import { Skills } from "./sections/Skills";
import { Playground } from "./sections/Playground";
import { Journey } from "./sections/Journey";
import { Contact, Footer } from "./sections/Contact";
import type { Project } from "./data/projects";
import { useMedia } from "./hooks";

/** The intro needs WebGL and a visitor who hasn't asked for reduced motion. */
function canPlayIntro() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  try { return !!document.createElement("canvas").getContext("webgl2"); } catch { return false; }
}

export default function App() {
  const [open, setOpen] = useState<Project | null>(null);
  const reduce = useMedia("(prefers-reduced-motion: reduce)");
  const { scrollYProgress } = useScroll();
  // Plain state (nothing is stored), so the intro replays on every load and refresh.
  const [done, setDone] = useState(() => !canPlayIntro());

  // Smooth scrolling, kept in step with GSAP. Off for reduced motion.
  useEffect(() => {
    if (reduce) return;
    const lenis = new Lenis();
    (window as any).__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    return () => { gsap.ticker.remove(tick); lenis.destroy(); delete (window as any).__lenis; };
  }, [reduce]);

  // Hold the page at the top while the intro plays.
  useEffect(() => {
    if (done) return;
    history.scrollRestoration = "manual";
    scrollTo(0, 0);
    const lenis = (window as any).__lenis;
    lenis?.stop();
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; lenis?.start(); };
  }, [done, reduce]);

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>{!done && <Intro onDone={() => setDone(true)} />}</AnimatePresence>
      <div id="page">
        <motion.div className="fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-blue-hi shadow-[0_0_12px_#65A5FF]" style={{ scaleX: scrollYProgress }} />
        <Nav />
        <main className="overflow-x-clip" inert={!done}>
          <Hero ready={done} /><About /><Work open={open} setOpen={setOpen} /><Process /><Skills /><Playground /><Journey /><Contact />
        </main>
        <Footer />
      </div>
      <CaseLayer open={open} close={() => setOpen(null)} />
    </MotionConfig>
  );
}