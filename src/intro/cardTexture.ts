import * as THREE from "three";
import type { Preview } from "../data/intro";

const W = 768;
const H = 480;

/* Convert any leftover blue accents to purple palette */
const PURPLE_ACCENTS = ["#a855f7", "#c084fc", "#8b5cf6", "#d946ef"];
function purpleAccent(accent?: string, idx = 0) {
  if (!accent) return PURPLE_ACCENTS[idx % PURPLE_ACCENTS.length];
  const lower = accent.toLowerCase();
  if (
    lower.includes("65a5ff") ||
    lower.includes("8fd3ff") ||
    lower.includes("b5c9ff") ||
    lower.includes("7c9df5") ||
    lower.includes("60a5fa") ||
    lower.includes("3b82f6") ||
    lower.includes("2864d9")
  ) {
    return PURPLE_ACCENTS[idx % PURPLE_ACCENTS.length];
  }
  return accent;
}

/** Paints one miniature website onto a canvas and returns it as a texture. */
export function cardTexture(p: Preview, idx = 0) {
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const g = c.getContext("2d")!;
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;

  const accent = purpleAccent(p.accent, idx);
  const ink = p.ink || "#f3e8ff";
  const bg = p.bg || "#0b0419";

  const box = (
    x: number,
    y: number,
    w: number,
    h: number,
    fill: string | CanvasGradient,
    r = 12,
  ) => {
    g.fillStyle = fill;
    g.beginPath();
    g.roundRect(x, y, w, h, r);
    g.fill();
  };

  const text = (
    t: string,
    x: number,
    y: number,
    size: number,
    fill = ink,
    weight = 800,
  ) => {
    g.fillStyle = fill;
    g.font = `${weight} ${size}px Manrope, sans-serif`;
    g.fillText(t, x, y);
  };

  /* ===== Draw base scene (purple themed) ===== */
  const drawBase = () => {
    g.clearRect(0, 0, W, H);

    /* page bg */
    box(0, 0, W, H, bg, 0);

    /* header text + nav */
    text(p.title, 40, 96, 28, ink);
    [0, 1, 2].forEach((i) => box(480 + i * 70, 82, 46, 8, ink + "66", 4));
    box(690, 70, 46, 30, accent, 15);

    /* layout-specific content */
    if (p.layout === 0) {
      /* hero + phone */
      text(p.title, 40, 210, 84, ink);
      text(p.tag, 44, 252, 28, ink, 500);
      box(40, 290, 170, 52, accent, 26);
      box(226, 290, 130, 52, ink + "22", 26);
      box(500, 140, 200, 390, accent, 40);
      box(516, 170, 168, 110, bg);
      [0, 1, 2, 3].forEach((i) => box(516, 296 + i * 38, 168, 28, bg + "cc", 8));
    } else if (p.layout === 1) {
      /* editorial with big image */
      const gr = g.createLinearGradient(300, 130, W, H);
      gr.addColorStop(0, accent);
      gr.addColorStop(1, bg);
      box(330, 130, 398, 310, gr);
      g.fillStyle = ink + "cc";
      g.beginPath();
      g.arc(530, 250, 58, 0, 7);
      g.fill();
      box(440, 318, 180, 122, ink + "cc", 80);
      p.tag.split(" ").forEach((w, i) => text(w.toUpperCase(), 40, 200 + i * 52, 46, ink));
      box(40, 330, 230, 9, ink + "55", 4);
      box(40, 352, 190, 9, ink + "55", 4);
      box(40, 390, 140, 46, accent, 23);
    } else if (p.layout === 2) {
      /* dashboard */
      ["8,204", "41%", "3.2m"].forEach((v, i) => {
        box(40 + i * 232, 126, 216, 90, ink + "14");
        text(v, 60 + i * 232, 186, 40, ink);
      });
      box(40, 232, 448, 216, ink + "10");
      box(504, 232, 224, 216, accent);
      [70, 120, 95, 150, 110, 172, 138].forEach((h, i) =>
        box(62 + i * 60, 432 - h, 34, h, accent, 8),
      );
      text(p.tag, 526, 280, 22, bg);
    } else {
      /* card grid */
      text(p.tag, 40, 170, 50, ink);
      [0, 1, 2].forEach((i) => {
        box(40 + i * 232, 200, 216, 150, i === 1 ? accent : ink + "1c");
        box(40 + i * 232, 368, 170, 12, ink + "99", 6);
        box(40 + i * 232, 394, 120, 9, ink + "55", 4);
      });
    }

    /* window chrome — purple dark */
    box(0, 0, W, 44, "#140829", 0);
    ["#f472b6", "#c4b5fd", "#a855f7"].forEach((f, i) => box(18 + i * 26, 15, 14, 14, f, 7));
    box(220, 10, 330, 24, "#2b145c");
  };

  drawBase();

  /* ===== Overlay real image if provided ===== */
  if (p.image) {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      drawBase();
      const s = Math.max(W / img.width, (H - 44) / img.height);
      g.save();
      g.beginPath();
      g.rect(0, 44, W, H - 44);
      g.clip();
      g.drawImage(
        img,
        (W - img.width * s) / 2,
        44 + (H - 44 - img.height * s) / 2,
        img.width * s,
        img.height * s,
      );
      g.restore();
      tex.needsUpdate = true;
    };
    img.onerror = () => {
      /* keep generated fallback */
    };
    img.src = p.image;
  }

  return tex;
}