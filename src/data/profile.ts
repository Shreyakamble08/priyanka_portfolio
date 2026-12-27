
/* ============================================================
   PORTFOLIO PROFILE DETAILS
   Sample content for a UI/UX and Product Designer portfolio.
   Replace with verified personal details before publishing.
   Set IS_SAMPLE to false when all details are finalized.
   ============================================================ */

export const IS_SAMPLE = true;

export const profile = {
  name: "Priyanaka Yadav",
  initials: "PY",
  role: "UI/UX Designer · Product Designer",

  // ID card details
  id: "PY-2026-001",
  cardLabel: "Creative profile / portfolio",
  cardFooter: "Personal portfolio",
  lanyardText: "CREATIVE PROFILE",

  // Profile details
  location: "Mumbai, India",
  email: "priyanaka.yadav@example.com",

  availability: "Open to UI/UX & Product Design opportunities",

  // Main hero content
  headline: ["Designing", "calm into", "complex things."],

  intro:
    "I'm a creative UI/UX designer passionate about building meaningful digital experiences. I combine thoughtful research, intuitive design and visual storytelling to transform complex ideas into simple, accessible and user-friendly interfaces.",

  // Profile image inside public folder
  photo: "/profile.png",

  // Resume PDF inside public folder
  resume: "/resume.pdf",

  // Education
  education: [
    {
      title: "Bachelor of Design (B.Des)",
      subtitle: "National Institute of Design · Interaction Design",
      meta: "2021 – 2025",
    },
    {
      title: "Higher Secondary Education",
      subtitle: "Creative Arts & General Studies",
      meta: "2019 – 2021",
    },
  ],

  // Professional experience
  experience: [
    {
      title: "Junior UI/UX Designer",
      subtitle:
        "PixelCraft Studio · Designed responsive web interfaces, created wireframes and prototypes, and collaborated with developers to improve user experiences.",
      meta: "2025 – Present",
    },
    {
      title: "UI/UX Design Intern",
      subtitle:
        "Creative Minds Agency · Assisted with user research, design explorations, website layouts and interactive prototypes.",
      meta: "2024 – 2025",
    },
    {
      title: "Freelance Design Projects",
      subtitle:
        "Independent · Worked on landing pages, dashboard concepts and visual design projects for sample client briefs.",
      meta: "2023 – 2024",
    },
  ],

  // Skills and capabilities
  skills: [
    {
      title: "UI Design",
      subtitle:
        "Visual hierarchy, typography, color systems, responsive layouts, design systems and component libraries.",
      meta: "01 / Visual design",
    },
    {
      title: "UX Design",
      subtitle:
        "User research, user flows, information architecture, wireframing, usability testing and interaction design.",
      meta: "02 / User experience",
    },
    {
      title: "Design & Prototyping Tools",
      subtitle:
        "Figma, FigJam, Adobe Photoshop, Adobe Illustrator and interactive prototyping.",
      meta: "03 / Design tools",
    },
    {
      title: "Frontend Fundamentals",
      subtitle:
        "HTML, CSS, JavaScript, responsive web design and basic React concepts.",
      meta: "04 / Development",
    },
  ],

  // Certifications and achievements
  achievements: [
    {
      title: "Google UX Design Professional Certificate",
      subtitle:
        "Google · Covered UX research, wireframing, prototyping and usability testing.",
      meta: "2024",
    },
    {
      title: "UI/UX Design Masterclass",
      subtitle:
        "Design-focused learning program covering interface design, design systems and prototyping.",
      meta: "2024",
    },
    {
      title: "Design Portfolio Showcase",
      subtitle:
        "Created and presented conceptual digital product designs as part of a design showcase.",
      meta: "2025",
    },
  ],

  // Personal interests
  interests: [
    {
      title: "Visual Exploration",
      subtitle:
        "Exploring visual trends, creative compositions, typography and modern interface aesthetics.",
      meta: "01 / Creativity",
    },
    {
      title: "Human-Centered Design",
      subtitle:
        "Understanding user behavior and discovering ways to make digital products more accessible and intuitive.",
      meta: "02 / Curiosity",
    },
    {
      title: "Photography & Art",
      subtitle:
        "Finding inspiration in architecture, everyday details, photography and visual storytelling.",
      meta: "03 / Inspiration",
    },
    {
      title: "Continuous Learning",
      subtitle:
        "Exploring new design tools, emerging technologies and creative approaches to problem-solving.",
      meta: "04 / Growth",
    },
  ],
};

export const contact = {
  email: profile.email,
  linkedin: "https://www.linkedin.com/in/your-name/",
  behance: "https://www.behance.net/your-name",
  dribbble: "https://dribbble.com/your-name",

  headline: ["Let’s make", "something clear."],
  intro:
    "Have a project in mind, looking for a design collaborator, or simply want to talk about digital experiences? I'd love to hear from you.",
};

export const about = {
  heading: "A little more",
  headingAccent: "about me.",

  subheading:
    "A closer look at the person behind the pixels — my background, professional journey, creative capabilities and the things that inspire me.",

  sections: [
    {
      id: "introduction",
      label: "Introduction",
      file: "introduction.txt",
      eyebrow: "01 / Personal profile",
      title: "The person behind the pixels.",
      text: profile.intro,
      footer: "A short introduction",
      items: [],
    },
    {
      id: "education",
      label: "Education",
      file: "education.txt",
      eyebrow: "02 / Academic background",
      title: "Learning & education.",
      text:
        "My educational journey has helped me build a strong foundation in creative thinking, visual communication and user-centered problem-solving.",
      footer: "Academic background",
      items: profile.education,
    },
    {
      id: "experience",
      label: "Experience",
      file: "experience.txt",
      eyebrow: "03 / Professional journey",
      title: "Where I've worked.",
      text:
        "Every project and collaboration has helped me understand different design challenges, work with new perspectives and grow as a designer.",
      footer: "Professional experience",
      items: profile.experience,
    },
    {
      id: "skills",
      label: "Skills",
      file: "skills.txt",
      eyebrow: "04 / Capabilities",
      title: "Tools of my trade.",
      text:
        "From early-stage research to polished interfaces, I bring together creative thinking, practical design methods and technical understanding.",
      footer: "Skills & capabilities",
      items: profile.skills,
    },
    {
      id: "achievements",
      label: "Achievements",
      file: "achievements.txt",
      eyebrow: "05 / Milestones",
      title: "Milestones & recognition.",
      text:
        "A collection of learning milestones, certifications and creative accomplishments that reflect my curiosity and commitment to improving my craft.",
      footer: "Achievements & certifications",
      items: profile.achievements,
    },
    {
      id: "interests",
      label: "Interests",
      file: "interests.txt",
      eyebrow: "06 / Beyond work",
      title: "Things that inspire me.",
      text:
        "Outside of designing interfaces, I enjoy exploring art, photography, visual culture and new ideas that influence the way I see the world.",
      footer: "Personal interests",
      items: profile.interests,
    },
  ],
};
