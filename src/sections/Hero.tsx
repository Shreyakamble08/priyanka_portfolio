import { useEffect, useState, type ReactNode } from "react";
import { animate, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useTransform, type MotionValue } from "motion/react";
import { ArrowUpRight, Bell, Check, Search } from "lucide-react";
import { profile, IS_SAMPLE } from "../data/profile";
import { blip, goTo, useMedia } from "../hooks";

/* HERO: "Untangle". p = 0 is complex (scattered), p = 1 is calm (organised).
   Change the headline words here. */
const WORDS = { first: "Designing", calm: "calm", rest: "into complex things." };

type Box = [x: number, y: number, w: number, h: number]; // % of the stage
type Piece = { calm: Box; small: Box; mess: [x: number, y: number, rotate: number]; className: string; body: ReactNode };

const bars = [42, 68, 52, 86, 64, 96, 78];

/* Each piece has a desktop slot (calm), a phone slot (small) and a scattered position (mess). */
const pieces: Piece[] = [
  { calm: [3, 5, 94, 11], small: [4, 3, 92, 9], mess: [30, 74, -11], className: "glass",
    body: <div className="flex h-full items-center justify-between px-4 text-xs"><b className="font-display">Today</b><span className="flex gap-3 text-muted"><Search size={15} /><Bell size={15} /></span></div> },
  { calm: [3, 20, 25, 45], small: [4, 14, 44, 34], mess: [68, 6, 14], className: "bg-blue",
    body: <div className="flex h-full flex-col items-center justify-center gap-2 p-2 text-center">
      {profile.photo ? <img src={profile.photo} alt={profile.name} className="h-1/2 aspect-square rounded-full object-cover" /> : <span className="grid h-14 w-14 place-items-center rounded-full bg-ice font-display font-extrabold text-bg">{profile.initials}</span>}
      <b className="font-display text-sm leading-tight">{profile.name}</b><span className="text-[10px] text-ice">Product designer</span></div> },
  { calm: [30, 20, 43, 45], small: [4, 50, 92, 24], mess: [2, 38, -17], className: "glass",
    body: <div className="flex h-full flex-col p-4"><span className="mono">Clarity</span><div className="mt-2 flex flex-1 items-end gap-[6%]">{bars.map((h, i) => <i key={i} className="flex-1 rounded-t-md bg-blue-hi" style={{ height: `${h}%`, opacity: 0.35 + i * 0.1 }} />)}</div></div> },
  { calm: [75, 20, 22, 21], small: [52, 14, 44, 16], mess: [8, 4, 21], className: "bg-ice text-bg",
    body: <div className="grid h-full place-content-center text-center"><b className="font-display text-2xl sm:text-4xl">1</b><span className="text-[10px]">next step, not ten</span></div> },
  { calm: [75, 44, 22, 21], small: [52, 32, 44, 16], mess: [52, 66, 9], className: "glass",
    body: <div className="flex h-full items-center justify-center gap-2 text-xs">Focus <span className="flex h-5 w-9 justify-end rounded-full bg-blue p-0.5"><i className="h-4 w-4 rounded-full bg-ink" /></span></div> },
  { calm: [3, 69, 45, 26], small: [4, 76, 92, 11], mess: [72, 40, -24], className: "glass",
    body: <div className="flex h-full flex-col justify-center gap-2 px-4 text-xs">{["Listen to people", "Remove the noise"].map(t => <span key={t} className="flex items-center gap-2"><Check size={13} className="text-blue-hi" />{t}</span>)}</div> },
  { calm: [50, 69, 47, 26], small: [4, 89, 92, 8], mess: [40, 14, 16], className: "bg-ink text-bg",
    body: <div className="grid h-full place-items-center font-display text-sm font-extrabold sm:text-lg">Done. That was easy.</div> },
];

/** One interface fragment that travels from its messy spot to its tidy slot. */
function Fragment({ piece, p, i, small }: { piece: Piece; p: MotionValue<number>; i: number; small: boolean }) {
  const [x, y, w, h] = small ? piece.small : piece.calm;
  const [mx, my, r] = piece.mess;
  const left = useTransform(p, v => `${mx + (x - mx) * v}%`);
  const top = useTransform(p, v => `${my + (y - my) * v}%`);
  const rotate = useTransform(p, [0, 1], [r, 0]);
  return (
    <motion.div style={{ left, top, rotate, width: `${w}%`, height: `${h}%`, zIndex: i }}
      className={`absolute overflow-hidden rounded-xl shadow-2xl sm:rounded-2xl ${piece.className}`}>{piece.body}</motion.div>
  );
}

/** A knotted line that pulls straight as things get calmer. */
function Thread({ p }: { p: MotionValue<number> }) {
  const d = useTransform(p, v => {
    const mess = 1 - v;
    return Array.from({ length: 61 }, (_, i) => {
      const x = i * 20 + Math.sin(i * 2.7) * 70 * mess;
      const y = 100 + (Math.sin(i * 1.9) * 80 + Math.cos(i * 4.3) * 40) * mess;
      return `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`;
    }).join(" ");
  });
  const opacity = useTransform(p, [0, 1], [0.8, 0.2]);
  return (
    <svg viewBox="0 0 1200 200" preserveAspectRatio="none" className="pointer-events-none absolute left-1/2 top-1/2 h-40 w-screen -translate-x-1/2 -translate-y-1/2 sm:h-56" aria-hidden>
      <motion.path d={d} style={{ strokeOpacity: opacity }} fill="none" stroke="#c4b5fd" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/** `ready` turns true when the intro has finished. */
export function Hero({ ready }: { ready: boolean }) {
  const still = useReducedMotion();
  const small = useMedia("(max-width: 639px)");
  const p = useMotionValue(0);
  const [value, setValue] = useState(0);
  useMotionValueEvent(p, "change", v => setValue(Math.round(v * 100)));

  // Untangle once, shortly after the intro ends.
  useEffect(() => {
    if (!ready) return;
    if (still) { p.set(1); return; }
    const run = animate(p, 1, { delay: 1.1, duration: 2.4, ease: [0.76, 0, 0.24, 1] });
    return () => run.stop();
  }, [ready, still]);

  const show = (delay: number) => ({
    initial: { opacity: 0, y: 40 },
    animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 },
    transition: { delay, duration: 0.9, ease: [0.16, 1, 0.3, 1] as const },
  });

  return (
    <section id="top" className="relative flex min-h-svh items-center overflow-hidden px-4 pb-10 pt-24">
      {/* Purple radial glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_45%,#5b21b6,transparent_65%)]" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-[1fr_1.05fr]">
        {/* LEFT: headline and actions */}
        <div className="relative z-10 text-center lg:text-left">
          <motion.p {...show(0.1)} className="mono">{profile.role}{IS_SAMPLE && " · sample content"}</motion.p>

          <h1 className="mt-4 font-display leading-[.9] tracking-[-.05em]">
            <motion.span
              {...show(0.2)}
              className="block text-[clamp(1.6rem,3.4vw,3rem)] font-light text-muted"
              style={{ fontFamily: "var(--font-body)" }}
            >
              {WORDS.first}
            </motion.span>

            <motion.span
              {...show(0.3)}
              className="block bg-gradient-to-b from-ink to-blue-hi bg-clip-text pb-[.08em] text-[clamp(7rem,27vw,13rem)] font-extrabold text-transparent lg:text-[clamp(8rem,16vw,14rem)]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {WORDS.calm}
            </motion.span>

            <motion.span
              {...show(0.45)}
              className="block text-[clamp(1.6rem,3.2vw,2.8rem)] font-bold"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {WORDS.rest}
            </motion.span>
          </h1>

          <motion.div {...show(0.6)} className="mt-6">
            <p className="mx-auto max-w-md text-muted lg:mx-0">{profile.intro}</p>
            <div className="mt-5 flex flex-wrap justify-center gap-3 lg:justify-start">
              <button className="btn btn-primary" onClick={() => { blip(); goTo("work"); }}>See the work <ArrowUpRight size={15} /></button>
              <button className="btn" onClick={() => { blip(); goTo("contact"); }}>Get in touch</button>
            </div>
          </motion.div>
        </div>

        {/* RIGHT: the pieces that untangle */}
        <motion.div {...show(0.5)} className="relative mx-auto w-full max-w-xl lg:max-w-[min(100%,78svh)]">
          <Thread p={p} />
          <div className="relative aspect-[4/5] w-full sm:aspect-square" aria-label="Scattered interface pieces organising into one clean screen" role="img">
            {pieces.map((piece, i) => <Fragment key={i} piece={piece} p={p} i={i} small={small} />)}
          </div>
          <label className="mx-auto mt-5 flex max-w-sm items-center gap-3">
            <span className="mono">Complex</span>
            <input type="range" min={0} max={100} value={value} onChange={e => p.set(+e.target.value / 100)} aria-label="From complex to calm" className="flex-1 accent-[#a855f7]" />
            <span className="mono">Calm</span>
          </label>
        </motion.div>
      </div>
    </section>
  );
}