/* INTRO SETTINGS: edit words, cards and final layout here.
   image: "" draws a placeholder. For a real screenshot put it in /public and write "./name.webp". */
export const introWords = ["DESIGN IN", "MOTION"];

export type Preview = { title: string; tag: string; bg: string; ink: string; accent: string; layout: 0 | 1 | 2 | 3; image: string };
const p = (title: string, tag: string, bg: string, ink: string, accent: string, layout: Preview["layout"], image = ""): Preview =>
  ({ title, tag, bg, ink, accent, layout, image });

export const previews: Preview[] = [
  p("Orbit", "Banking app", "#0d1c33", "#F1F5FC", "#65A5FF", 0),
  p("Northstar", "Analytics", "#eef3fb", "#0A1424", "#2864D9", 2),
  p("Atelier", "Fashion store", "#3b2a2a", "#f6ece6", "#e8a48c", 1),
  p("Relay", "Team inbox", "#2864D9", "#ffffff", "#B5C9FF", 3),
  p("Bloom", "Wellness app", "#e9d9e8", "#2a1630", "#c2538f", 1),
  p("Atlas", "Travel planner", "#0f3d3a", "#eafff8", "#4fd1b5", 0),
  p("Folio", "Design system", "#f4efe4", "#1b1b1b", "#e0592a", 3),
  p("Pulse", "Health dashboard", "#11243D", "#F1F5FC", "#B5C9FF", 2),
  p("Muse", "Music player", "#1a1030", "#f2ecff", "#8b6cff", 1),
  p("Kite", "Booking flow", "#dbe7ff", "#0A1424", "#11243D", 0),
];

/** Final composition. x, y: -1 to 1 from screen centre. w: share of screen width. z: depth. */
export type Slot = { x: number; y: number; w: number; z: number };
export const desktopSlots: Slot[] = [
  { x: -0.5, y: 0.38, w: 0.34, z: 0 }, { x: 0.08, y: 0.5, w: 0.2, z: -1 }, { x: 0.57, y: 0.28, w: 0.28, z: 0.3 },
  { x: -0.57, y: -0.46, w: 0.24, z: -0.5 }, { x: -0.06, y: -0.35, w: 0.32, z: 0.5 }, { x: 0.55, y: -0.53, w: 0.22, z: -0.8 },
];
export const mobileSlots: Slot[] = [
  { x: -0.14, y: 0.5, w: 0.58, z: 0 }, { x: 0.16, y: 0.17, w: 0.56, z: 0 },
  { x: -0.14, y: -0.17, w: 0.58, z: 0 }, { x: 0.16, y: -0.5, w: 0.56, z: 0 },
];