import { lazy, Suspense } from "react";
import { motion } from "motion/react";
import { ArrowDown, Mail } from "lucide-react";
import { profile, IS_SAMPLE } from "../data/profile";
import { blip, goTo, useMedia } from "../hooks";

const Ribbon3D = lazy(() => import("../components/Ribbon3D"));

export function Hero() {
  const mobile = useMedia("(max-width: 767px)");
  const still = useMedia("(prefers-reduced-motion: reduce)");
  return (
    <section id="top" className="relative min-h-svh overflow-hidden">
      <Suspense fallback={null}><Ribbon3D mobile={mobile} still={still} /></Suspense>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-bg/70 via-transparent to-bg" />
      <div className="relative mx-auto flex min-h-svh max-w-7xl flex-col px-5 pb-8 pt-28">
        <div className="mono flex flex-wrap items-center justify-between gap-3">
          <span>{profile.name} — {profile.role}</span>
          {profile.availability && <span className="flex items-center gap-2"><i className="h-2 w-2 animate-pulse rounded-full bg-[#28c840]" />{profile.availability}{IS_SAMPLE && " (sample)"}</span>}
        </div>
        <h1 className="mt-[5vh] font-display text-[clamp(3rem,10vw,9rem)] font-extrabold leading-[.9] tracking-[-.05em]">
          {profile.headline.map((line, i) => (
            <span key={line} className="-mb-[.1em] block overflow-hidden pb-[.2em]">
              <motion.span className={`block ${i === 1 ? "pl-[8vw] font-extralight text-ice" : ""}`}
                initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ delay: 0.9 + i * 0.12, duration: 1, ease: [0.16, 1, 0.3, 1] }}>{line}</motion.span>
            </span>
          ))}
        </h1>
        <div className="glass mt-auto max-w-md rounded-3xl p-5">
          <p className="text-muted">{profile.intro}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <button className="btn btn-primary" onClick={() => { blip(); goTo("work"); }}>Explore work <ArrowDown size={15} /></button>
            <button className="btn" onClick={() => { blip(); goTo("contact"); }}><Mail size={15} />Contact</button>
          </div>
        </div>
      </div>
    </section>
  );
}
