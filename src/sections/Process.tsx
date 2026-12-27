import { useRef, useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "motion/react";
import { process } from "../data/skills";

/* ===== Background image path (place file in /public) ===== */
const PROCESS_BG_IMAGE = "/herobg.jpg";

/* 36 points of light that rearrange themselves for every design stage. */
const N = 36;
const rand = (i: number, s: number) => {
  const v = Math.sin(i * 12.9 + s) * 43758.5;
  return v - Math.floor(v);
};
const ring = (i: number, r: number, n = N) => [
  200 + Math.cos((i / n) * 6.283) * r,
  200 + Math.sin((i / n) * 6.283) * r,
];

const shapes: ((i: number) => number[])[] = [
  // Discover: scattered
  (i) => [30 + rand(i, 1) * 340, 30 + rand(i, 2) * 340],
  // Define: focused
  (i) => ring(i, 18 + (i % 3) * 14),
  // Ideate: branching
  (i) => {
    const a = (i % 6) * 1.047;
    const d = 30 + Math.floor(i / 6) * 28;
    return [
      200 + Math.cos(a + d / 200) * d,
      200 + Math.sin(a + d / 200) * d,
    ];
  },
  // Design: grid
  (i) => [75 + (i % 6) * 50, 75 + Math.floor(i / 6) * 50],
  // Prototype: window
  (i) =>
    i < 14
      ? [70 + i * 20, 90]
      : i < 22
        ? [100, 135 + (i - 14) * 25]
        : [160 + ((i - 22) % 7) * 28, 150 + Math.floor((i - 22) / 7) * 80],
  // Validate: tick
  (i) => {
    const t = i / (N - 1);
    return t < 0.35
      ? [80 + t * 270, 200 + t * 270]
      : [174 + (t - 0.35) * 250, 295 - (t - 0.35) * 280];
  },
  // Iterate: loop
  (i) => {
    const t = (i / N) * 6.283;
    return [200 + Math.sin(t) * 150, 200 + Math.sin(t * 2) * 75];
  },
];

export function Process() {
  const ref = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (v) =>
    setStep(Math.min(6, Math.max(0, Math.floor(v * 7)))),
  );

  const jump = (k: number) => {
    const el = ref.current!;
    const top = el.offsetTop + ((el.offsetHeight - innerHeight) * (k + 0.5)) / 7;
    const lenis = (window as any).__lenis;
    lenis ? lenis.scrollTo(top) : scrollTo(0, top);
  };

  const pts = Array.from({ length: N }, (_, i) => shapes[step](i));
  const pathD =
    "M" + pts.map((p) => p.map((n) => n.toFixed(1)).join(" ")).join(" L");

  const current = process[step] as typeof process[number] & {
    detail?: string;
    tags?: string[];
  };

  return (
    <section
      id="process"
      ref={ref}
      className="relative h-[360vh] overflow-clip bg-[#070313]"
    >
      {/* ===== Full-screen dark purple → black background image ===== */}
      <div className="pointer-events-none sticky top-0 h-svh w-full overflow-hidden">
        {PROCESS_BG_IMAGE ? (
          <img
            src={PROCESS_BG_IMAGE}
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover"
          />
        ) : (
          <div
            className="h-full w-full"
            style={{
              background:
                "linear-gradient(180deg, #1a0b36 0%, #0d0420 48%, #05020c 100%)",
            }}
          />
        )}

        {/* Dark purple → black shading overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(18, 7, 40, 0.55) 0%, rgba(8, 3, 20, 0.72) 55%, rgba(3, 1, 8, 0.88) 100%)",
          }}
        />
      </div>

      {/* ===== Sticky Glass Panel + Existing Content ===== */}
      <div className="sticky top-0 -mt-[100svh] flex h-svh items-center justify-center px-4 py-12 sm:px-6">
        <div
          className="relative mx-auto grid w-full max-w-[1400px] items-center gap-6 overflow-hidden rounded-[26px] px-6 py-7 sm:rounded-[32px] sm:px-10 sm:py-8 md:grid-cols-[1.15fr_1fr] md:items-center md:gap-8 md:px-12 md:py-9"
          style={{
            background:
              "linear-gradient(145deg, rgba(26, 12, 52, 0.42) 0%, rgba(10, 4, 22, 0.5) 55%, rgba(14, 7, 30, 0.46) 100%)",
            backdropFilter: "blur(24px) saturate(130%)",
            WebkitBackdropFilter: "blur(24px) saturate(130%)",
            border: "1px solid rgba(196, 181, 253, 0.28)",
            boxShadow:
              "inset 0 1px 0 rgba(255, 255, 255, 0.22), inset 0 -1px 0 rgba(0, 0, 0, 0.45), 0 24px 60px -22px rgba(0, 0, 0, 0.75)",
          }}
        >
          {/* Crisp inner glass rim */}
          <div className="pointer-events-none absolute inset-[1px] rounded-[25px] sm:rounded-[31px] border border-white/[0.06]" />
          {/* Top specular highlight */}
          <div className="pointer-events-none absolute inset-x-8 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/40 to-transparent" />

          {/* LEFT: heading, expanded text, step pills */}
          <div className="relative z-10">
            <div className="flex items-center gap-3">
              <span className="h-[1.5px] w-8 bg-[#8b5cf6]" />
              <p className="mono !text-[#c4b5fd]">How I think · 2025</p>
            </div>

            <div className="relative mt-2">
              <motion.h2
                key={step}
                initial={{ clipPath: "inset(0 100% 0 0)" }}
                animate={{ clipPath: "inset(0 0% 0 0)" }}
                transition={{ duration: 0.6 }}
                className="font-display text-[clamp(2.4rem,6.5vw,5.4rem)] font-extrabold leading-[0.96] tracking-[-.05em] text-transparent"
                style={{
                  backgroundImage:
                    "linear-gradient(180deg, #ffffff 0%, #e9d5ff 48%, #a855f7 100%)",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                }}
              >
                {current.name}
              </motion.h2>
            </div>

            {/* Main description */}
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#d8ccff]/90 sm:text-base">
              {current.text}
            </p>

            {/* Optional second paragraph */}
            {current.detail && (
              <p className="mt-2 max-w-lg text-[13px] leading-relaxed text-[#c4b5fd]/75 sm:text-sm">
                {current.detail}
              </p>
            )}

            {/* Optional tags row */}
            {current.tags && current.tags.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {current.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-md border border-[#c4b5fd]/20 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-[#e9d5ff]/80"
                  >
                    {t}
                  </span>
                ))}
              </div>
            )}

            {/* Step pills */}
            <div className="mt-5 flex flex-wrap gap-2">
              {process.map((s, k) => (
                <button
                  key={s.name}
                  onClick={() => jump(k)}
                  aria-current={k === step}
                  className={`rounded-full border px-3 py-1 font-mono text-[11px] font-medium transition-all duration-300 ${
                    k === step
                      ? "border-[#c4b5fd]/60 bg-gradient-to-r from-[#5b21b6] to-[#7c3aed] text-white"
                      : "border-[#c4b5fd]/20 bg-white/[0.04] text-[#c4b5fd]/75 hover:border-[#c4b5fd]/45 hover:bg-[#7c3aed]/20 hover:text-white"
                  }`}
                >
                  {s.name}
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT: 36-point light animation — no glow filter */}
          <div className="relative mx-auto flex aspect-square w-full max-w-[min(22rem,38svh)] items-center justify-center md:max-w-[min(26rem,42svh)]">
            <svg
              viewBox="0 0 400 400"
              className="relative z-10 h-full w-full"
              aria-hidden
            >
              <motion.path
                fill="none"
                stroke="#c4b5fd"
                strokeOpacity={0.55}
                strokeWidth={1.4}
                initial={false}
                animate={{ d: pathD }}
                transition={{ type: "spring", stiffness: 50, damping: 14 }}
              />

              {pts.map(([x, y], i) => (
                <motion.circle
                  key={i}
                  r={i % 6 === 0 ? 5.5 : 3.2}
                  fill={i % 6 === 0 ? "#f3e8ff" : "#c084fc"}
                  initial={false}
                  animate={{ cx: x, cy: y }}
                  transition={{
                    type: "spring",
                    stiffness: 60,
                    damping: 13,
                    delay: i * 0.006,
                  }}
                />
              ))}
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}