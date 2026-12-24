import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform, useReducedMotion } from "motion/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Maximize2 } from "lucide-react";
import { projects, type Project } from "../data/projects";
import { IS_SAMPLE } from "../data/profile";
import { Screen } from "../components/Screen";
import { MacWindow } from "../components/MacWindow";
import { blip } from "../hooks";

gsap.registerPlugin(ScrollTrigger);

/** Two words that slide in from opposite edges while you scroll. */
function SplitTitle() {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      ref.current!.querySelectorAll("span").forEach((el, i) =>
        gsap.fromTo(el, { xPercent: i ? 70 : -70, opacity: 0 }, { xPercent: 0, opacity: 1, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "top 35%", scrub: true } }));
    });
    return () => mm.revert();
  }, []);
  return (
    <h2 ref={ref} className="font-display text-[clamp(3.2rem,13vw,12rem)] font-extrabold leading-[.85] tracking-[-.05em]">
      <span className="block">SELECTED</span>
      <span className="block text-right font-extralight text-blue-hi">WORK</span>
    </h2>
  );
}

/** Each preview flies in tilted and settles flat, like tiles landing in a grid. */
function Item({ p, i, onOpen }: { p: Project; i: number; onOpen: () => void }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 30%"] });
  const flip = i % 2 ? -1 : 1;
  const x = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : 90 * flip, 0]);
  const rotate = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : 7 * flip, 0]);
  const rotateY = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : -28 * flip, 0]);
  return (
    <article ref={ref} className={`grid items-center gap-6 md:gap-12 ${i % 2 ? "md:grid-cols-[1fr_1.7fr]" : "md:grid-cols-[1.7fr_1fr]"}`}>
      <motion.div style={{ x, rotate, rotateY, transformPerspective: 1200 }} className={i % 2 ? "md:order-2" : ""}>
        <motion.button layoutId={`win-${p.id}`} onClick={onOpen} aria-label={`Open ${p.title} case study`} className="group block w-full text-left" whileHover={{ y: -8 }}>
          {/* MacBook frame */}
          <div className="rounded-t-[18px] border border-line bg-black p-2.5 pt-4 shadow-[0_30px_90px_-30px_#2864d9]">
            <div className="relative overflow-hidden rounded-md">
              <div className="transition-transform duration-700 group-hover:scale-105"><Screen project={p} /></div>
              <span className="glass absolute bottom-3 right-3 flex items-center gap-2 rounded-full px-3 py-1.5 text-xs"><Maximize2 size={12} />Case study</span>
            </div>
          </div>
          <div className="relative -mx-[4%] h-3.5 rounded-b-2xl bg-gradient-to-b from-[#7d8da6] to-[#232c3c]"><i className="absolute left-1/2 top-0 h-1.5 w-20 -translate-x-1/2 rounded-b-lg bg-[#1a2231]" /></div>
        </motion.button>
      </motion.div>
      <div>
        <p className="mono">{p.category}{IS_SAMPLE && " · sample"}</p>
        <h3 className="mt-2 font-display text-4xl font-extrabold tracking-tight lg:text-6xl">{p.title}</h3>
        <p className="mt-4 text-muted">{p.overview}</p>
        <dl className="mt-5 space-y-2 text-sm">
          {[["Role", p.role], ["Contribution", p.contribution], ["Tools", p.tools.join(", ")]].map(([k, v]) =>
            <div key={k} className="flex gap-4 border-t border-line pt-2"><dt className="mono w-28 shrink-0">{k}</dt><dd>{v}</dd></div>)}
        </dl>
        <button className="btn mt-6" onClick={onOpen}>Explore project <ArrowUpRight size={15} /></button>
      </div>
    </article>
  );
}

/** Full-screen case study that grows out of the preview. No separate page needed. */
function CaseStudy({ p, close }: { p: Project; close: () => void }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const before = document.activeElement as HTMLElement;
    const lenis = (window as any).__lenis;
    lenis?.stop(); document.body.style.overflow = "hidden";
    const root = document.getElementById("page")!; root.inert = true; // keeps keyboard focus inside the dialog
    box.current!.focus();
    const key = (e: KeyboardEvent) => e.key === "Escape" && close();
    addEventListener("keydown", key);
    return () => { removeEventListener("keydown", key); root.inert = false; document.body.style.overflow = ""; lenis?.start(); before?.focus({ preventScroll: true }); };
  }, []);
  return (
    <motion.div ref={box} tabIndex={-1} role="dialog" aria-modal="true" aria-label={`${p.title} case study`} data-lenis-prevent
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-bg/85 p-3 backdrop-blur-xl sm:p-8" onClick={e => e.target === e.currentTarget && close()}>
      <motion.div layoutId={`win-${p.id}`} className="mx-auto max-w-5xl">
        <MacWindow title={`${p.title}.case`} onClose={close} className="!bg-bg2">
          <Screen project={p} />
          <div className="p-6 sm:p-12">
            <p className="mono">{p.category} · {p.role}{IS_SAMPLE && " · sample case study"}</p>
            <h3 className="h2">{p.title}</h3>
            <p className="max-w-2xl text-lg text-muted">{p.overview}</p>
            {p.study.map(s => (
              <motion.div key={s.heading} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-8 grid gap-2 border-t border-line pt-6 sm:grid-cols-[220px_1fr]">
                <h4 className="font-display text-xl font-bold">{s.heading}</h4><p className="text-muted">{s.text}</p>
              </motion.div>
            ))}
            <div className="mt-10 flex flex-wrap gap-3">
              {p.link && <a className="btn btn-primary" href={p.link} target="_blank" rel="noreferrer">View full project <ArrowUpRight size={15} /></a>}
              <button className="btn" onClick={close}>Close</button>
            </div>
          </div>
        </MacWindow>
      </motion.div>
    </motion.div>
  );
}

export function Work({ open, setOpen }: { open: Project | null; setOpen: (p: Project | null) => void }) {
  return (
    <section id="work" className="wrap">
      <SplitTitle />
      <div className="mt-20 space-y-28 md:space-y-44">
        {projects.map((p, i) => <Item key={p.id} p={p} i={i} onOpen={() => { blip(700, 0.1); setOpen(p); }} />)}
      </div>
    </section>
  );
}
export function CaseLayer({ open, close }: { open: Project | null; close: () => void }) {
  return <AnimatePresence>{open && <CaseStudy key={open.id} p={open} close={close} />}</AnimatePresence>;
}
