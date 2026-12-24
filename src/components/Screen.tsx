import type { Project } from "../data/projects";

/** Project preview: your image if set, otherwise a drawn mock-up. */
export function Screen({ project: p }: { project: Project }) {
  if (p.image) return <img src={p.image} alt={`${p.title} interface`} loading="lazy" className="aspect-[16/10] w-full object-cover" />;
  const a = p.accent;
  const box = (x: number, y: number, w: number, h: number, fill = "#11243D", r = 8) =>
    <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} rx={r} fill={fill} />;
  const label = (x: number, y: number, t: string, s = 14, fill = "#F1F5FC") =>
    <text x={x} y={y} fontSize={s} fill={fill} fontFamily="Manrope, sans-serif" fontWeight={700}>{t}</text>;
  return (
    <svg viewBox="0 0 640 400" role="img" aria-label={`${p.title} sample mock-up`} className="block w-full">
      {box(0, 0, 640, 400, "#08111f", 0)}
      {p.layout === "dashboard" && <>
        {box(0, 0, 130, 400, "#0A1424", 0)}{label(20, 36, "Northstar", 16)}
        {[0, 1, 2, 3, 4].map(i => box(20, 66 + i * 30, 90 - i * 7, 8, i ? "#1c3354" : a, 4))}
        {[0, 1, 2].map(i => <g key={i}>{box(150 + i * 160, 24, 148, 80)}{label(166 + i * 160, 72, ["8,204", "41%", "3.2m"][i], 24)}{box(166 + i * 160, 86, 60, 5, a, 2)}</g>)}
        {box(150, 118, 468, 258)}
        <path d="M170 330 C230 300 260 340 320 270 S420 250 470 215 S560 200 598 150 L598 356 L170 356Z" fill={a} opacity=".16" />
        <path d="M170 330 C230 300 260 340 320 270 S420 250 470 215 S560 200 598 150" fill="none" stroke={a} strokeWidth="3" />
      </>}
      {p.layout === "mobile" && [0, 1, 2].map(i => (
        <g key={i} transform={`translate(${90 + i * 165} ${i === 1 ? 24 : 54})`}>
          <rect width="140" height="310" rx="26" fill="#0A1424" stroke="#2b4a73" strokeWidth="3" />
          {box(46, 10, 48, 10, "#000", 5)}{label(16, 50, ["Today", "Balance", "Goals"][i], 15)}
          {box(12, 66, 116, 80, i === 1 ? a : "#11243D", 14)}{label(22, 114, ["₹1,240", "₹48,900", "62%"][i], 20, i === 1 ? "#050A12" : "#F1F5FC")}
          {[0, 1, 2, 3].map(j => <g key={j}><circle cx="26" cy={172 + j * 32} r="10" fill={j ? "#1c3354" : a} />{box(44, 166 + j * 32, 76 - j * 8, 6, "#35557f", 3)}{box(44, 177 + j * 32, 40, 4, "#1c3354", 2)}</g>)}
        </g>))}
      {p.layout === "shop" && <>
        {label(28, 38, "ATELIER", 18)}{[0, 1, 2].map(i => box(440 + i * 60, 28, 40, 7, "#35557f", 3))}
        {box(24, 62, 300, 314, "#1a3050", 14)}
        <path d="M130 130 L175 110 L220 130 L250 190 L222 200 L215 180 L225 340 L125 340 L135 180 L128 200 L100 190Z" fill={a} opacity=".85" />
        {label(348, 100, "The Long Coat", 26)}{label(348, 130, "₹6,400", 18, a)}
        {[0, 1, 2].map(i => box(348, 160 + i * 16, 260 - i * 40, 6, "#1c3354", 3))}
        {["S", "M", "L", "XL"].map((s, i) => <g key={s}>{box(348 + i * 50, 224, 40, 40, i === 1 ? a : "#11243D", 20)}{label(362 + i * 50, 249, s, 13, i === 1 ? "#050A12" : "#F1F5FC")}</g>)}
        {box(348, 300, 264, 46, "#2864D9", 23)}{label(442, 329, "Add to bag", 15)}
      </>}
      {p.layout === "saas" && <>
        {box(0, 0, 180, 400, "#0A1424", 0)}{label(20, 36, "Relay", 18)}
        {[0, 1, 2, 3, 4, 5].map(i => <g key={i}>{box(12, 60 + i * 52, 156, 44, i === 1 ? "#17325a" : "#0d1a2e")}<circle cx="34" cy={82 + i * 52} r="10" fill={i % 2 ? a : "#35557f"} />{box(52, 73 + i * 52, 90, 6, "#4a6c99", 3)}{box(52, 86 + i * 52, 60, 5, "#1c3354", 2)}</g>)}
        {label(204, 40, "Launch checklist", 18)}
        {[0, 1, 2].map(i => <g key={i}>{box(204 + (i % 2) * 90, 70 + i * 72, 300, 54, i % 2 ? "#2864D9" : "#11243D", 16)}{box(222 + (i % 2) * 90, 88 + i * 72, 210, 6, "#B5C9FF", 3)}{box(222 + (i % 2) * 90, 104 + i * 72, 140, 5, "#7c9bc9", 2)}</g>)}
        {box(204, 340, 412, 40, "#11243D", 20)}{label(224, 365, "Turn into next step…", 13, "#9AAAC0")}
      </>}
    </svg>
  );
}
