type SearchItem = {
  code: string;
  title: string;
  href: string;
  desc: string;
  keywords: string[];
};

const form = document.querySelector<HTMLFormElement>("#tsearch");
const input = document.querySelector<HTMLInputElement>("#tsearchInput");
const results = document.querySelector<HTMLElement>("#tresults");
const resultsInner = document.querySelector<HTMLElement>("#tresultsInner");
const dataNode = document.querySelector<HTMLScriptElement>("#searchData");

const base = document.documentElement.dataset.base || "/";
let index: SearchItem[] = [];
let visible: SearchItem[] = [];
let activeIndex = -1;

try {
  const parsed = JSON.parse(dataNode?.textContent || "[]") as unknown;
  index = Array.isArray(parsed) ? parsed as SearchItem[] : [];
} catch {
  index = [];
}

const commands: Record<string, string> = {
  HOME: "/",
  DES: "/#des",
  OVERVIEW: "/#des",
  ABOUT: "/#des",

  EXP: "/#exp",
  EXPERIENCE: "/#exp",
  WORK: "/#exp",
  MO: "/#exp",

  PROJ: "/#proj",
  PROJECTS: "/#proj",
  DCF: "/#proj",
  VALUATION: "/#proj",

  CERT: "/#cert",
  CERTS: "/#cert",
  CFA: "/#cert",
  NISM: "/#cert",
  LSEG: "/#cert",
  EDU: "/#cert",
  EDUCATION: "/#cert",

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

  SUB: "/blog/#substack",
  SUBSTACK: "/blog/#substack",
  SUBSCRIBE: "/blog/#substack",
  NEWSLETTER: "/blog/#substack",

  STUDY: "/studyhub/",
  STUDYHUB: "/studyhub/",

  QBANK: "/qbank/",
  MOCK: "/qbank/",
  PRACTICE: "/qbank/",

  GLOSS: "/glossary/",
  GLOSSARY: "/glossary/",
  FLASHCARDS: "/glossary/",

  CONTACT: "/contact/",
  LINKEDIN: "/contact/",
  HIRE: "/contact/",

  WRITE: "/write/",
  COMPOSE: "/write/",
  DRAFT: "/write/",

  LIBRARY: "/library/",
  VAULT: "/library/"
};

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character] ?? character);
}

function normalise(value: string): string {
  return value
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "");
}

function withBase(path: string): string {
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;

  const normalBase = base.endsWith("/") ? base : `${base}/`;

  if (normalBase !== "/" && path.startsWith(normalBase)) return path;

  const clean = path.startsWith("/") ? path.slice(1) : path;
  return `${normalBase}${clean}`.replace(/\/{2,}/g, "/");
}

function score(item: SearchItem, query: string): number {
  const q = query.toLowerCase();
  if (!q) return 0;

  const code = item.code.toLowerCase();
  const title = item.title.toLowerCase();
  const keywords = item.keywords.map((keyword) => keyword.toLowerCase());
  const haystack = [code, title, item.desc, ...keywords].join(" ").toLowerCase();

  if (code === q) return 120;
  if (title === q) return 110;
  if (title.startsWith(q)) return 95;
  if (keywords.includes(q)) return 90;
  if (title.includes(q)) return 75;
  if (haystack.includes(q)) return 55;

  return q
    .split(/\s+/)
    .filter(Boolean)
    .reduce((total, word) => total + (haystack.includes(word) ? 12 : 0), 0);
}

function search(query: string): SearchItem[] {
  return index
    .map((item) => ({ item, score: score(item, query) }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title))
    .slice(0, 8)
    .map((entry) => entry.item);
}

function closeResults(): void {
  if (!results || !resultsInner) return;
  results.hidden = true;
  resultsInner.innerHTML = "";
  visible = [];
  activeIndex = -1;
}

function highlightResult(): void {
  document.querySelectorAll<HTMLElement>(".tresult").forEach((element, index) => {
    element.classList.toggle("is-active", index === activeIndex);
    element.setAttribute("aria-selected", index === activeIndex ? "true" : "false");
  });
}

function render(items: SearchItem[], query: string): void {
  if (!results || !resultsInner) return;

  visible = items;
  activeIndex = items.length ? 0 : -1;

  if (!query) {
    closeResults();
    return;
  }

  results.hidden = false;

  if (!items.length) {
    resultsInner.innerHTML = `
      <div class="tempty">
        No match. Try EXP, BLOG, SUBSTACK, STUDY, QBANK or CONTACT.
      </div>
    `;
    return;
  }

  resultsInner.innerHTML = items.map((item, index) => `
    <button class="tresult ${index === activeIndex ? "is-active" : ""}" type="button" role="option" aria-selected="${index === activeIndex}" data-index="${index}">
      <span class="tresult__code">${escapeHtml(item.code)}</span>
      <span>
        <strong>${escapeHtml(item.title)}</strong>
        <small>${escapeHtml(item.desc)}</small>
      </span>
      <em>&lt;GO&gt;</em>
    </button>
  `).join("");
}

function navigate(path: string): void {
  location.href = withBase(path);
}

function runCommand(value: string): void {
  const command = normalise(value);
  if (!command) return;

  if (command === "DARK") {
    document.documentElement.setAttribute("data-theme", "dark");
    localStorage.setItem("ar-theme", "dark");
    closeResults();
    return;
  }

  if (command === "LIGHT") {
    document.documentElement.setAttribute("data-theme", "light");
    localStorage.setItem("ar-theme", "light");
    closeResults();
    return;
  }

  if (command === "THEME" || command === "TOGGLE") {
    const next = document.documentElement.getAttribute("data-theme") === "light"
      ? "dark"
      : "light";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("ar-theme", next);
    closeResults();
    return;
  }

  const direct = commands[command];
  if (direct) {
    navigate(direct);
    return;
  }

  const matches = search(value);

  if (matches.length === 1) {
    navigate(matches[0].href);
    return;
  }

  render(matches, value);
}

form?.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!results?.hidden && activeIndex >= 0 && visible[activeIndex]) {
    navigate(visible[activeIndex].href);
    return;
  }

  runCommand(input?.value || "");
});

input?.addEventListener("input", () => {
  const query = input.value.trim();
  render(query ? search(query) : [], query);
});

input?.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeResults();
    input.blur();
    return;
  }

  if (event.key === "ArrowDown") {
    event.preventDefault();
    if (!visible.length) return;
    activeIndex = Math.min(activeIndex + 1, visible.length - 1);
    highlightResult();
    return;
  }

  if (event.key === "ArrowUp") {
    event.preventDefault();
    if (!visible.length) return;
    activeIndex = Math.max(activeIndex - 1, 0);
    highlightResult();
    return;
  }

  if (event.key === "Enter" && !results?.hidden && activeIndex >= 0) {
    event.preventDefault();
    const selected = visible[activeIndex];
    if (selected) navigate(selected.href);
  }
});

resultsInner?.addEventListener("click", (event) => {
  const target = event.target as HTMLElement;
  const button = target.closest<HTMLButtonElement>(".tresult");
  if (!button) return;

  const item = visible[Number(button.dataset.index)];
  if (item) navigate(item.href);
});

document.addEventListener("click", (event) => {
  const target = event.target as Node;
  if (form && !form.contains(target)) closeResults();
});

export {};
