/* ============================================================
   JOURNEY & PRINCIPLES — edit freely.
   Replace image URLs with your own images in /public if needed.
   ============================================================ */

export type JourneyItem = {
  when: string;
  title: string;
  place: string;
  detail: string;
  color: string; // fallback accent if image fails
  image: string; // front card visual
};

export type PrincipleItem = {
  title: string;
  detail: string;
  image: string; // front card visual
  color: string;
};

export const journey: JourneyItem[] = [
  {
    when: "2024 — Present",
    title: "Product Designer",
    place: "Studio Calm · Remote",
    detail:
      "Leading end-to-end product design for early-stage SaaS teams — research, flows, UI systems and interactive prototypes.",
    color: "#7c3aed",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
  },
  {
    when: "2023 — 2024",
    title: "UI/UX Design Intern",
    place: "FinTech Product Lab · Pune",
    detail:
      "Designed onboarding, dashboards and mobile banking flows. Built a reusable component library and shipped 12+ production screens.",
    color: "#a855f7",
    image:
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=800&q=80",
  },
  {
    when: "2021 — 2025",
    title: "B.Des Interaction Design",
    place: "National Institute of Design",
    detail:
      "Studied human-computer interaction, typography systems, motion design and prototyping — graduating with distinction.",
    color: "#6366f1",
    image:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80",
  },
  {
    when: "2020",
    title: "First Freelance Project",
    place: "Independent · Remote",
    detail:
      "Redesigned a local fashion label's storefront and brand identity. Learned how to turn client feedback into focused design decisions.",
    color: "#d946ef",
    image:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80",
  },
];

export const principles: PrincipleItem[] = [
  {
    title: "Clarity over cleverness",
    detail:
      "If an interface needs explaining, it is not finished. Good design answers the next question before it is asked.",
    color: "#7c3aed",
    image:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Systems, not screens",
    detail:
      "I design tokens, components and patterns so products stay consistent as they grow — not one-off artboards.",
    color: "#8b5cf6",
    image:
      "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Motion with meaning",
    detail:
      "Animation should guide attention and explain state changes — never decorate for its own sake.",
    color: "#a855f7",
    image:
      "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Design for real people",
    detail:
      "Test with actual users, watch where they hesitate, and fix the real friction — not the imagined one.",
    color: "#c084fc",
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=800&q=80",
  },
];
