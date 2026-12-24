/**
 * SITE-WIDE CONTENT  — edit this file first.
 * Everything in [SQUARE BRACKETS] is a placeholder. Search the project for "[" to find them all.
 */
export interface SocialLink { label: string; href: string }

export const site = {
  name: '[YOUR NAME]',
  monogram: 'YN', // 2 letters shown in the logo / intro
  role: '[YOUR ROLE / TITLE]',
  eyebrow: 'SOFTWARE DEVELOPER / DIGITAL BUILDER', // editable hero eyebrow
  intro: '[ADD A SHORT 1–2 SENTENCE INTRODUCTION ABOUT YOURSELF]',
  email: 'hello@example.com', // [REPLACE WITH YOUR EMAIL]
  location: '[YOUR CITY, COUNTRY]',
  /** Leave href as '' for links you don't have yet — they will render disabled. */
  socials: [
    { label: 'GitHub', href: '' },
    { label: 'LinkedIn', href: '' },
    { label: 'X / Twitter', href: '' },
  ] as SocialLink[],
}

/** Main navigation. `to` values are real routes (multipage). */
export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Journey', to: '/journey' },
  { label: 'Projects', to: '/projects' },
  { label: 'Skills', to: '/skills' },
  { label: 'Contact', to: '/contact' },
]

/** About page copy + focus areas */
export const about = {
  statement: '[ADD YOUR ABOUT STATEMENT — who you are, what you care about, how you work.]',
  paragraphs: [
    '[ADD PARAGRAPH 1 — your story in a few sentences.]',
    '[ADD PARAGRAPH 2 — what you enjoy building and why.]',
  ],
  facts: [
    { k: 'Focus', v: '[ADD FOCUS AREA]' },
    { k: 'Based in', v: '[ADD LOCATION]' },
    { k: 'Currently', v: '[ADD WHAT YOU ARE DOING NOW]' },
    { k: 'Interests', v: '[ADD INTERESTS]' },
  ],
}
