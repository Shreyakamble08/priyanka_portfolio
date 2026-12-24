import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { profile, IS_SAMPLE } from "../../data/profile";
import { blip, goTo } from "../../hooks";

/** `ready` turns true when the intro has finished. Nothing shows before that. */
export function Hero({ ready }: { ready: boolean }) {
  const show = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 },
    transition: { delay, duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
  });
  return (
    <section id="top" className="mx-auto max-w-6xl px-4 pt-24">
      {/* soft light panel, so the hero stands apart from the dark page */}
      <motion.div {...show(0)} className="grid items-center gap-8 rounded-[2rem] bg-[linear-gradient(135deg,#f4f7ff_0%,#dbe6ff_55%,#b5c9ff_100%)] p-7 text-bg sm:p-10 md:grid-cols-[1.4fr_1fr] md:p-12">
        <div>
          {profile.availability && (
            <motion.p {...show(0.15)} className="inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1.5 text-xs font-medium">
              <i className="h-2 w-2 rounded-full bg-[#1f9d55]" />{profile.availability}{IS_SAMPLE && " (sample)"}
            </motion.p>
          )}
          <motion.h1 {...show(0.25)} className="mt-5 font-display text-[clamp(2.2rem,5vw,3.8rem)] font-extrabold leading-[1.05] tracking-[-.035em]">
            {profile.headline.map((line, i) => <span key={line} className={`block ${i ? "text-blue" : ""}`}>{line}</span>)}
          </motion.h1>
          <motion.p {...show(0.35)} className="mt-4 max-w-md text-navy/80">{profile.intro}</motion.p>
          <motion.div {...show(0.45)} className="mt-6 flex flex-wrap gap-3">
            <button onClick={() => { blip(); goTo("work"); }} className="inline-flex items-center gap-2 rounded-full bg-bg px-5 py-3 text-sm text-ink transition hover:-translate-y-0.5">See my work <ArrowRight size={15} /></button>
            <button onClick={() => { blip(); goTo("contact"); }} className="rounded-full border border-bg/25 px-5 py-3 text-sm transition hover:bg-white/60">Say hello</button>
          </motion.div>
        </div>

        {/* HERO IMAGE: set `photo` in src/data/profile.ts */}
        <motion.div {...show(0.3)} className="mx-auto w-full max-w-[18rem]">
          {profile.photo
            ? <img src={profile.photo} alt={profile.name} className="aspect-[4/5] w-full rounded-t-full rounded-b-3xl object-cover object-top" />
            : <div className="grid aspect-[4/5] w-full place-items-center rounded-t-full rounded-b-3xl bg-gradient-to-b from-blue to-navy font-display text-6xl font-extrabold text-ink">{profile.initials}</div>}
        </motion.div>
      </motion.div>
    </section>
  );
}