/* INTRO SETTINGS: edit words, cards and final layout here.
   image: "" draws a dark-purple placeholder.
   For a real screenshot put it in /public/intro/ and write "/intro/name.webp". */

export const introWords = ["DESIGN IN", "MOTION"];

export type Preview = {
  title: string;
  tag: string;
  bg: string;
  ink: string;
  accent: string;
  layout: 0 | 1 | 2 | 3;
  image: string;
};

const p = (
  title: string,
  tag: string,
  bg: string,
  ink: string,
  accent: string,
  layout: Preview["layout"],
  image = "/intro/proj1.jpg",
): Preview => ({ title, tag, bg, ink, accent, layout, image });

export const previews: Preview[] = [
  p(
    "Orbit",
    "Banking app",
    "#12072b",
    "#f3e8ff",
    "#a855f7",
    0,
    "/intro/proj1.jpg",
  ),
  p(
    "Northstar",
    "Analytics",
    "#1a0c38",
    "#f3e8ff",
    "#c084fc",
    2,
    "/intro/proj2.jpg",
  ),
  p(
    "Atelier",
    "Fashion store",
    "#1e0f42",
    "#e9d5ff",
    "#d946ef",
    1,
    "/intro/proj3.jpg",
  ),
  p(
    "Relay",
    "Team inbox",
    "#2b145c",
    "#f5f0ff",
    "#8b5cf6",
    3,
    "/intro/proj4.jfif",
  ),
  p(
    "Bloom",
    "Wellness app",
    "#241042",
    "#f3e8ff",
    "#e879f9",
    1,
    "/intro/proj5.jfif",
  ),
  p(
    "Atlas",
    "Travel planner",
    "#150930",
    "#e9d5ff",
    "#a78bfa",
    0,
    "/intro/proj6.jpg",
  ),
  p(
    "Folio",
    "Design system",
    "#1d0d3a",
    "#f5f0ff",
    "#c084fc",
    3,
    "/intro/proj7.jfif",
  ),
  p(
    "Pulse",
    "Health dashboard",
    "#100628",
    "#f3e8ff",
    "#c4b5fd",
    2,
    "/intro/proj3.jpg",
  ),
  p(
    "Muse",
    "Music player",
    "#1a1030",
    "#f2ecff",
    "#8b6cff",
    1,
    "/intro/proj2.jpg",
  ),
  p(
    "Kite",
    "Booking flow",
    "#1b0d3d",
    "#e9d5ff",
    "#9333ea",
    0,
    "/intro/proj1.jpg",
  ),
];

/** Final composition. x, y: -1 to 1 from screen centre. w: share of screen width. z: depth. */
export type Slot = { x: number; y: number; w: number; z: number };

export const desktopSlots: Slot[] = [
  { x: -0.5, y: 0.38, w: 0.34, z: 0 },
  { x: 0.08, y: 0.5, w: 0.2, z: -1 },
  { x: 0.57, y: 0.28, w: 0.28, z: 0.3 },
  { x: -0.57, y: -0.46, w: 0.24, z: -0.5 },
  { x: -0.06, y: -0.35, w: 0.32, z: 0.5 },
  { x: 0.55, y: -0.53, w: 0.22, z: -0.8 },
];

export const mobileSlots: Slot[] = [
  { x: -0.14, y: 0.5, w: 0.58, z: 0 },
  { x: 0.16, y: 0.17, w: 0.56, z: 0 },
  { x: -0.14, y: -0.17, w: 0.58, z: 0 },
  { x: 0.16, y: -0.5, w: 0.56, z: 0 },
];