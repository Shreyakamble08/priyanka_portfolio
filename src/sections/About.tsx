import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FileText } from "lucide-react";
import { about, profile, IS_SAMPLE } from "../data/profile";
import { MacWindow } from "../components/MacWindow";
import { blip } from "../hooks";

export function About() {
  const [i, set] = useState(0);
  return (
    <section id="about" className="wrap">
      <p className="mono">About {IS_SAMPLE && "· sample content"}</p>
      {/* Words light up one by one as they scroll into view */}
      <h2 className="h2 max-w-5xl">
        {about.lead.split(" ").map((w, k) => (
          <motion.span key={k} className="inline-block pr-[.25em]" initial={{ opacity: 0.12, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-20% 0px" }} transition={{ delay: k * 0.07 }}>{w}</motion.span>
        ))}
      </h2>
      <div className="mt-12 grid items-center gap-8 md:grid-cols-[.7fr_1.3fr]">
        <motion.div drag dragSnapToOrigin whileDrag={{ scale: 1.04 }} className="glass mx-auto w-60 rotate-[-5deg] cursor-grab rounded-3xl p-3">
          {profile.photo
            ? <img src={profile.photo} alt={profile.name} loading="lazy" className="aspect-[4/5] w-full rounded-2xl object-cover" />
            : <div className="grid aspect-[4/5] place-items-center rounded-2xl bg-gradient-to-br from-blue to-navy font-display text-7xl font-extrabold">{profile.initials}</div>}
          <p className="mono pt-3 text-center">{profile.name}</p>
        </motion.div>
        <MacWindow title={`~/about/${about.files[i].name}`}>
          <div className="grid sm:grid-cols-[190px_1fr]">
            <ul className="flex overflow-x-auto border-line p-2 sm:block sm:border-r">
              {about.files.map((f, k) => (
                <li key={f.name}><button onClick={() => { set(k); blip(500 + k * 60); }} aria-pressed={i === k} className="flex w-full items-center gap-2 whitespace-nowrap rounded-lg px-3 py-2 font-mono text-xs text-muted aria-pressed:bg-blue aria-pressed:text-ink"><FileText size={14} />{f.name}</button></li>
              ))}
            </ul>
            <div className="min-h-56 p-6 sm:p-9">
              <AnimatePresence mode="wait">
                <motion.p key={i} initial={{ opacity: 0, filter: "blur(8px)" }} animate={{ opacity: 1, filter: "blur(0px)" }} exit={{ opacity: 0 }} className="font-display text-2xl font-light leading-snug sm:text-3xl">{about.files[i].text}</motion.p>
              </AnimatePresence>
            </div>
          </div>
        </MacWindow>
      </div>
    </section>
  );
}
