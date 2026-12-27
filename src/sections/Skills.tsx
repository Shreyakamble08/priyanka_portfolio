import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { Sparkles, X } from "lucide-react";
import { skills } from "../data/skills";
import { categories, tools, type Card } from "../data/tools";
import { blip } from "../hooks";

/* ===== Files in /public ===== */
const PERSON = "./skills-person.png";
const LOGO = (name: string) => `./tools/${name}.svg`;

/* Where the tablet in her arm sits, as a share of the image. Change if you swap the picture. */
const DEVICE = { x: 0.33, y: 0.31 };
const IMAGE_RATIO = 268 / 972; // width / height of skills-person.png

/** Card centres as a share of the stage: odd cards go left, even cards go right. */
function slotFor(i: number, total: number) {
  const left = i % 2 === 0;
  const rows = left ? Math.ceil(total / 2) : Math.floor(total / 2);
  const row = Math.floor(i / 2);
  const y = (row + 0.5) / rows;
  const bow = Math.abs(y - 0.5) * 0.22; // top and bottom cards sit closer to her
  return { x: left ? 0.12 + bow : 0.88 - bow, y };
}

/* Tabs: design categories come from tools.ts, everything else (Tools) from skills.ts. */
const GROUPS = skills.map(s => categories[s.group] ? { group: s.group, items: Object.keys(categories[s.group].cards) } : s);

/* Fine grain drawn by the browser, so no image file is needed. */
const GRAIN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)'/%3E%3C/svg%3E")`;

/** Brushed-silk texture: soft folds of violet light, fine threads and grain. */
function Backdrop({ show }: { show: boolean }) {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-[linear-gradient(160deg,#090413_0%,#140A25_48%,#07030f_100%)]" aria-hidden>
      <div className="absolute -left-1/4 top-[8%] h-[38%] w-[90%] -rotate-[18deg] rounded-[50%] bg-[linear-gradient(90deg,transparent,#6d35d966,#C4B5FD26,transparent)] blur-3xl" />
      <div className="absolute -right-1/4 bottom-[6%] h-[34%] w-[95%] -rotate-[18deg] rounded-[50%] bg-[linear-gradient(90deg,transparent,#60A5FA26,#8B5CF655,transparent)] blur-3xl" />
      <div className="absolute inset-0 bg-[repeating-linear-gradient(112deg,transparent_0px,transparent_5px,rgba(233,213,255,0.035)_6px,transparent_9px,transparent_17px)] [mask-image:radial-gradient(ellipse_at_50%_50%,#000_20%,transparent_80%)]" />
      <motion.div className="absolute inset-0 bg-[radial-gradient(ellipse_40%_42%_at_50%_58%,#5b2bb5aa,transparent_72%)]" initial={{ opacity: 0 }} animate={{ opacity: show ? 1 : 0 }} transition={{ duration: 1.2 }} />
      <div className="absolute inset-0 opacity-[0.22] mix-blend-soft-light" style={{ backgroundImage: GRAIN }} />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,#05020bcc_100%)]" />
    </div>
  );
}

/** Dummy picture for a concept card: your image URL if set, else a tiny drawn mock-up. */
function Preview({ card }: { card: Card }) {
  if (card.image) return <img src={card.image} alt="" className="h-full w-full object-cover" />;
  const a = "#8B5CF6", b = "#C4B5FD", c = "#60A5FA", bg = "#1d1035";
  const box = (x: number, y: number, w: number, h: number, fill = a, r = 3) => <rect key={`${x}-${y}-${w}`} x={x} y={y} width={w} height={h} rx={r} fill={fill} />;
  const dot = (x: number, y: number, r: number, fill = b) => <circle key={`${x}-${y}-${r}`} cx={x} cy={y} r={r} fill={fill} />;
  const line = (d: string, stroke = b) => <path d={d} fill="none" stroke={stroke} strokeWidth="3" strokeLinecap="round" />;
  const art = {
    research: <>{dot(33, 27, 15, a)}{dot(33, 27, 9, bg)}{line("M44 38L56 50")}{box(52, 12, 20, 5, c)}{box(56, 23, 16, 5, b)}</>,
    people: <>{dot(27, 22, 9, a)}{box(14, 34, 26, 18, a, 9)}{dot(55, 24, 8, c)}{box(43, 35, 24, 17, c, 8)}</>,
    journey: <>{line("M14 42C30 42 24 18 40 18S52 40 66 28")}{dot(14, 42, 7, a)}{dot(40, 18, 7, b)}{dot(66, 28, 7, c)}</>,
    wire: <>{box(8, 8, 64, 10, b)}{box(8, 22, 28, 30)}{box(40, 22, 32, 8, c)}{box(40, 34, 32, 5, b)}{box(40, 43, 20, 9, a, 5)}</>,
    tree: <>{line("M40 18V30M18 42V30H62V42M40 30V42")}{box(30, 8, 20, 11)}{box(9, 40, 18, 11, c)}{box(31, 40, 18, 11, b)}{box(53, 40, 18, 11, c)}</>,
    test: <>{box(10, 9, 44, 42, "#2c1a52", 5)}{line("M18 22l4 4 8-8M18 38l4 4 8-8", c)}{box(36, 21, 12, 4, b)}{box(36, 37, 12, 4, b)}{dot(62, 40, 9, a)}</>,
    hierarchy: <>{box(12, 9, 52, 13, b)}{box(12, 27, 40, 7)}{box(12, 39, 26, 4, c)}{box(12, 47, 30, 4, c)}</>,
    type: <><text x="9" y="43" fontSize="36" fontWeight="800" fill={b} fontFamily="sans-serif">Aa</text>{box(58, 18, 14, 5, a)}{box(58, 28, 10, 5, c)}{box(58, 38, 14, 5, a)}</>,
    color: <>{dot(24, 30, 15, a)}{dot(40, 30, 15, c)}{dot(56, 30, 15, b)}</>,
    devices: <>{box(8, 12, 40, 30)}{box(12, 16, 32, 22, bg)}{box(4, 44, 48, 4, b, 2)}{box(56, 18, 18, 32, c, 4)}{box(59, 22, 12, 22, bg, 2)}</>,
    touch: <>{box(12, 14, 56, 18, a, 9)}{dot(46, 34, 12, "#C4B5FD66")}{dot(46, 34, 5, "#fff")}{box(24, 46, 32, 5, c)}</>,
    target: <>{dot(40, 30, 24, a)}{dot(40, 30, 16, bg)}{dot(40, 30, 9, c)}{dot(40, 30, 3, "#fff")}</>,
    blocks: <>{box(10, 8, 28, 20)}{box(42, 8, 28, 20, c)}{box(10, 32, 18, 20, b)}{box(32, 32, 38, 20)}</>,
    tokens: <>{[a, b, c].map((f, k) => <g key={f}>{box(10, 9 + k * 16, 11, 11, f)}{box(28, 12 + k * 16, 42 - k * 9, 5, "#C4B5FD88")}</g>)}</>,
    guide: <>{box(14, 6, 52, 48, "#2c1a52", 5)}{box(21, 13, 24, 6, b)}{dot(25, 31, 5, a)}{dot(39, 31, 5, c)}{dot(53, 31, 5, b)}{box(21, 43, 38, 4, a)}</>,
  }[card.art];
  return (
    <svg viewBox="0 0 80 60" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <rect width="80" height="60" fill={bg} />{art}
    </svg>
  );
}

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
function ToolCard({ name, card, i, total, size, origin, still, selected, onSelect }: {
  name: string; card?: Card; i: number; total: number; size: Size; origin: { x: number; y: number }; still: boolean; selected: boolean; onSelect: () => void;
}) {
  const [landed, setLanded] = useState(still);
  const tool = tools[name];
  const slot = slotFor(i, total);
  const side = slot.x < 0.5 ? -1 : 1;

  const compact = size.w < 700;
  // never closer to the centre than the girl's outline
  const clear = size.h * IMAGE_RATIO * 0.5 + 6;
  const room = size.w / 2 - clear; // free space on one side of her
  const cw = compact ? Math.min(124, room) : Math.min(size.w < 960 ? 200 : 244, room);
  const ch = compact ? 86 : 76;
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
            {!tool && (
              <span className={`block shrink-0 overflow-hidden rounded-lg ${compact ? "h-10 w-16" : "h-12 w-16"}`}>
                {card && <Preview card={card} />}
              </span>
            )}
            <span className="min-w-0">
              <span className={`block font-display font-bold leading-tight text-[#F8F5FF] ${compact ? "text-[10px]" : "text-sm"}`}>{compact ? name : tool?.label ?? name}</span>
              {!compact && <span className="mt-0.5 block text-[11px] leading-snug text-[#C4B5FD]">{tool?.short ?? card?.short}</span>}
            </span>
          </motion.button>
        </motion.div>
      </motion.div>
    </>
  );
}

export function Skills() {
  const toolsIndex = Math.max(0, GROUPS.findIndex(s => s.group === "Tools"));
  const [catIdx, setCatIdx] = useState(toolsIndex); // opens on the software tools
  const [focused, setFocused] = useState<string | null>(null);
  const [phase, setPhase] = useState(0); // 0 hidden · 1 girl · 2 laptop glows · 3 tools fly
  const [stage, size] = useSize();
  const inView = useInView(stage, { once: true, amount: 0.4 });
  const still = !!useReducedMotion();
  const category = GROUPS[catIdx];
  const cards = categories[category.group]?.cards;
  const shown = focused ? cards?.[focused] : undefined;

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
    <section id="skills" className="relative isolate flex min-h-svh flex-col justify-center overflow-hidden bg-[#090413] pb-3 pt-[4.5rem]">
      <Backdrop show={inView} />

      <div className="relative mx-auto w-full max-w-7xl px-3">
        <div className="text-center">
          <p className="mono mb-1 inline-flex items-center gap-2 !text-[#C4B5FD]"><Sparkles size={14} />Capabilities · Toolkit</p>
          <h2 className="font-display text-[clamp(1.6rem,min(7vw,7svh),3.25rem)] font-extrabold leading-tight tracking-[-0.045em] text-[#F8F5FF]">
            The tools around <span className="bg-gradient-to-r from-[#E9D5FF] to-[#8B5CF6] bg-clip-text text-transparent">the craft.</span>
          </h2>
        </div>

        <div className="mt-2 flex flex-wrap justify-center gap-1.5 sm:mt-3 sm:gap-2">
          {GROUPS.map((s, k) => (
            <button key={s.group} onClick={() => selectCategory(k)} aria-pressed={k === catIdx}
              className="rounded-full border border-[#C4B5FD]/25 bg-white/[0.04] px-3 py-1 font-mono text-[10px] sm:px-4 sm:py-1.5 sm:text-[11px] text-[#C4B5FD] transition hover:border-[#C4B5FD]/60 aria-pressed:bg-[#6d35d9] aria-pressed:text-white">
              {s.group} · {String(s.items.length).padStart(2, "0")}
            </button>
          ))}
        </div>

        {/* ===== Stage ===== */}
        <div ref={stage} className="relative mx-auto mt-3 h-[clamp(390px,calc(100svh-14.5rem),640px)] w-full max-w-[1100px]">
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
                {category.items.slice(0, 8).map((name, i, list) => (
                  <ToolCard key={name} name={name} card={cards?.[name]} i={i} total={list.length} size={size} origin={origin} still={still} selected={focused === name} onSelect={() => select(name, i)} />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* selected card details: floats over the bottom so it adds no height */}
        <div className="pointer-events-none absolute inset-x-3 bottom-0 z-40 flex justify-center" aria-live="polite">
          <AnimatePresence mode="wait">
            {focused && (
              <motion.div key={focused} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                className="pointer-events-auto flex max-w-md items-center gap-4 rounded-2xl border border-[#8B5CF6]/40 bg-[#231239f2] px-5 py-3 backdrop-blur-xl">
                {shown && <span className="block h-16 w-20 shrink-0 overflow-hidden rounded-xl"><Preview card={shown} /></span>}
                <div>
                  {cards && <p className="mono !text-[10px] !text-[#C4B5FD]">{categories[category.group].summary}</p>}
                  <p className="font-display font-bold text-[#F8F5FF]">{tools[focused]?.label ?? focused}</p>
                  <p className="text-sm text-[#E9D5FF]">{tools[focused]?.detail ?? shown?.detail}</p>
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