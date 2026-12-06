const html = document.documentElement;

function currentTheme(): "dark" | "light" {
  return html.getAttribute("data-theme") === "light" ? "light" : "dark";
}

function applyTheme(theme: "dark" | "light"): void {
  html.setAttribute("data-theme", theme);
  const label = document.querySelector<HTMLElement>("#themeLabel");
  if (label) label.textContent = theme === "dark" ? "Light" : "Dark";

  try {
    localStorage.setItem("ar-theme", theme);
    localStorage.setItem("theme", theme);
    localStorage.setItem("studyhub-theme", theme);
    localStorage.setItem("cca_theme", theme);
  } catch {
    // The visible theme still changes if storage is unavailable.
  }
}

function toggleTheme(): void {
  applyTheme(currentTheme() === "dark" ? "light" : "dark");
}

function initClock(): void {
  const clock = document.querySelector<HTMLTimeElement>("#clock");
  if (!clock) return;

  const formatter = new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
    timeZone: "Asia/Kolkata"
  });

  const tick = (): void => {
    clock.textContent = `${formatter.format(new Date())} IST`;
  };

  tick();
  window.setInterval(tick, 1_000);
}

function initKeyboard(): void {
  document.addEventListener("keydown", (event) => {
    const target = event.target as HTMLElement | null;
    const tag = target?.tagName.toLowerCase();

    if (tag === "input" || tag === "textarea" || tag === "select" || target?.isContentEditable) {
      return;
    }

    if (event.metaKey || event.ctrlKey || event.altKey) return;

    if (event.key === "/") {
      event.preventDefault();
      document.querySelector<HTMLInputElement>("#tsearchInput")?.focus();
      return;
    }

    if (event.key.toLowerCase() === "t") {
      event.preventDefault();
      toggleTheme();
      return;
    }

    if (/^[1-8]$/.test(event.key)) {
      const index = Number(event.key) - 1;
      const link = document.querySelectorAll<HTMLAnchorElement>(".fkeys .fkey")[index];
      if (link) {
        event.preventDefault();
        link.click();
      }
    }
  });
}

function initReveal(): void {
  const elements = [...document.querySelectorAll<HTMLElement>(".reveal")];

  if (!("IntersectionObserver" in window)) {
    elements.forEach((element) => element.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        (entry.target as HTMLElement).classList.add("visible");
        observer.unobserve(entry.target);
      });
    },
    {
      rootMargin: "0px 0px -40px",
      threshold: 0.05
    }
  );

  elements.forEach((element) => observer.observe(element));
}

function initSectionHighlight(): void {
  const sections = [...document.querySelectorAll<HTMLElement>("section[id]")];
  if (!sections.length || !("IntersectionObserver" in window)) return;

  const links = [...document.querySelectorAll<HTMLAnchorElement>(".fkeys .fkey")];

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

      if (!visible) return;

      const id = (visible.target as HTMLElement).id;
      links.forEach((link) => {
        let linkId = "";

        try {
          linkId = new URL(link.href, location.href).hash.replace(/^#/, "").split("?")[0];
        } catch {
          linkId = "";
        }

        if (linkId === id) link.setAttribute("aria-current", "page");
        else if (link.getAttribute("href")?.includes("#")) link.removeAttribute("aria-current");
      });
    },
    {
      rootMargin: "-20% 0px -65% 0px",
      threshold: [0, 0.1, 0.3]
    }
  );

  sections.forEach((section) => observer.observe(section));
}

function initLocalBadges(): void {
  const local =
    location.hostname === "localhost" ||
    location.hostname === "127.0.0.1" ||
    location.hostname.endsWith(".local");

  if (!local) return;

  document.querySelectorAll<HTMLElement>("[data-local-only]").forEach((badge) => {
    badge.hidden = false;
  });
}

applyTheme(currentTheme());
document.querySelector<HTMLButtonElement>("#themeToggle")?.addEventListener("click", toggleTheme);

initClock();
initKeyboard();
initReveal();
initSectionHighlight();
initLocalBadges();
