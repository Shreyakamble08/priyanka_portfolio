import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { Sparkles, X } from "lucide-react";
import { skills } from "../data/skills";
import { tools } from "../data/tools";
import { blip } from "../hooks";

/* ===== Files in /public ===== */
const PERSON = "./skills-person.png";
const LOGO = (name: string) => `./tools/${name}.svg`;

/* Where the tablet in her arm sits, as a share of the image. Change if you swap the picture. */
const DEVICE = { x: 0.33, y: 0.31 };
const IMAGE_RATIO = 268 / 972; // width / height of skills-person.png

/* Card centres as a share of the stage. Order alternates left, right. */
const SLOTS = [
  { x: 0.23, y: 0.13 }, { x: 0.77, y: 0.13 },
  { x: 0.13, y: 0.38 }, { x: 0.87, y: 0.38 },
  { x: 0.14, y: 0.63 }, { x: 0.86, y: 0.63 },
  { x: 0.23, y: 0.87 }, { x: 0.77, y: 0.87 },
];

type Size = { w: number; h: number };

/** Measures the stage so cards can fly in real pixels. */
function useSize() {
  const ref = useRef<HTMLDivElement>(null);
  const [size, set] = useState<Size>({ w: 0, h: 0 });
  useEffect(() => {
    const ro = new ResizeObserver(([e]) => set({ w: e.contentRect.width, h: e.contentRect.height }));
    ro.observe(ref.current!);
    return () => ro.disconnect();
  }, []);
  return [ref, size] as const;
}

/** One tool window: flies out of the device along a curve, then floats. */
function ToolCard({ name, i, size, origin, still, selected, onSelect }: {
  name: string; i: number; size: Size; origin: { x: number; y: number }; still: boolean; selected: boolean; onSelect: () => void;
}) {
  const [landed, setLanded] = useState(still);
  const tool = tools[name];
  const slot = SLOTS[i];
  const side = slot.x < 0.5 ? -1 : 1;

  const compact = size.w < 700;
  const cw = compact ? Math.min(108, size.w * 0.3) : size.w < 1000 ? 180 : 232;
  const ch = compact ? 84 : 76;
  // never closer to the centre than the girl's outline
  const clear = size.h * IMAGE_RATIO * 0.5 + 8;
  const x = side < 0
    ? Math.max(cw / 2, Math.min(slot.x * size.w, size.w / 2 - clear - cw / 2))
    : Math.min(size.w - cw / 2, Math.max(slot.x * size.w, size.w / 2 + clear + cw / 2));
  const y = slot.y * size.h;
  // curve control point: head outwards first, then up or down (keeps clear of her face)
  const mx = origin.x + (x - origin.x) * 0.7;
  const my = origin.y + (y - origin.y) * 0.2 + 30;
  const delay = still ? 0 : i * 0.16;
  const at = (px: number, py: number) => ({ x: px - cw / 2, y: py - ch / 2 });
  const start = at(origin.x, origin.y), middle = at(mx, my), end = at(x, y);

  return (
    <>
      {/* light trail */}
      {!still && !landed && (
        <svg className="pointer-events-none absolute inset-0 z-20 h-full w-full overflow-visible" aria-hidden>
          <motion.path d={`M${origin.x} ${origin.y} Q${mx} ${my} ${x} ${y}`} fill="none" stroke={side < 0 ? "#8B5CF6" : "#60A5FA"} strokeWidth="2" strokeLinecap="round"
            style={{ filter: "drop-shadow(0 0 6px currentColor)", color: "#C4B5FD" }}
            initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: [0, 0.9, 0] }} transition={{ delay, duration: 1.1 + (i % 3) * 0.12, ease: "easeOut" }} />
        </svg>
      )}
      <motion.div className="absolute left-0 top-0 z-30" style={{ width: cw, height: ch }}
        initial={still ? false : { ...start, scale: 0.12, rotate: side * -35, opacity: 0 }}
        animate={landed
          ? { ...end, scale: 1, rotate: 0, opacity: 1 }
          : { x: [start.x, middle.x, end.x], y: [start.y, middle.y, end.y], scale: [0.12, 0.8, 1], rotate: [side * -35, side * 8, 0], opacity: [0, 1, 1] }}
        exit={{ ...start, scale: 0.12, opacity: 0, transition: { duration: 0.35 } }}
        transition={landed ? { duration: 0.2 } : { delay, duration: 1.1 + (i % 3) * 0.12, ease: [0.22, 1, 0.36, 1] }}
        onAnimationComplete={() => setLanded(true)}>
        {/* gentle floating once landed */}
        <motion.div className="h-full" animate={landed && !still ? { y: [0, -6, 0] } : { y: 0 }} transition={{ duration: 4 + (i % 4) * 0.5, repeat: Infinity, ease: "easeInOut" }}>
          <motion.button type="button" onClick={onSelect} aria-pressed={selected} aria-label={tool?.label ?? name}
            whileHover={{ scale: 1.07 }} whileFocus={{ scale: 1.07 }} whileTap={{ scale: 0.97 }}
            className={`group flex h-full w-full items-center gap-3 rounded-2xl border bg-[#23123999] p-2.5 backdrop-blur-xl transition-[border-color,box-shadow] duration-300 ${compact ? "flex-col justify-center gap-1 text-center" : "text-left"} ${selected ? "border-[#C4B5FD] shadow-[0_0_34px_#8B5CF6aa]" : "border-[#8B5CF6]/40 shadow-[0_18px_40px_-18px_#000,0_0_18px_#8B5CF633] hover:border-[#C4B5FD] hover:shadow-[0_0_34px_#8B5CF688]"}`}>
            {tool && (
              <span className={`grid shrink-0 place-items-center rounded-xl bg-[#F8F5FF] transition-transform duration-300 group-hover:rotate-6 ${compact ? "h-9 w-9" : "h-12 w-12"}`}>
                <img src={LOGO(tool.logo)} alt="" className={compact ? "h-6 w-6 object-contain" : "h-8 w-8 object-contain"}
                  onError={e => { if (tool.logo === "figjam") e.currentTarget.src = LOGO("figma"); }} />
              </span>
            )}
            <span className="min-w-0">
              <span className={`block font-display font-bold leading-tight text-[#F8F5FF] ${compact ? "text-[10px]" : "text-sm"}`}>{compact ? name : tool?.label ?? name}</span>
              {tool && !compact && <span className="mt-0.5 block text-[11px] leading-snug text-[#C4B5FD]">{tool.short}</span>}
            </span>
          </motion.button>
        </motion.div>
      </motion.div>
    </>
  );
}

export function Skills() {
  const toolsIndex = Math.max(0, skills.findIndex(s => s.group === "Tools"));
  const [catIdx, setCatIdx] = useState(toolsIndex); // opens on the software tools
  const [focused, setFocused] = useState<string | null>(null);
  const [phase, setPhase] = useState(0); // 0 hidden · 1 girl · 2 laptop glows · 3 tools fly
  const [stage, size] = useSize();
  const inView = useInView(stage, { once: true, amount: 0.4 });
  const still = !!useReducedMotion();
  const category = skills[catIdx];

  // The sequence plays once, when the section is reached.
  useEffect(() => {
    if (!inView) return;
    if (still) { setPhase(3); return; }
    const timers = [setTimeout(() => setPhase(1), 150), setTimeout(() => setPhase(2), 1700), setTimeout(() => setPhase(3), 2300)];
    return () => timers.forEach(clearTimeout);
  }, [inView, still]);

  const selectCategory = (k: number) => { setFocused(null); setCatIdx(k); blip(420 + k * 70); };
  const select = (name: string, i: number) => { setFocused(focused === name ? null : name); blip(520 + i * 60); };

  // position of the device in stage pixels
  const girlW = size.h * IMAGE_RATIO;
  const origin = { x: size.w / 2 - girlW / 2 + girlW * DEVICE.x, y: size.h * DEVICE.y };

  return (
    <section id="skills" className="relative isolate overflow-hidden bg-[#090413] py-16 md:py-20">
      <motion.div className="pointer-events-none absolute inset-0 -z-10" initial={{ opacity: 0 }} animate={{ opacity: inView ? 1 : 0 }} transition={{ duration: 0.9 }}
        style={{ background: "radial-gradient(ellipse 45% 40% at 50% 55%, #2e1466 0%, #140A25 55%, transparent 100%), radial-gradient(circle at 85% 20%, #60A5FA1f, transparent 40%)" }} />

      <div className="mx-auto max-w-7xl px-4">
        <div className="text-center">
          <p className="mono mb-3 inline-flex items-center gap-2 !text-[#C4B5FD]"><Sparkles size={14} />Capabilities · Toolkit</p>
          <h2 className="font-display text-4xl font-extrabold tracking-[-0.045em] text-[#F8F5FF] md:text-6xl">
            The tools around <span className="bg-gradient-to-r from-[#E9D5FF] to-[#8B5CF6] bg-clip-text text-transparent">the craft.</span>
          </h2>
        </div>

        <div className="mt-7 flex flex-wrap justify-center gap-2">
          {skills.map((s, k) => (
            <button key={s.group} onClick={() => selectCategory(k)} aria-pressed={k === catIdx}
              className="rounded-full border border-[#C4B5FD]/25 bg-white/[0.04] px-4 py-1.5 font-mono text-[11px] text-[#C4B5FD] transition hover:border-[#C4B5FD]/60 aria-pressed:bg-[#6d35d9] aria-pressed:text-white">
              {s.group} · {String(s.items.length).padStart(2, "0")}
            </button>
          ))}
        </div>

        {/* ===== Stage ===== */}
        <div ref={stage} className="relative mx-auto mt-10 h-[460px] w-full max-w-[1150px] sm:h-[600px] lg:h-[clamp(620px,86svh,780px)]">
          {/* floor glow */}
          <div className="absolute bottom-0 left-1/2 h-8 w-64 -translate-x-1/2 rounded-[50%] bg-[#8B5CF6]/40 blur-xl" aria-hidden />

          <div className="pointer-events-none absolute left-1/2 top-0 z-10 h-full -translate-x-1/2" style={{ width: girlW }}>
            <motion.img src={PERSON} alt="3D character of a product designer in a lavender sweater, holding her device" loading="lazy"
              className="h-full w-full object-contain drop-shadow-[0_25px_35px_rgba(0,0,0,0.55)]"
              initial={{ opacity: 0, scale: 0.92 }} animate={phase >= 1 ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.92 }} transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }} />
            {/* activation: glow, flash and pulse on the device */}
            {!still && phase >= 2 && (
              <span key={category.group} className="absolute" style={{ left: `${DEVICE.x * 100}%`, top: `${DEVICE.y * 100}%` }}>
                {[0, 1].map(k => (
                  <motion.i key={k} className="absolute -ml-10 -mt-10 block h-20 w-20 rounded-full border-2 border-[#C4B5FD]"
                    initial={{ scale: 0.2, opacity: 0.9 }} animate={{ scale: 2.4, opacity: 0 }} transition={{ duration: 0.9, delay: k * 0.25 }} />
                ))}
                <motion.i className="absolute -ml-12 -mt-12 block h-24 w-24 rounded-full mix-blend-screen"
                  style={{ background: "radial-gradient(circle, #ffffff 0%, #8B5CF6cc 30%, #60A5FA55 55%, transparent 70%)" }}
                  initial={{ opacity: 0, scale: 0.3 }} animate={{ opacity: [0, 1, 0.5, 0], scale: [0.3, 1.2, 1, 0.8] }} transition={{ duration: 2 }} />
              </span>
            )}
          </div>

          <AnimatePresence mode="wait">
            {phase >= 3 && size.w > 0 && (
              <motion.div key={category.group} className="absolute inset-0" exit={{ opacity: 0, transition: { duration: 0.35 } }}>
                {category.items.slice(0, SLOTS.length).map((name, i) => (
                  <ToolCard key={name} name={name} i={i} size={size} origin={origin} still={still} selected={focused === name} onSelect={() => select(name, i)} />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* selected tool details (space is reserved so the page doesn't jump) */}
        <div className="mt-5 flex min-h-20 justify-center" aria-live="polite">
          <AnimatePresence mode="wait">
            {focused && (
              <motion.div key={focused} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                className="flex max-w-md items-center gap-4 rounded-2xl border border-[#8B5CF6]/40 bg-[#231239bf] px-5 py-3 backdrop-blur-xl">
                <div>
                  <p className="font-display font-bold text-[#F8F5FF]">{tools[focused]?.label ?? focused}</p>
                  <p className="text-sm text-[#E9D5FF]">{tools[focused]?.detail ?? `Part of my ${category.group} practice.`}</p>
                </div>
                <button onClick={() => setFocused(null)} aria-label="Close details" className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/20 text-white"><X size={14} /></button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}