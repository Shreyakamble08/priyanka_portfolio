import { useRef, useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "motion/react";
import { process } from "../data/skills";

/* 36 points of light that rearrange themselves for every design stage. */
const N = 36;
const rand = (i: number, s: number) => { const v = Math.sin(i * 12.9 + s) * 43758.5; return v - Math.floor(v); };
const ring = (i: number, r: number, n = N) => [200 + Math.cos((i / n) * 6.283) * r, 200 + Math.sin((i / n) * 6.283) * r];
const shapes: ((i: number) => number[])[] = [
  i => [30 + rand(i, 1) * 340, 30 + rand(i, 2) * 340],                                   // Discover: scattered
  i => ring(i, 18 + (i % 3) * 14),                                                        // Define: focused
  i => { const a = (i % 6) * 1.047, d = 30 + Math.floor(i / 6) * 28; return [200 + Math.cos(a + d / 200) * d, 200 + Math.sin(a + d / 200) * d]; }, // Ideate: branching
  i => [75 + (i % 6) * 50, 75 + Math.floor(i / 6) * 50],                                  // Design: grid
  i => i < 14 ? [70 + i * 20, 90] : i < 22 ? [100, 135 + (i - 14) * 25] : [160 + ((i - 22) % 7) * 28, 150 + Math.floor((i - 22) / 7) * 80], // Prototype: window
  i => { const t = i / (N - 1); return t < 0.35 ? [80 + t * 270, 200 + t * 270] : [174 + (t - 0.35) * 250, 295 - (t - 0.35) * 280]; }, // Validate: tick
  i => { const t = (i / N) * 6.283; return [200 + Math.sin(t) * 150, 200 + Math.sin(t * 2) * 75]; },  // Iterate: loop
];

export function Process() {
  const ref = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", v => setStep(Math.min(6, Math.max(0, Math.floor(v * 7)))));
  const jump = (k: number) => {
    const el = ref.current!, top = el.offsetTop + ((el.offsetHeight - innerHeight) * (k + 0.5)) / 7;
    const lenis = (window as any).__lenis;
    lenis ? lenis.scrollTo(top) : scrollTo(0, top);
  };
  const pts = Array.from({ length: N }, (_, i) => shapes[step](i));
  return (
    <section id="process" ref={ref} className="relative h-[450vh]">
      <div className="sticky top-0 mx-auto flex h-svh max-w-7xl flex-col justify-center px-5 pt-16 md:grid md:grid-cols-2 md:items-center">
        <div>
          <p className="mono">How I think</p>
          <motion.h2 key={step} initial={{ clipPath: "inset(0 100% 0 0)" }} animate={{ clipPath: "inset(0 0% 0 0)" }} transition={{ duration: 0.6 }}
            className="font-display text-[clamp(3rem,8vw,7rem)] font-extrabold tracking-[-.05em]">{process[step].name}</motion.h2>
          <p className="min-h-14 max-w-md text-lg text-muted">{process[step].text}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {process.map((s, k) => <button key={s.name} onClick={() => jump(k)} aria-current={k === step} className="rounded-full border border-line px-3 py-1.5 font-mono text-[11px] text-muted aria-[current=true]:bg-blue aria-[current=true]:text-ink">{s.name}</button>)}
          </div>
        </div>
        <svg viewBox="0 0 400 400" className="mx-auto mt-4 w-full max-w-[min(34rem,45svh)] md:max-w-xl" aria-hidden>
          <motion.path fill="none" stroke="#2864D9" strokeOpacity={0.5} initial={false} animate={{ d: "M" + pts.map(p => p.map(n => n.toFixed(1)).join(" ")).join(" L") }} transition={{ type: "spring", stiffness: 50, damping: 14 }} />
          {pts.map(([x, y], i) => <motion.circle key={i} r={i % 6 === 0 ? 6 : 3.5} fill={i % 6 === 0 ? "#B5C9FF" : "#65A5FF"} initial={false} animate={{ cx: x, cy: y }} transition={{ type: "spring", stiffness: 60, damping: 13, delay: i * 0.006 }} />)}
        </svg>
      </div>
    </section>
  );
}
