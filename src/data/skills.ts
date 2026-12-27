/* SKILLS and the DESIGN PROCESS. Edit the lists freely.
   Only keep tools you actually use. */

export const skills = [
  {
    group: "UX Design",
    items: [
      "User research",
      "User journeys",
      "Personas",
      "Information architecture",
      "User flows",
      "Wireframing",
    ],
  },
  {
    group: "UI Design",
    items: [
      "Visual hierarchy",
      "Typography",
      "Responsive design",
      "Layout systems",
      "Visual design",
    ],
  },
  {
    group: "Product Design",
    items: [
      "Product thinking",
      "Problem-solving",
      "Design strategy",
      "Interaction design",
      "Prototyping",
    ],
  },
  {
    group: "Design Systems",
    items: ["Components", "Design tokens", "Reusable patterns", "Consistency"],
  },
   { group: "Tools", items: ["Figma", "FigJam", "Photoshop", "Illustrator", "After Effects", "Framer", "Miro", "Notion"] },
];

export const process = [
  {
    name: "Discover",
    text: "Collect everything: interviews, data, complaints, competitors. Don’t judge yet.",
    detail:
      "Talk to real users, map the current experience, and gather constraints from engineering and business. The goal is raw signal — not early answers.",
    tags: ["Interviews", "Audit", "Constraints"],
  },
  {
    name: "Define",
    text: "Squeeze the noise into one problem statement everyone agrees on.",
    detail:
      "Sort insights by frequency and impact, drop assumptions, and write a sharp problem statement with clear success metrics and scope boundaries.",
    tags: ["Problem framing", "Scope", "Metrics"],
  },
  {
    name: "Ideate",
    text: "Branch out. Many cheap answers before one expensive one.",
    detail:
      "Sketch wide, diverge before converging, and keep the loosest idea alive long enough to learn from it. Quantity reveals the right direction.",
    tags: ["Sketching", "Divergence", "Concepting"],
  },
  {
    name: "Design",
    text: "Give the strongest idea a structure: grid, hierarchy, components.",
    detail:
      "Move from wireframes to high-fidelity screens with typography, spacing, motion, states, and reusable components so the design scales cleanly.",
    tags: ["UI", "Hierarchy", "Design system"],
  },
  {
    name: "Prototype",
    text: "Make it behave, so people can react to something real.",
    detail:
      "Build a clickable flow with realistic data and transitions early. A working prototype surfaces friction faster than any static review.",
    tags: ["Clickable flow", "Interactions", "Motion"],
  },
  {
    name: "Validate",
    text: "Watch people use it. Keep what works, admit what doesn’t.",
    detail:
      "Run quick usability sessions, observe hesitation points, and turn findings into a prioritised fix list ranked by user impact and effort.",
    tags: ["Usability", "Feedback", "Prioritise"],
  },
  {
    name: "Iterate",
    text: "Loop back with better questions.",
    detail:
      "Refine, polish, ship, and measure. Collect real usage and feedback, prune what’s noisy, and run the next cycle with tighter focus.",
    tags: ["Polish", "Ship", "Measure"],
  },
];