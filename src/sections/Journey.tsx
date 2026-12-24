import { useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { journey, principles } from "../data/journey";
import { IS_SAMPLE } from "../data/profile";
import { blip } from "../hooks";

/** A card clipped to a string. It sways, and flips to a holographic back. */
function Hanging({ i, front, back, label }: { i: number; front: ReactNode; back: ReactNode; label: string }) {
  const [flip, set] = useState(false);
  return (
    <motion.li className="relative origin-top pt-9" initial={{ rotate: i % 2 ? 14 : -14, y: -40, opacity: 0 }} whileInView={{ rotate: i % 2 ? 1.5 : -1.5, y: i % 2 ? 16 : 0, opacity: 1 }} viewport={{ once: true }} transition={{ type: "spring", stiffness: 60, damping: 5, delay: i * 0.1 }} whileHover={{ rotate: i % 2 ? -3 : 3 }}>
      <i className="absolute left-1/2 top-0 h-12 w-3 -translate-x-1/2 rounded-sm bg-gradient-to-b from-[#dbe5ff] to-[#5d7099] z-10" />
      <button onClick={() => { set(!flip); blip(600); }} aria-pressed={flip} aria-label={`Flip card: ${label}`} className="block h-80 w-full [perspective:1000px]">
        <motion.div className="relative h-full [transform-style:preserve-3d]" animate={{ rotateY: flip ? 180 : 0 }} transition={{ type: "spring", stiffness: 70, damping: 13 }}>
          <div className="face glass" aria-hidden={flip}>{front}</div>
          <div className="face holo [transform:rotateY(180deg)]" aria-hidden={!flip}>{back}</div>
        </motion.div>
      </button>
    </motion.li>
  );
}

const Line = ({ children }: { children: ReactNode }) => (
  <div className="relative mt-14">
    {/* the string */}
    <svg className="absolute inset-x-0 -top-2 hidden h-10 w-full lg:block" preserveAspectRatio="none" viewBox="0 0 100 10" aria-hidden><path d="M0 1 Q50 8 100 1" fill="none" stroke="#65A5FF" strokeOpacity=".7" vectorEffect="non-scaling-stroke" /></svg>
    <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">{children}</ul>
  </div>
);

export function Journey() {
  return (
    <>
      <section id="journey" className="wrap">
        <p className="mono">Journey {IS_SAMPLE && "· sample entries"}</p>
        <h2 className="h2">Pinned along the way.</h2>
        <Line>
          {journey.map((j, i) => <Hanging key={j.title} i={i} label={j.title}
            front={<><div className="grid flex-1 place-items-center rounded-xl font-display text-4xl font-extrabold" style={{ background: j.color }}>{j.when.slice(0, 4)}</div><p className="mt-3 font-display text-lg font-bold leading-tight">{j.title}</p><p className="mono mt-1">{j.place}</p></>}
            back={<><p className="font-mono text-xs">{j.when}</p><p className="mt-4 font-display text-xl font-bold">{j.title}</p><p className="mt-3 text-sm">{j.detail}</p></>} />)}
        </Line>
      </section>
      <section id="principles" className="wrap">
        <p className="mono">Design principles</p>
        <h2 className="h2">What I hold on to.</h2>
        <Line>
          {principles.map((p, i) => <Hanging key={p.title} i={i} label={p.title}
            front={<div className="flex h-full flex-col justify-between"><span className="mono">Tap to flip</span><p className="font-display text-3xl font-extrabold leading-tight">{p.title}</p></div>}
            back={<p className="my-auto font-display text-2xl font-bold">{p.detail}</p>} />)}
        </Line>
      </section>
    </>
  );
}
