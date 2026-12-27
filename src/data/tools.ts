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