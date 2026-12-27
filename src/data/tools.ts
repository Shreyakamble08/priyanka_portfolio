/* TOOL DETAILS for the Skills section. Keys must match the names in skills.ts.
   Logos live in public/tools/. */
export const tools: Record<string, { logo: string; label: string; short: string; detail: string }> = {
  Figma: { logo: "figma", label: "Figma", short: "UI design & prototyping", detail: "Interface design, prototyping and design systems." },
  // If public/tools/figjam.svg is missing, the Figma logo is shown instead.
  FigJam: { logo: "figjam", label: "FigJam", short: "Brainstorms & user flows", detail: "Collaborative brainstorming and user flows." },
  Photoshop: { logo: "photoshop", label: "Adobe Photoshop", short: "Image editing", detail: "Image editing and visual assets." },
  Illustrator: { logo: "illustrator", label: "Adobe Illustrator", short: "Vector graphics", detail: "Vector graphics and illustrations." },
  "After Effects": { logo: "after-effects", label: "Adobe After Effects", short: "Motion graphics", detail: "Motion graphics and animations." },
  Framer: { logo: "framer", label: "Framer", short: "Interactive websites", detail: "Interactive website design and prototyping." },
  Miro: { logo: "miro", label: "Miro", short: "Journeys & workshops", detail: "User journeys and collaborative workshops." },
  Notion: { logo: "notion", label: "Notion", short: "Documentation", detail: "Design documentation and organisation." },
};

/* DESIGN CATEGORIES. The count on each tab is the number of cards listed here.
   art: which drawn placeholder to show.
   image: leave "" for the placeholder, or paste an image URL to replace it.
   Every "Sample:" line is made up: replace it with your real work. */
export type Art = "research" | "people" | "journey" | "wire" | "tree" | "test" | "hierarchy" | "type" | "color" | "devices" | "touch" | "target" | "blocks" | "tokens" | "guide";
export type Card = { short: string; detail: string; art: Art; image: string };

export const categories: Record<string, { summary: string; cards: Record<string, Card> }> = {
  "UX Design": {
    summary: "Understanding people before drawing screens.",
    cards: {
      "User Research": { short: "Interviews & insights", art: "research", image: "", detail: "Sample: 8 interviews grouped into three clear needs." },
      "User Personas": { short: "Who we design for", art: "people", image: "", detail: "Sample: two personas built from interview notes." },
      "User Journey Mapping": { short: "Steps & pain points", art: "journey", image: "", detail: "Sample: a journey map from first visit to checkout." },
      "Wireframing": { short: "Layout sketches", art: "wire", image: "", detail: "Sample: low-fidelity screens reviewed before visual design." },
      "Information Architecture": { short: "Structure & navigation", art: "tree", image: "", detail: "Sample: a sitemap cut from 24 pages to 11." },
      "Usability Testing": { short: "Watch, learn, fix", art: "test", image: "", detail: "Sample: five users completed a task and two issues were fixed." },
    },
  },
  "UI Design": {
    summary: "Making screens clear and pleasant to use.",
    cards: {
      "Visual Hierarchy": { short: "What to see first", art: "hierarchy", image: "", detail: "Sample: size and contrast that guide the eye." },
      "Typography": { short: "Readable type", art: "type", image: "", detail: "Sample: a type scale with clear roles." },
      "Color Theory": { short: "Palette & contrast", art: "color", image: "", detail: "Sample: a palette checked for readable contrast." },
      "Responsive Design": { short: "Every screen size", art: "devices", image: "", detail: "Sample: one layout adapted for phone, tablet and laptop." },
      "Interaction Design": { short: "How it responds", art: "touch", image: "", detail: "Sample: states for loading, error and success." },
    },
  },
  "Product Design": {
    summary: "Connecting user needs with product goals.",
    cards: {
      "Product Strategy": { short: "Direction & goals", art: "target", image: "", detail: "Sample: a one-page plan with measurable goals." },
      "Design Thinking": { short: "Empathise to test", art: "journey", image: "", detail: "Sample: a short workshop from problem to tested idea." },
      "Problem Solving": { short: "From why to how", art: "tree", image: "", detail: "Sample: a drop-off traced to one confusing field." },
      "Prototyping": { short: "Clickable ideas", art: "wire", image: "", detail: "Sample: a clickable prototype for usability testing." },
      "User-Centered Design": { short: "People first", art: "people", image: "", detail: "Sample: features ranked by value to the user." },
    },
  },
  "Design Systems": {
    summary: "Shared parts that keep products consistent.",
    cards: {
      "Component Libraries": { short: "Ready-made parts", art: "blocks", image: "", detail: "Sample: buttons, inputs and cards with all states." },
      "Design Tokens": { short: "Shared values", art: "tokens", image: "", detail: "Sample: named colours, spacing and radius." },
      "Style Guides": { short: "Rules in one place", art: "guide", image: "", detail: "Sample: a short guide for type, colour and voice." },
      "Reusable Components": { short: "Build once, reuse", art: "blocks", image: "", detail: "Sample: one form pattern used across screens." },
    },
  },
};