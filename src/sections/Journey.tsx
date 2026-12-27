import { useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { journey, principles } from "../data/journey";
import { IS_SAMPLE } from "../data/profile";
import { blip } from "../hooks";

/* Turn string or array into bullet strings */
function toBullets(detail: string | string[]): string[] {
  if (Array.isArray(detail)) return detail;
  return detail
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

/* ============================================================
   HANGING CARD
   - Clips onto the sagging wire
   - Flips on hover + pins on click
   - Mirror shine sweep on hover
   - Layered double border + 3D depth shadows
   ============================================================ */
function Hanging({
  i,
  front,
  back,
  label,
}: {
  i: number;
  front: ReactNode;
  back: ReactNode;
  label: string;
}) {
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);

  const isFlipped = hovered !== pinned;
  const restingRotate = i % 2 ? 1.6 : -1.6;

  return (
    <motion.li
      className="relative origin-top pt-10"
      initial={{ rotate: i % 2 ? 10 : -10, y: -36, opacity: 0 }}
      whileInView={{ rotate: restingRotate, y: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{
        type: "spring",
        stiffness: 65,
        damping: 11,
        delay: i * 0.09,
      }}
      whileHover={{ rotate: i % 2 ? -2.5 : 2.5, y: 5 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
    >
      {/* Wire clip */}
      <div className="pointer-events-none absolute left-1/2 top-0 z-30 flex -translate-x-1/2 flex-col items-center">
        <span className="h-3.5 w-3.5 rounded-full border-2 border-[#c4b5fd]/90 bg-[#0b0420]/90 shadow-[0_0_12px_rgba(168,85,247,0.55)]" />
        <span className="h-5 w-[2px] bg-gradient-to-b from-[#f3e8ff] via-[#c4b5fd] to-[#7c3aed]/60" />
        <span className="h-2.5 w-4 rounded-t-sm rounded-b-md border border-[#c4b5fd]/80 bg-gradient-to-b from-[#2a1559] to-[#12082a] shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_2px_6px_rgba(0,0,0,0.5)]" />
      </div>

      <button
        onClick={() => {
          setPinned((p) => !p);
          blip(600);
        }}
        aria-pressed={pinned}
        aria-label={`Flip card: ${label}`}
        className="group block h-[380px] w-full text-left [perspective:1200px] focus:outline-none"
      >
        <motion.div
          className="relative h-full w-full [transform-style:preserve-3d]"
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ type: "spring", stiffness: 85, damping: 14 }}
        >
          {/* ================= FRONT ================= */}
          <div
            className="absolute inset-0 flex flex-col overflow-hidden rounded-[24px] p-[1px] [backface-visibility:hidden] transition-shadow duration-300 group-hover:shadow-[0_32px_70px_-20px_rgba(0,0,0,0.95),0_0_50px_-14px_rgba(168,85,247,0.6)]"
            style={{
              background:
                "linear-gradient(145deg, rgba(196,181,253,0.65) 0%, rgba(124,58,237,0.35) 35%, rgba(20,9,48,0.6) 100%)",
              boxShadow:
                "0 24px 55px -22px rgba(0,0,0,0.9), 0 0 40px -18px rgba(124,58,237,0.45), inset 0 1px 0 rgba(255,255,255,0.25)",
            }}
            aria-hidden={isFlipped}
          >
            <div
              className="relative flex h-full w-full flex-col overflow-hidden rounded-[23px] p-4"
              style={{
                background:
                  "linear-gradient(160deg, rgba(38, 20, 82, 0.86) 0%, rgba(17, 8, 38, 0.9) 56%, rgba(8, 3, 20, 0.95) 100%)",
                backdropFilter: "blur(18px) saturate(140%)",
                WebkitBackdropFilter: "blur(18px) saturate(140%)",
                boxShadow:
                  "inset 0 1px 0 rgba(255,255,255,0.22), inset 0 -2px 0 rgba(0,0,0,0.55), inset 0 0 0 1px rgba(255,255,255,0.06)",
              }}
            >
              {/* Subtle inner texture */}
              <span
                className="pointer-events-none absolute inset-0 opacity-[0.06]"
                style={{
                  backgroundImage:
                    "radial-gradient(rgba(255,255,255,0.7) 1px, transparent 1px)",
                  backgroundSize: "14px 14px",
                }}
              />

              {/* Mirror shine sweep */}
              <span
                className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  background:
                    "linear-gradient(115deg, transparent 30%, rgba(233,213,255,0.35) 48%, rgba(255,255,255,0.55) 50%, rgba(196,181,253,0.3) 52%, transparent 70%)",
                  transform: "translateX(-100%)",
                  animation: "journey-shine 1.1s ease-out forwards",
                  animationPlayState: "paused",
                }}
              />
              <style>{`
                .group:hover > div > span[style*="journey-shine"] {
                  animation-play-state: running !important;
                }
                @keyframes journey-shine {
                  0% { transform: translateX(-100%); }
                  100% { transform: translateX(120%); }
                }
              `}</style>

              <div className="relative z-20 flex h-full flex-col">{front}</div>
            </div>
          </div>

          {/* ================= BACK ================= */}
          <div
            className="absolute inset-0 flex flex-col overflow-hidden rounded-[24px] p-[1px] [backface-visibility:hidden] [transform:rotateY(180deg)] transition-shadow duration-300 group-hover:shadow-[0_32px_70px_-20px_rgba(0,0,0,0.95),0_0_55px_-12px_rgba(216,180,254,0.7)]"
            style={{
              background:
                "linear-gradient(145deg, rgba(255,255,255,0.9) 0%, rgba(196,181,253,0.8) 40%, rgba(168,85,247,0.75) 100%)",
              boxShadow:
                "0 24px 55px -22px rgba(0,0,0,0.9), inset 0 1px 0 rgba(255,255,255,0.7)",
            }}
            aria-hidden={!isFlipped}
          >
            <div
              className="relative flex h-full w-full flex-col overflow-hidden rounded-[23px] p-4"
              style={{
                background:
                  "linear-gradient(145deg, #f3e8ff 0%, #d8b4fe 32%, #a855f7 68%, #e9d5ff 100%)",
                boxShadow:
                  "inset 0 1px 0 rgba(255,255,255,0.75), inset 0 -2px 0 rgba(76,29,149,0.25)",
                color: "#14072e",
              }}
            >
              {/* Holo diagonal sheen */}
              <span
                className="pointer-events-none absolute inset-0 opacity-45"
                style={{
                  background:
                    "linear-gradient(125deg, rgba(255,255,255,0.55) 0%, transparent 35%, rgba(255,255,255,0.35) 65%, transparent 100%)",
                }}
              />
              {/* Noise texture */}
              <span
                className="pointer-events-none absolute inset-0 opacity-[0.08] mix-blend-overlay"
                style={{
                  backgroundImage:
                    "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 160 160' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
                }}
              />
              {/* Mirror shine sweep on back */}
              <span
                className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  background:
                    "linear-gradient(115deg, transparent 30%, rgba(255,255,255,0.55) 48%, rgba(255,255,255,0.85) 50%, rgba(233,213,255,0.45) 52%, transparent 70%)",
                  animation: "journey-shine 1.1s ease-out forwards",
                  animationPlayState: "paused",
                }}
              />

              <div className="relative z-20 flex h-full flex-col">{back}</div>
            </div>
          </div>
        </motion.div>
      </button>
    </motion.li>
  );
}

/* ============================================================
   SAGGING WIRE ROW
   ============================================================ */
const Wire = ({ children }: { children: ReactNode }) => (
  <div className="relative mt-10">
    <svg
      className="pointer-events-none absolute inset-x-0 -top-1 hidden h-12 w-full lg:block"
      preserveAspectRatio="none"
      viewBox="0 0 100 12"
      aria-hidden
    >
      <path
        d="M0 2 Q 50 11 100 2"
        fill="none"
        stroke="#e9d5ff"
        strokeOpacity="0.7"
        strokeWidth="1.4"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d="M0 2.8 Q 50 11.8 100 2.8"
        fill="none"
        stroke="#7c3aed"
        strokeOpacity="0.45"
        strokeWidth="2.5"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d="M0 2 Q 50 11 100 2"
        fill="none"
        stroke="#000"
        strokeOpacity="0.5"
        strokeWidth="3.5"
        vectorEffect="non-scaling-stroke"
        transform="translate(0, 1.5)"
      />
    </svg>

    <span className="pointer-events-none absolute left-0 top-0 hidden h-2.5 w-2.5 -translate-y-1/2 rounded-full border border-[#e9d5ff]/70 bg-[#2a1559] shadow-[0_0_10px_rgba(196,181,253,0.9)] lg:block" />
    <span className="pointer-events-none absolute right-0 top-0 hidden h-2.5 w-2.5 -translate-y-1/2 rounded-full border border-[#e9d5ff]/70 bg-[#2a1559] shadow-[0_0_10px_rgba(196,181,253,0.9)] lg:block" />

    <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
      {children}
    </ul>
  </div>
);

/* Mini QR */
function MiniQr({ seed }: { seed: number }) {
  const cells = Array.from(
    { length: 25 },
    (_, i) => (i * 7 + seed * 13) % 5 < 2,
  );
  return (
    <div className="grid h-12 w-12 grid-cols-5 gap-[2px] rounded-md border border-[#4c1d95]/25 bg-[#14072e] p-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]">
      {cells.map((on, idx) => (
        <span
          key={idx}
          className={`rounded-[1px] ${on ? "bg-[#e9d5ff]" : "bg-transparent"}`}
        />
      ))}
    </div>
  );
}

/* Bullet list component for details */
function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((line, idx) => (
        <li
          key={idx}
          className="flex items-start gap-2 text-sm leading-relaxed text-[#1f0d4a]/90"
        >
          <span className="mt-[7px] inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[#4c1d95] shadow-[0_0_6px_rgba(76,29,149,0.6)]" />
          <span>{line}</span>
        </li>
      ))}
    </ul>
  );
}

/* ============================================================
   JOURNEY + PRINCIPLES SECTIONS
   ============================================================ */
export function Journey() {
  return (
    <div className="relative bg-[#070313]">
      {/* ===== Rich dark purple gradient background ===== */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse at 50% 6%, rgba(139, 92, 246, 0.30), transparent 52%), radial-gradient(ellipse at 15% 42%, rgba(91, 33, 182, 0.28), transparent 48%), radial-gradient(ellipse at 85% 65%, rgba(124, 58, 237, 0.22), transparent 50%), linear-gradient(180deg, #080315 0%, #0b0520 50%, #05020e 100%)",
        }}
      />

      {/* ===== Background texture layers ===== */}
      {/* Fine grid */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.10]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(196,181,253,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(196,181,253,0.35) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage:
            "radial-gradient(ellipse at 50% 35%, black 20%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at 50% 35%, black 20%, transparent 80%)",
        }}
      />
      {/* Dotted grain */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.18]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(233,213,255,0.5) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
          maskImage:
            "linear-gradient(180deg, transparent 0%, black 30%, black 70%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(180deg, transparent 0%, black 30%, black 70%, transparent 100%)",
        }}
      />
      {/* Film noise */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.06] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 220 220' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />
      {/* Diagonal accent lines */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.05]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(135deg, rgba(196,181,253,0.5) 0px, rgba(196,181,253,0.5) 1px, transparent 1px, transparent 96px)",
        }}
      />

      {/* ===== JOURNEY ===== */}
      <section id="journey" className="wrap relative isolate">
        {/* Dark black-purple background with corner radial lighting */}
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          {/* Base dark background */}
          <div className="absolute inset-0 bg-[#08050e]" />

          {/* Top-left radial purple glow */}
          <div
            className="
    absolute -left-32 -top-32
    h-[420px] w-[420px]
    rounded-full
    bg-[radial-gradient(circle,rgba(109,40,217,0.20)_0%,rgba(76,29,149,0.08)_40%,transparent_72%)]
    blur-[65px]
  "
          />

          {/* Top-right radial glow */}
          <div
            className="
    absolute -right-32 -top-24
    h-[400px] w-[400px]
    rounded-full
    bg-[radial-gradient(circle,rgba(139,92,246,0.16)_0%,rgba(76,29,149,0.06)_45%,transparent_72%)]
    blur-[70px]
  "
          />

          {/* Bottom-left radial glow */}
          <div
            className="
    absolute -bottom-40 -left-24
    h-[420px] w-[420px]
    rounded-full
    bg-[radial-gradient(circle,rgba(91,33,182,0.16)_0%,rgba(76,29,149,0.05)_45%,transparent_72%)]
    blur-[75px]
  "
          />

          {/* Bottom-right radial glow */}
          <div
            className="
    absolute -bottom-40 -right-24
    h-[420px] w-[420px]
    rounded-full
    bg-[radial-gradient(circle,rgba(124,58,237,0.17)_0%,rgba(76,29,149,0.05)_45%,transparent_72%)]
    blur-[75px]
  "
          />

          {/* Subtle diagonal purple light */}
          <div
            className="
    absolute -inset-[35%]
    rotate-[-12deg]
    bg-[linear-gradient(115deg,transparent_20%,rgba(109,40,217,0.06)_45%,rgba(139,92,246,0.09)_55%,transparent_78%)]
    blur-[65px]
  "
          />

          {/* Dark vignette for depth */}
          <div
            className="
    absolute inset-0
    bg-[linear-gradient(135deg,rgba(0,0,0,0.30)_0%,transparent_40%,rgba(0,0,0,0.38)_100%)]
  "
          />
        </div>

        {/* Content shifted upwards without moving the section */}
        <div className="-translate-y-8 md:-translate-y-12">
          {/* Heading and description */}
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h2 className="font-display text-[clamp(2.4rem,5.5vw,4.4rem)] font-extrabold leading-[1.02] tracking-[-0.045em] text-white">
                Meet the milestones
                <span className="block bg-gradient-to-r from-[#e9d5ff] via-[#c4b5fd] to-[#a855f7] bg-clip-text text-transparent">
                  along the way.
                </span>
              </h2>
            </div>

            <p className="max-w-xs text-sm leading-relaxed text-[#c4b5fd]/55">
              Different chapters, shared curiosity. A snapshot of the steps that
              shaped how I design.
            </p>
          </div>

          {/* Hanging milestone cards */}
          <Wire>
            {journey.map((j, i) => (
              <Hanging
                key={j.title}
                i={i}
                label={j.title}
                front={
                  <>
                    <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.16em] text-[#c4b5fd]/70">
                      <span>Journey · Chapter 0{i + 1}</span>
                      <span>#{String(i + 1).padStart(3, "0")}</span>
                    </div>

                    {/* Image block */}
                    <div className="group relative mt-3 flex-1 overflow-hidden rounded-[16px] border border-[#c4b5fd]/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.25),inset_0_-2px_6px_rgba(0,0,0,0.5),0_10px_24px_-12px_rgba(0,0,0,0.7)]">
                      {j.image ? (
                        <img
                          src={j.image}
                          alt={j.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div
                          className="flex h-full w-full items-center justify-center font-display text-5xl font-extrabold text-white"
                          style={{ background: j.color }}
                        >
                          {j.when.slice(0, 4)}
                        </div>
                      )}

                      <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0418]/70 via-transparent to-transparent" />

                      {/* Year badge */}
                      <span className="absolute left-3 top-3 rounded-full border border-[#e9d5ff]/30 bg-black/55 px-2.5 py-1 font-mono text-[10px] font-semibold text-[#e9d5ff] backdrop-blur-md">
                        {j.when.slice(0, 4)}
                      </span>
                    </div>

                    {/* Card details */}
                    <div className="mt-4">
                      <p className="font-display text-lg font-extrabold leading-tight text-white">
                        {j.title}
                      </p>

                      <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-[#c4b5fd]/70">
                        {j.place}
                      </p>
                    </div>

                    {/* Card footer */}
                    <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3">
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#e9d5ff]/80">
                        {j.when}
                      </span>

                      <span className="grid h-7 w-7 place-items-center rounded-full border border-[#c4b5fd]/40 bg-gradient-to-br from-[#7c3aed] to-[#5b21b6] text-white shadow-[0_4px_14px_-4px_rgba(168,85,247,0.85),inset_0_1px_0_rgba(255,255,255,0.3)]">
                        <ArrowUpRight size={13} />
                      </span>
                    </div>
                  </>
                }
                back={
                  <>
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[#2e1065]/75">
                      <span>Detail · 0{i + 1}</span>
                      <span>{j.when}</span>
                    </div>

                    <p className="mt-3 font-display text-xl font-extrabold leading-tight text-[#14072e]">
                      {j.title}
                    </p>

                    <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-[#4c1d95]/75">
                      {j.place}
                    </p>

                    <div className="mt-3 flex-1 overflow-hidden">
                      <Bullets items={toBullets(j.detail)} />
                    </div>

                    <div className="mt-auto flex items-end justify-between border-t border-[#4c1d95]/20 pt-3">
                      <span className="font-mono text-[9px] uppercase tracking-wider text-[#4c1d95]/70">
                        Tap to flip back
                      </span>

                      <MiniQr seed={i + 1} />
                    </div>
                  </>
                }
              />
            ))}
          </Wire>
        </div>
      </section>

    </div>
  );
}
