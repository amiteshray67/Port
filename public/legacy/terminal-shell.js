(() => {
  if (window.__AR_TERMINAL_SHELL__) return;
  window.__AR_TERMINAL_SHELL__ = true;

  const doc = document;
  const html = doc.documentElement;
  const currentScript = doc.currentScript;
  const scriptSrc = currentScript && currentScript.src ? currentScript.src : "";
  const baseMatch = scriptSrc.match(/^(.*\/)legacy\/terminal-shell\.js(?:\?.*)?$/);
  const BASE = baseMatch ? baseMatch[1] : "/";

  const isLocal =
    location.hostname === "localhost" ||
    location.hostname === "127.0.0.1" ||
    location.hostname.endsWith(".local");

  const path = location.pathname;
  const isL3 = /\/studyhub\/cfa-l3\//.test(path);
  const pageMeta = doc.querySelector('meta[name="ar-shell"]');
  const page = pageMeta ? pageMeta.getAttribute("content") || "" : detectPage(path);

  const metrics = [
    ["AR PORTFOLIO RETURN", "+24.0%", "up"],
    ["BETA", "0.79", ""],
    ["FMCG RESEARCH 7M", "+16.0%", "up"],
    ["BILLABLE HOURS", "−70%", "down"],
    ["MANUAL OPS EFFORT", "−20%", "down"],
    ["CLIENT SLA", "100%", ""],
    ["CFA PROGRAM", "LEVEL II PASSED", "up"],
    ["STUDENTS TRAINED", "700+", ""],
    ["HEDGE FUND CLIENTS", "4", ""],
    ["AI AGENTS SHIPPED", "6", ""]
  ];

  const commands = {
    HOME: "/", DES: "/#des", OVERVIEW: "/#des", ABOUT: "/#des",
    EXP: "/#exp", EXPERIENCE: "/#exp", WORK: "/#exp", MO: "/#exp",
    PROJECTS: "/#proj", PROJ: "/#proj", DCF: "/#proj", VALUATION: "/#proj",
    CERT: "/#cert", CERTS: "/#cert", CFA: "/#cert", NISM: "/#cert", LSEG: "/#cert",
    EDU: "/#cert", EDUCATION: "/#cert", MBA: "/#cert",
    TOOLS: "/#tools", CALC: "/#tools", EMI: "/#tools?tool=emi", NPV: "/#tools?tool=npv",
    RETIRE: "/#tools?tool=retire", GOAL: "/#tools?tool=goal",
    BLOG: "/blog/", POSTS: "/blog/", ARTICLES: "/blog/", IDEAS: "/blog/?cat=Ideas",
    SUBSTACK: "/blog/#substack", SUB: "/blog/#substack", NEWSLETTER: "/blog/#substack", SUBSCRIBE: "/blog/#substack",
    STUDY: "/studyhub/", STUDYHUB: "/studyhub/",
    QBANK: "/qbank/", MOCK: "/qbank/", PRACTICE: "/qbank/",
    GLOSSARY: "/glossary/", GLOSS: "/glossary/", FLASHCARDS: "/glossary/", MERTON: "/glossary/",
    CONTACT: "/contact/", LINKEDIN: "/contact/", HIRE: "/contact/",
    WRITE: "/write/", COMPOSE: "/write/", DRAFT: "/write/",
    LIBRARY: "/library/", VAULT: "/library/"
  };

  function detectPage(p) {
    if (p.includes("/qbank")) return "qbank";
    if (p.includes("/glossary")) return "gloss";
    if (p.includes("/library")) return "library";
    if (p.includes("/studyhub")) return "study";
    return "legacy";
  }

  function withBase(href) {
    if (!href) return href;
    if (/^(https?:|mailto:|tel:|#)/.test(href)) return href;
    const cleanBase = BASE.endsWith("/") ? BASE : BASE + "/";
    const cleanHref = href.startsWith("/") ? href.slice(1) : href;
    return cleanBase + cleanHref;
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[c]);
  }

  function norm(s) {
    return String(s || "").trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
  }

  function readTheme() {
    try {
      return localStorage.getItem("ar-theme") || html.getAttribute("data-theme") || "dark";
    } catch {
      return html.getAttribute("data-theme") || "dark";
    }
  }

  function writeTheme(theme) {
    const t = theme === "light" ? "light" : "dark";
    html.setAttribute("data-theme", t);
    html.classList.toggle("ar-light", t === "light");
    doc.body && doc.body.classList.toggle("ar-light", t === "light");

    try {
      localStorage.setItem("ar-theme", t);
      localStorage.setItem("studyhub-theme", t);
      localStorage.setItem("theme", t);
      localStorage.setItem("cca_theme", t);
    } catch {}

    const lbl = doc.getElementById("arThemeLabel");
    if (lbl) lbl.textContent = t === "dark" ? "Light" : "Dark";
    const icon = doc.getElementById("theme-icon");
    if (icon) icon.className = t === "light" ? "fas fa-sun" : "fas fa-moon";
  }

  function toggleTheme() {
    writeTheme(readTheme() === "light" ? "dark" : "light");
  }

  function buildTicker() {
    return metrics.concat(metrics)
      .map((m) => `<span>${esc(m[0])} <b class="${esc(m[2])}">${esc(m[1])}</b></span>`)
      .join("");
  }

  function fkeys() {
    const first = {
      study: ["F1", "STUDY", "/studyhub/"],
      qbank: ["F1", "QBANK", "/qbank/"],
      gloss: ["F1", "GLOSS", "/glossary/"],
      library: ["F1", "LIBRARY", "/library/"],
      legacy: ["F1", "OVERVIEW", path]
    }[page] || ["F1", "OVERVIEW", path];

    return [
      first,
      ["F2", "HOME", "/"],
      ["F3", "BLOG", "/blog/"],
      ["F4", "SUB", "/blog/#substack"],
      ["F5", "STUDY", "/studyhub/"],
      ["F6", "QBANK", "/qbank/"],
      ["F7", "GLOSS", "/glossary/"],
      ["F8", "CONTACT", "/contact/"]
    ];
  }

  function renderShell() {
    const shell = doc.createElement("div");
    shell.className = "ar-shell";
    shell.innerHTML = `
      <div class="ar-ticker" aria-hidden="true"><div class="ar-ticker-track">${buildTicker()}</div></div>
      <div class="ar-top">
        <a class="ar-brand" href="${withBase("/")}" aria-label="Amitesh Ray home">AMITESH RAY <small>FIN · MO · RESEARCH</small></a>
        <form class="ar-search" id="arSearch" autocomplete="off" role="search">
          <span class="ar-prompt">&gt;</span>
          <input id="arSearchInput" type="search" aria-label="Search portfolio" placeholder="Type EXP, BLOG, SUBSTACK, EMI or search anything">
          <button class="ar-go" type="submit" aria-label="Run command">&lt;GO&gt;</button>
          <div class="ar-results" id="arResults" role="listbox" hidden></div>
        </form>
        <time class="ar-clock" id="arClock">--:--:-- IST</time>
        <div class="ar-actions">
          <button class="ar-btn" id="arTheme" type="button"><span id="arThemeLabel">Light</span></button>
          <a class="ar-btn" href="${withBase("/blog/#substack")}"><span>Substack</span></a>
          <a class="ar-btn primary" href="/contact/#connect"><span>Connect</span></a>
        </div>
      </div>
      <nav class="ar-fkeys" aria-label="Portfolio shortcuts">
        ${fkeys().map((f) => `<a class="ar-fkey" href="${withBase(f[2])}"><b>${f[0]}</b>${f[1]}</a>`).join("")}
      </nav>
      ${isLocal && (page === "library" || page === "write") ? '<span class="ar-local-badge">LOCAL — GATE DISABLED</span>' : ""}
    `;

    doc.body.insertBefore(shell, doc.body.firstChild);
    doc.body.classList.add("ar-shell-ready", `ar-page-${page}`);
    if (isL3) doc.body.classList.add("ar-l3-page");
  }

  let searchIndex = [];
  let active = -1;
  let visible = [];

  function score(item, query) {
    const q = query.toLowerCase();
    const hay = [item.code, item.title, item.desc].concat(item.keywords || []).join(" ").toLowerCase();
    if (!q) return 0;
    if (String(item.code).toLowerCase() === q) return 100;
    if (String(item.title).toLowerCase().includes(q)) return 80;
    if ((item.keywords || []).some((k) => String(k).toLowerCase() === q)) return 70;
    if (hay.includes(q)) return 50;
    const parts = q.split(/\s+/).filter(Boolean);
    return parts.filter((w) => hay.includes(w)).length * 10;
  }

  function results(q) {
    return searchIndex
      .map((item) => ({ item, s: score(item, q) }))
      .filter((r) => r.s > 0)
      .sort((a, b) => b.s - a.s)
      .slice(0, 8)
      .map((r) => r.item);
  }

  function renderResults(items, q) {
    const box = doc.getElementById("arResults");
    if (!box) return;
    visible = items;
    active = items.length ? 0 : -1;
    if (!q) {
      box.hidden = true;
      box.innerHTML = "";
      return;
    }
    box.hidden = false;
    if (!items.length) {
      box.innerHTML = `<div class="ar-empty">No match. Try EXP, BLOG, SUBSTACK, STUDY, QBANK or CONTACT.</div>`;
      return;
    }
    box.innerHTML = items.map((item, i) => `
      <button class="ar-result ${i === active ? "is-active" : ""}" type="button" data-i="${i}">
        <span class="ar-result-code">${esc(item.code)}</span>
        <span><strong>${esc(item.title)}</strong><small>${esc(item.desc || "")}</small></span>
        <em>&lt;GO&gt;</em>
      </button>
    `).join("");
  }

  function highlight() {
    doc.querySelectorAll(".ar-result").forEach((el, i) => {
      el.classList.toggle("is-active", i === active);
    });
  }

  function go(href) {
    if (!href) return;
    location.href = withBase(href);
  }

  function handle(raw) {
    const c = norm(raw);
    if (!c) return;

    if (c === "DARK") return writeTheme("dark");
    if (c === "LIGHT") return writeTheme("light");
    if (c === "THEME" || c === "TOGGLE") return toggleTheme();

    if (commands[c]) return go(commands[c]);

    const found = results(raw);
    if (found.length === 1) return go(found[0].href);
    renderResults(found, raw);
  }

  function initSearch() {
    const form = doc.getElementById("arSearch");
    const input = doc.getElementById("arSearchInput");
    const box = doc.getElementById("arResults");
    if (!form || !input || !box) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!box.hidden && active >= 0 && visible[active]) go(visible[active].href);
      else handle(input.value);
    });

    input.addEventListener("input", () => {
      const q = input.value.trim();
      renderResults(q ? results(q) : [], q);
    });

    input.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        box.hidden = true;
        input.blur();
      }
      if (e.key === "ArrowDown") {
        e.preventDefault();
        if (!visible.length) return;
        active = Math.min(active + 1, visible.length - 1);
        highlight();
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        if (!visible.length) return;
        active = Math.max(active - 1, 0);
        highlight();
      }
    });

    box.addEventListener("click", (e) => {
      const btn = e.target.closest(".ar-result");
      if (!btn) return;
      const item = visible[Number(btn.getAttribute("data-i"))];
      if (item) go(item.href);
    });

    fetch(withBase("/search-index.json"), { credentials: "same-origin" })
      .then((r) => r.ok ? r.json() : [])
      .then((json) => { searchIndex = Array.isArray(json) ? json : []; })
      .catch(() => { searchIndex = []; });
  }

  function initClock() {
    const clock = doc.getElementById("arClock");
    if (!clock) return;
    const fmt = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
      timeZone: "Asia/Kolkata"
    });
    const tick = () => { clock.textContent = fmt.format(new Date()) + " IST"; };
    tick();
    setInterval(tick, 1000);
  }

  function initKeyboard() {
    const sectionMap = ["des", "exp", "proj", "cert", "tools", "blog", "substack", "contact"];

    doc.addEventListener("keydown", (e) => {
      const tag = e.target && e.target.tagName ? e.target.tagName.toLowerCase() : "";
      if (tag === "input" || tag === "textarea" || tag === "select") return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.key === "/") {
        e.preventDefault();
        const input = doc.getElementById("arSearchInput");
        if (input) input.focus();
      }

      if (e.key.toLowerCase() === "t") {
        toggleTheme();
      }

      if (/^[1-8]$/.test(e.key)) {
        const id = sectionMap[Number(e.key) - 1];
        if (id === "blog") return go("/blog/");
        if (id === "substack") return go("/blog/#substack");
        if (id === "contact") return go("/contact/");
        return go("/#" + id);
      }
    });
  }

  function init() {
    const theme = readTheme();
    writeTheme(theme);
    renderShell();
    doc.getElementById("arTheme")?.addEventListener("click", toggleTheme);
    initClock();
    initSearch();
    initKeyboard();
  }

  if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", init);
  else init();
})();
