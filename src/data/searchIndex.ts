export type SearchItem = {
  code: string;
  title: string;
  href: string;
  desc: string;
  keywords: string[];
};

export const staticIndex: SearchItem[] = [
  {
    code: "DES",
    title: "Overview — Amitesh Ray",
    href: "/#des",
    desc: "Middle Office, equity research, valuations, credit risk. Passed Level II of the CFA Program.",
    keywords: ["home", "overview", "about", "profile", "cfa"]
  },
  {
    code: "EXP",
    title: "Professional Experience",
    href: "/#exp",
    desc: "Middle Office, hedge fund clients, swaps, swaptions, FX options, automation.",
    keywords: ["experience", "middle office", "hedge fund", "automation"]
  },
  {
    code: "PROJ",
    title: "Projects and Achievements",
    href: "/#proj",
    desc: "Valuation methodology build, CFA Research Competition, Bloomberg Champion, AI agents.",
    keywords: ["projects", "dcf", "valuation", "research"]
  },
  {
    code: "CERT",
    title: "Credentials and Education",
    href: "/#cert",
    desc: "CFA Program, LSEG, NISM, Bloomberg, KPMG, NYIF.",
    keywords: ["cert", "cfa", "nism", "lseg", "bloomberg", "education", "mba"]
  },
  {
    code: "TOOLS",
    title: "Financial Tools",
    href: "/#tools",
    desc: "EMI, Real Estate NPV, Retirement Planner, Goal-Based Planner.",
    keywords: ["tools", "calculator", "emi", "npv", "retirement", "goal"]
  },
  {
    code: "BLOG",
    title: "Blog",
    href: "/blog/",
    desc: "Notes on finance, valuation, credit risk and automation.",
    keywords: ["blog", "writing", "articles", "notes", "ideas"]
  },
  {
    code: "SUB",
    title: "Substack",
    href: "/blog/#substack",
    desc: "Subscribe to the newsletter and read the latest Substack posts.",
    keywords: ["substack", "newsletter", "subscribe", "email"]
  },
  {
    code: "STUDY",
    title: "Study Hub",
    href: "/studyhub/",
    desc: "Self-authored finance concept notes and a readiness tracker.",
    keywords: ["study", "concepts", "revision", "cfa"]
  },
  {
    code: "QBANK",
    title: "Practice Bank",
    href: "/qbank/",
    desc: "Self-authored practice questions and a mock generator.",
    keywords: ["qbank", "mock", "practice"]
  },
  {
    code: "GLOSS",
    title: "Glossary",
    href: "/glossary/",
    desc: "Flashcards, formulas, definitions, weak-term tracking.",
    keywords: ["glossary", "flashcards", "merton", "credit spread"]
  },
  {
    code: "CONTACT",
    title: "Contact",
    href: "/contact/",
    desc: "LinkedIn and website contact routes.",
    keywords: ["contact", "linkedin", "hire"]
  }
];

export const commands: Record<string, string> = {
  HOME: "/",
  DES: "/#des",
  OVERVIEW: "/#des",
  ABOUT: "/#des",

  EXP: "/#exp",
  EXPERIENCE: "/#exp",
  WORK: "/#exp",
  MO: "/#exp",

  PROJECTS: "/#proj",
  PROJ: "/#proj",
  DCF: "/#proj",
  VALUATION: "/#proj",

  CERT: "/#cert",
  CERTS: "/#cert",
  CFA: "/#cert",
  NISM: "/#cert",
  LSEG: "/#cert",

  EDU: "/#cert",
  EDUCATION: "/#cert",
  MBA: "/#cert",

  TOOLS: "/#tools",
  CALC: "/#tools",
  EMI: "/#tools?tool=emi",
  NPV: "/#tools?tool=npv",
  RETIRE: "/#tools?tool=retire",
  GOAL: "/#tools?tool=goal",

  BLOG: "/blog/",
  POSTS: "/blog/",
  ARTICLES: "/blog/",
  IDEAS: "/blog/?cat=Ideas",

  SUBSTACK: "/blog/#substack",
  SUB: "/blog/#substack",
  NEWSLETTER: "/blog/#substack",
  SUBSCRIBE: "/blog/#substack",

  STUDY: "/studyhub/",
  STUDYHUB: "/studyhub/",

  QBANK: "/qbank/",
  MOCK: "/qbank/",
  PRACTICE: "/qbank/",

  GLOSSARY: "/glossary/",
  GLOSS: "/glossary/",
  FLASHCARDS: "/glossary/",
  MERTON: "/glossary/",

  CONTACT: "/contact/",
  LINKEDIN: "/contact/",
  HIRE: "/contact/",

  WRITE: "/write/",
  COMPOSE: "/write/",
  DRAFT: "/write/",

  LIBRARY: "/library/",
  VAULT: "/library/"
};
