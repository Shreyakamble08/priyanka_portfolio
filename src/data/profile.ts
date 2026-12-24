/* ============================================================
   YOUR DETAILS — edit this file to change who the site is about.
   Everything except the name is SAMPLE text. Replace it, then set
   IS_SAMPLE to false to hide the "sample content" labels.
   ============================================================ */

export const IS_SAMPLE = true;

export const profile = {
  name: "Priyanaka Yadav",
  initials: "PY",
  role: "UI/UX Designer · Product Designer",
  // The big hero headline. Each item is one line.
  headline: ["Designing", "calm into", "complex things."],
  intro:
    "I turn messy problems into interfaces that feel obvious: researched, prototyped and polished down to the last state.",
  availability: "Open to product design roles", // set to "" to hide
  // Put a photo in /public (e.g. "photo.jpg") and write "./photo.jpg". Empty = initials.
  photo: "",
  // Replace public/resume.pdf with your own PDF (keep the same name).
  resume: "./resume.pdf",
};

export const contact = {
  email: "hello@example.com",
  linkedin: "https://www.linkedin.com/",
  behance: "https://www.behance.net/",
  dribbble: "https://dribbble.com/", // set to "" to hide
  headline: ["Let’s make", "something clear."],
  intro: "Hiring, collaborating, or just want to talk interfaces? My inbox is open.",
};

export const about = {
  lead: "I’m a designer who starts with questions and ends with details.",
  // Shown as separate "files" inside the About window.
  files: [
    { name: "philosophy.txt", text: "Clarity first, delight second. A good interface answers the next question before it is asked." },
    { name: "background.txt", text: "Sample: studied design, then moved from visual work into product thinking through freelance and student projects." },
    { name: "approach.txt", text: "Listen, frame the real problem, sketch widely, prototype early, test with people, then refine." },
    { name: "interests.txt", text: "Sample: type specimens, motion design, film photography, and the way good signage works." },
  ],
};
