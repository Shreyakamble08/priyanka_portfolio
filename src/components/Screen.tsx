import type { Project } from "../data/projects";

/* Helper: if an old blue accent is still in projects.ts, fall back to purple */
const PURPLE_FALLBACKS = ["#a855f7", "#c084fc", "#8b5cf6", "#d946ef"];
function purpleAccent(accent?: string, idx = 0) {
  if (!accent) return PURPLE_FALLBACKS[idx % PURPLE_FALLBACKS.length];
  // if it looks blue/cyan, swap to purple
  const lower = accent.toLowerCase();
  if (
    lower.includes("65a5ff") ||
    lower.includes("8fd3ff") ||
    lower.includes("b5c9ff") ||
    lower.includes("7c9df5") ||
    lower.includes("60a5fa") ||
    lower.includes("3b82f6")
  ) {
    return PURPLE_FALLBACKS[idx % PURPLE_FALLBACKS.length];
  }
  return accent;
}

/** Project preview: your real image if set, otherwise a dark-purple drawn mock-up. */
export function Screen({ project: p }: { project: Project }) {
  /* ===== 1. Real image support ===== */
  const imgSrc =
    p.image ||
    (Array.isArray(p.images) ? p.images.find(Boolean) : "") ||
    "";

  if (imgSrc) {
    return (
      <div className="relative h-full w-full overflow-hidden">
        <img
          src={imgSrc}
          alt={`${p.title} interface`}
          loading="lazy"
          className="aspect-[16/10] h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {/* Subtle purple vignette so text overlays stay readable */}
        <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0418]/60 via-transparent to-transparent" />
      </div>
    );
  }

  /* ===== 2. Generated dark-purple mock-ups ===== */
  const a = purpleAccent(p.accent);

  const palette = {
    bg: "#0b0419",
    surface: "#150a30",
    surfaceHi: "#1e0f42",
    surfaceHi2: "#27145a",
    line: "#3b2470",
    text: "#f3e8ff",
    textMuted: "#b9a8e0",
    textDim: "#7e6fb0",
    accent: a,
    accentSoft: "#c4b5fd",
    accentGlow: "#8b5cf6",
  };

  const box = (
    x: number,
    y: number,
    w: number,
    h: number,
    fill = palette.surface,
    r = 8,
  ) => (
    <rect
      key={`${x}-${y}-${w}-${h}`}
      x={x}
      y={y}
      width={w}
      height={h}
      rx={r}
      fill={fill}
    />
  );

  const label = (
    x: number,
    y: number,
    t: string,
    s = 14,
    fill = palette.text,
  ) => (
    <text
      x={x}
      y={y}
      fontSize={s}
      fill={fill}
      fontFamily="Manrope, sans-serif"
      fontWeight={700}
    >
      {t}
    </text>
  );

  return (
    <svg
      viewBox="0 0 640 400"
      role="img"
      aria-label={`${p.title} sample mock-up`}
      className="block w-full"
    >
      {/* ===== Base canvas ===== */}
      {box(0, 0, 640, 400, palette.bg, 0)}

      {/* ===== DASHBOARD ===== */}
      {p.layout === "dashboard" && (
        <>
          {box(0, 0, 130, 400, "#100628", 0)}
          {label(20, 36, "Northstar", 16)}
          {[0, 1, 2, 3, 4].map((i) =>
            box(20, 66 + i * 30, 90 - i * 7, 8, i ? palette.line : a, 4),
          )}
          {[0, 1, 2].map((i) => (
            <g key={i}>
              {box(150 + i * 160, 24, 148, 80, palette.surface)}
              {label(
                166 + i * 160,
                72,
                ["8,204", "41%", "3.2m"][i],
                24,
              )}
              {box(166 + i * 160, 86, 60, 5, a, 2)}
            </g>
          ))}
          {box(150, 118, 468, 258, palette.surface)}
          <path
            d="M170 330 C230 300 260 340 320 270 S420 250 470 215 S560 200 598 150 L598 356 L170 356Z"
            fill={a}
            opacity=".22"
          />
          <path
            d="M170 330 C230 300 260 340 320 270 S420 250 470 215 S560 200 598 150"
            fill="none"
            stroke={a}
            strokeWidth="3"
          />
          {/* subtle purple grid lines */}
          {[0, 1, 2, 3, 4].map((i) => (
            <line
              key={i}
              x1="150"
              x2="618"
              y1={150 + i * 42}
              y2={150 + i * 42}
              stroke="#3b2470"
              strokeOpacity="0.35"
              strokeWidth="1"
            />
          ))}
        </>
      )}

      {/* ===== MOBILE ===== */}
      {p.layout === "mobile" &&
        [0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${90 + i * 165} ${i === 1 ? 24 : 54})`}>
            <rect
              width="140"
              height="310"
              rx="26"
              fill={palette.surface}
              stroke={palette.line}
              strokeWidth="3"
            />
            {box(46, 10, 48, 10, "#000", 5)}
            {label(16, 50, ["Today", "Balance", "Goals"][i], 15)}
            {box(12, 66, 116, 80, i === 1 ? a : palette.surfaceHi, 14)}
            {label(
              22,
              114,
              ["₹1,240", "₹48,900", "62%"][i],
              20,
              i === 1 ? "#0a0418" : palette.text,
            )}
            {[0, 1, 2, 3].map((j) => (
              <g key={j}>
                <circle
                  cx="26"
                  cy={172 + j * 32}
                  r="10"
                  fill={j ? palette.line : a}
                />
                {box(44, 166 + j * 32, 76 - j * 8, 6, palette.accentSoft, 3)}
                {box(44, 177 + j * 32, 40, 4, palette.surfaceHi2, 2)}
              </g>
            ))}
          </g>
        ))}

      {/* ===== SHOP ===== */}
      {p.layout === "shop" && (
        <>
          {label(28, 38, "ATELIER", 18)}
          {[0, 1, 2].map((i) =>
            box(440 + i * 60, 28, 40, 7, palette.line, 3),
          )}
          {box(24, 62, 300, 314, palette.surfaceHi, 14)}
          <path
            d="M130 130 L175 110 L220 130 L250 190 L222 200 L215 180 L225 340 L125 340 L135 180 L128 200 L100 190Z"
            fill={a}
            opacity=".9"
          />
          {label(348, 100, "The Long Coat", 26)}
          {label(348, 130, "₹6,400", 18, a)}
          {[0, 1, 2].map((i) =>
            box(348, 160 + i * 16, 260 - i * 40, 6, palette.line, 3),
          )}
          {["S", "M", "L", "XL"].map((s, i) => (
            <g key={s}>
              {box(348 + i * 50, 224, 40, 40, i === 1 ? a : palette.surfaceHi, 20)}
              {label(
                362 + i * 50,
                249,
                s,
                13,
                i === 1 ? "#0a0418" : palette.text,
              )}
            </g>
          ))}
          {box(348, 300, 264, 46, a, 23)}
          {label(442, 329, "Add to bag", 15, "#0a0418")}
        </>
      )}

      {/* ===== SAAS ===== */}
      {p.layout === "saas" && (
        <>
          {box(0, 0, 180, 400, "#100628", 0)}
          {label(20, 36, "Relay", 18)}
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <g key={i}>
              {box(
                12,
                60 + i * 52,
                156,
                44,
                i === 1 ? palette.surfaceHi2 : palette.surface,
              )}
              <circle
                cx="34"
                cy={82 + i * 52}
                r="10"
                fill={i % 2 ? a : palette.line}
              />
              {box(52, 73 + i * 52, 90, 6, palette.accentSoft, 3)}
              {box(52, 86 + i * 52, 60, 5, palette.surfaceHi2, 2)}
            </g>
          ))}
          {label(204, 40, "Launch checklist", 18)}
          {[0, 1, 2].map((i) => (
            <g key={i}>
              {box(
                204 + (i % 2) * 90,
                70 + i * 72,
                300,
                54,
                i % 2 ? a : palette.surfaceHi,
                16,
              )}
              {box(
                222 + (i % 2) * 90,
                88 + i * 72,
                210,
                6,
                "#e9d5ff",
                3,
              )}
              {box(
                222 + (i % 2) * 90,
                104 + i * 72,
                140,
                5,
                palette.accentSoft,
                2,
              )}
            </g>
          ))}
          {box(204, 340, 412, 40, palette.surfaceHi, 20)}
          {label(224, 365, "Turn into next step…", 13, palette.textMuted)}
        </>
      )}
    </svg>
  );
}