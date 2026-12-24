import * as THREE from "three";
import type { Preview } from "../data/intro";

const W = 768, H = 480; // 16:10, like a browser window

/** Paints one miniature website onto a canvas and returns it as a texture. */
export function cardTexture(p: Preview) {
  const c = document.createElement("canvas");
  c.width = W; c.height = H;
  const g = c.getContext("2d")!;
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  const box = (x: number, y: number, w: number, h: number, fill: string | CanvasGradient, r = 12) => {
    g.fillStyle = fill; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill();
  };
  const text = (t: string, x: number, y: number, size: number, fill = p.ink, weight = 800) => {
    g.fillStyle = fill; g.font = `${weight} ${size}px Manrope, sans-serif`; g.fillText(t, x, y);
  };
  const chrome = () => {
    box(0, 0, W, 44, "#0b1220", 0);
    ["#ff5f57", "#febc2e", "#28c840"].forEach((f, i) => box(18 + i * 26, 15, 14, 14, f, 7));
    box(220, 10, 330, 24, "#1b2740");
  };

  box(0, 0, W, H, p.bg, 0);
  text(p.title, 40, 96, 28);
  [0, 1, 2].forEach(i => box(480 + i * 70, 82, 46, 8, p.ink + "66", 4));
  box(690, 70, 46, 30, p.accent, 15);

  if (p.layout === 0) {          // hero + phone
    text(p.title, 40, 210, 84); text(p.tag, 44, 252, 28, p.ink, 500);
    box(40, 290, 170, 52, p.accent, 26); box(226, 290, 130, 52, p.ink + "22", 26);
    box(500, 140, 200, 390, p.accent, 40); box(516, 170, 168, 110, p.bg);
    [0, 1, 2, 3].forEach(i => box(516, 296 + i * 38, 168, 28, p.bg + "cc", 8));
  } else if (p.layout === 1) {   // editorial with big image
    const gr = g.createLinearGradient(300, 130, W, H);
    gr.addColorStop(0, p.accent); gr.addColorStop(1, p.bg);
    box(330, 130, 398, 310, gr);
    g.fillStyle = p.ink + "cc"; g.beginPath(); g.arc(530, 250, 58, 0, 7); g.fill();
    box(440, 318, 180, 122, p.ink + "cc", 80);
    p.tag.split(" ").forEach((w, i) => text(w.toUpperCase(), 40, 200 + i * 52, 46));
    box(40, 330, 230, 9, p.ink + "55", 4); box(40, 352, 190, 9, p.ink + "55", 4); box(40, 390, 140, 46, p.accent, 23);
  } else if (p.layout === 2) {   // dashboard
    ["8,204", "41%", "3.2m"].forEach((v, i) => { box(40 + i * 232, 126, 216, 90, p.ink + "14"); text(v, 60 + i * 232, 186, 40); });
    box(40, 232, 448, 216, p.ink + "10"); box(504, 232, 224, 216, p.accent);
    [70, 120, 95, 150, 110, 172, 138].forEach((h, i) => box(62 + i * 60, 432 - h, 34, h, p.accent, 8));
    text(p.tag, 526, 280, 22, p.bg);
  } else {                       // card grid
    text(p.tag, 40, 170, 50);
    [0, 1, 2].forEach(i => {
      box(40 + i * 232, 200, 216, 150, i === 1 ? p.accent : p.ink + "1c");
      box(40 + i * 232, 368, 170, 12, p.ink + "99", 6); box(40 + i * 232, 394, 120, 9, p.ink + "55", 4);
    });
  }
  chrome();

  if (p.image) {                 // real screenshot replaces the drawing
    const img = new Image();
    img.onload = () => {
      const s = Math.max(W / img.width, (H - 44) / img.height);
      g.save(); g.beginPath(); g.rect(0, 44, W, H - 44); g.clip();
      g.drawImage(img, (W - img.width * s) / 2, 44, img.width * s, img.height * s);
      g.restore(); tex.needsUpdate = true;
    };
    img.src = p.image;
  }
  return tex;
}