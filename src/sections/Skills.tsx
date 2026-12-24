import { useState } from "react";
import { motion } from "motion/react";
import { skills } from "../data/skills";
import { MacWindow } from "../components/MacWindow";
import { blip } from "../hooks";

export function Skills() {
  const [i, set] = useState(0);
  const g = skills[i];
  return (
    <section id="skills" className="wrap">
      <p className="mono">Capabilities</p>
      <div className="mt-6 flex flex-col">
        {skills.map((s, k) => (
          <button key={s.group} onClick={() => { set(k); blip(420 + k * 70); }} onMouseEnter={() => set(k)} aria-pressed={k === i}
            className="border-t border-line py-3 text-left font-display text-[clamp(2rem,6vw,5rem)] font-extrabold tracking-[-.04em] text-ink/25 transition-all duration-500 aria-pressed:pl-6 aria-pressed:text-ink">{s.group}</button>
        ))}
      </div>
      <MacWindow title={`${g.group} — layers`} className="mt-6">
        <div key={g.group} className="flex min-h-40 flex-wrap content-center justify-center gap-3 p-6">
          {g.items.map((t, k) => (
            <motion.span key={t} drag dragSnapToOrigin initial={{ opacity: 0, scale: 0.4, y: 40 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ type: "spring", delay: k * 0.05 }} whileHover={{ scale: 1.08, rotate: k % 2 ? 3 : -3 }}
              className="glass cursor-grab rounded-full px-5 py-3 text-sm">{t}</motion.span>
          ))}
        </div>
      </MacWindow>
    </section>
  );
}
