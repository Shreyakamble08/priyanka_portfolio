/* ============================================================
   PROJECTS — add, remove or reorder items in this list.
   All four are SAMPLE projects, not real client work.

   image  : card thumbnail ("" shows a generated mock-up).
   images : optional array of 3 previews shown inside the case-study overlay.
            If omitted or empty, the overlay falls back to generated mock-ups.
   layout : which mock-up to draw when there is no image.
   link   : your Behance / Figma / live link. "" hides the button.
   study  : case-study blocks. Delete any you don't have material for.
   ============================================================ */

export type Project = {
  id: string;
  title: string;
  category: string;
  overview: string;
  role: string;
  contribution: string;
  tools: string[];
  layout: "dashboard" | "mobile" | "shop" | "saas";
  accent: string;
  image: string;
  images?: [string, string, string];
  link: string;
  study: { heading: string; text: string }[];
};

const sampleStudy = [
  {
    heading: "Problem",
    text: "Sample: people could not find the one thing they came to do. Describe your real problem here.",
  },
  {
    heading: "Research",
    text: "Sample: who you spoke to, what you observed, and the insight that changed your direction.",
  },
  {
    heading: "User flow",
    text: "Sample: Arrive → Understand → Choose → Confirm → Follow up.",
  },
  {
    heading: "Wireframes",
    text: "Sample: what you sketched, what you dropped and why. Add images to show it.",
  },
  {
    heading: "Design decisions",
    text: "Sample: the two or three choices that mattered and their trade-offs.",
  },
  {
    heading: "Learnings",
    text: "Sample: what you would do differently next time.",
  },
];

export const projects: Project[] = [
  {
    id: "orbit",
    title: "Orbit Banking",
    category: "Mobile application",
    overview:
      "A money app concept that shows what is safe to spend today.",
    role: "Product designer",
    contribution: "Research, flows, UI and prototype",
    tools: ["Figma", "FigJam"],
    layout: "mobile",
    accent: "#a855f7",
    image: "",
    images: ["", "", ""], // add real paths like "./orbit-1.webp" to replace mockups
    link: "https://www.behance.net/",
    study: sampleStudy,
  },
  {
    id: "northstar",
    title: "Northstar Analytics",
    category: "SaaS dashboard",
    overview:
      "A dashboard concept that leads with the question, not the chart.",
    role: "UI/UX designer",
    contribution: "Information architecture and design system",
    tools: ["Figma", "Illustrator"],
    layout: "dashboard",
    accent: "#8b5cf6",
    image: "",
    images: ["", "", ""],
    link: "https://www.behance.net/",
    study: sampleStudy,
  },
  {
    id: "atelier",
    title: "Atelier Store",
    category: "E-commerce redesign",
    overview:
      "A calmer path from browsing to checkout for a small fashion label.",
    role: "UX designer",
    contribution: "Audit, wireframes and checkout redesign",
    tools: ["Figma", "Photoshop"],
    layout: "shop",
    accent: "#c4b5fd",
    image: "",
    images: ["", "", ""],
    link: "https://www.behance.net/",
    study: sampleStudy,
  },
  {
    id: "relay",
    title: "Relay Workspace",
    category: "Web application",
    overview:
      "A conceptual team inbox that turns threads into next steps.",
    role: "Product designer",
    contribution: "Concept, interaction design and prototyping",
    tools: ["Figma", "FigJam"],
    layout: "saas",
    accent: "#7c3aed",
    image: "",
    images: ["", "", ""],
    link: "https://www.behance.net/",
    study: sampleStudy,
  },
];