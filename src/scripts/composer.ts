type ComposerDraft = {
  title: string;
  body: string;
  savedAt: string;
};

const STORAGE_KEY = "ar-composer-draft";

const titleInput = document.querySelector<HTMLInputElement>("#composerTitle");
const source = document.querySelector<HTMLTextAreaElement>("#composerSource");
const preview = document.querySelector<HTMLElement>("#composerPreview");
const stats = document.querySelector<HTMLElement>("#composerStats");
const status = document.querySelector<HTMLElement>("#composerStatus");

const exportButton = document.querySelector<HTMLButtonElement>("#composerExport");
const copyButton = document.querySelector<HTMLButtonElement>("#composerCopy");
const clearButton = document.querySelector<HTMLButtonElement>("#composerClear");

const starter = `I keep coming back to one question:

What is the actual mechanism here?

## The observation

Write the concrete event, number or behaviour that made you investigate the subject.

## What I found

Explain the evidence and separate what is known from what is assumed.

## Why it matters

Connect the mechanism to finance, risk, operations or decision-making.

## What could prove this wrong

List the uncertainty, counterargument or missing evidence.

## Closing thought

End with the practical lesson rather than a prediction.`;

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character] ?? character);
}

function inlineMarkdown(value: string): string {
  return escapeHtml(value)
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>")
    .replace(
      /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g,
      '<a href="$2" target="_blank" rel="noopener">$1</a>'
    );
}

function markdownToHtml(markdown: string): string {
  const lines = markdown.replace(/\r\n?/g, "\n").split("\n");
  const output: string[] = [];
  let paragraph: string[] = [];
  let listType: "ul" | "ol" | null = null;
  let inCode = false;
  let codeLines: string[] = [];

  const flushParagraph = (): void => {
    if (!paragraph.length) return;
    output.push(`<p>${inlineMarkdown(paragraph.join(" "))}</p>`);
    paragraph = [];
  };

  const closeList = (): void => {
    if (!listType) return;
    output.push(`</${listType}>`);
    listType = null;
  };

  const flushCode = (): void => {
    output.push(`<pre><code>${escapeHtml(codeLines.join("\n"))}</code></pre>`);
    codeLines = [];
  };

  for (const line of lines) {
    if (line.trim().startsWith("```")) {
      flushParagraph();
      closeList();

      if (inCode) flushCode();
      inCode = !inCode;
      continue;
    }

    if (inCode) {
      codeLines.push(line);
      continue;
    }

    if (!line.trim()) {
      flushParagraph();
      closeList();
      continue;
    }

    const heading = line.match(/^(#{1,3})\s+(.+)$/);
    if (heading) {
      flushParagraph();
      closeList();
      const level = heading[1].length;
      output.push(`<h${level}>${inlineMarkdown(heading[2])}</h${level}>`);
      continue;
    }

    const quote = line.match(/^>\s?(.*)$/);
    if (quote) {
      flushParagraph();
      closeList();
      output.push(`<blockquote>${inlineMarkdown(quote[1])}</blockquote>`);
      continue;
    }

    const unordered = line.match(/^[-*]\s+(.+)$/);
    if (unordered) {
      flushParagraph();
      if (listType !== "ul") {
        closeList();
        output.push("<ul>");
        listType = "ul";
      }
      output.push(`<li>${inlineMarkdown(unordered[1])}</li>`);
      continue;
    }

    const ordered = line.match(/^\d+\.\s+(.+)$/);
    if (ordered) {
      flushParagraph();
      if (listType !== "ol") {
        closeList();
        output.push("<ol>");
        listType = "ol";
      }
      output.push(`<li>${inlineMarkdown(ordered[1])}</li>`);
      continue;
    }

    paragraph.push(line.trim());
  }

  if (inCode) flushCode();
  flushParagraph();
  closeList();

  return output.join("\n");
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80) || "untitled-note";
}

function yamlString(value: string): string {
  return `"${value.replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`;
}

function documentMarkdown(): string {
  const title = titleInput?.value.trim() || "Untitled finance note";
  const body = source?.value.trim() || "";
  const today = new Date().toISOString().slice(0, 10);

  return `---
title: ${yamlString(title)}
description: ${yamlString("A finance note by Amitesh Ray.")}
pubDate: ${today}
category: Finance
tags: []
draft: true
noSecurityView: true
---

${body}
`;
}

function documentHtml(): string {
  const title = titleInput?.value.trim() || "Untitled finance note";
  const body = source?.value || "";
  return `<h1>${escapeHtml(title)}</h1>\n${markdownToHtml(body)}`;
}

function setStatus(message: string): void {
  if (!status) return;
  status.textContent = message;
}

function update(): void {
  const body = source?.value || "";
  const words = body.trim()
    ? body.trim().split(/\s+/).filter(Boolean).length
    : 0;
  const minutes = Math.max(1, Math.ceil(words / 220));

  if (preview) {
    const title = titleInput?.value.trim() || "Untitled finance note";
    preview.innerHTML = `<h1>${escapeHtml(title)}</h1>${markdownToHtml(body)}`;
  }

  if (stats) stats.textContent = `${words} words · ${words ? minutes : 0} min`;
}

function save(): void {
  if (!source || !titleInput) return;

  const draft: ComposerDraft = {
    title: titleInput.value,
    body: source.value,
    savedAt: new Date().toISOString()
  };

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
    setStatus(`Saved ${new Date().toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit"
    })}`);
  } catch {
    setStatus("Local save unavailable");
  }
}

function restore(): void {
  if (!source || !titleInput) return;

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      source.value = starter;
      update();
      save();
      return;
    }

    const draft = JSON.parse(raw) as Partial<ComposerDraft>;
    titleInput.value = typeof draft.title === "string"
      ? draft.title
      : "Untitled finance note";
    source.value = typeof draft.body === "string"
      ? draft.body
      : starter;

    setStatus("Local draft restored");
  } catch {
    source.value = starter;
    setStatus("Started a new draft");
  }

  update();
}

function exportFile(): void {
  save();

  const title = titleInput?.value.trim() || "Untitled finance note";
  const blob = new Blob([documentMarkdown()], {
    type: "text/markdown;charset=utf-8"
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = `${slugify(title)}.md`;
  link.click();

  window.setTimeout(() => URL.revokeObjectURL(url), 1_000);
  setStatus("Markdown exported");
}

async function copyForSubstack(): Promise<void> {
  const plain = `${titleInput?.value.trim() || "Untitled finance note"}\n\n${source?.value || ""}`;
  const html = documentHtml();

  try {
    if ("ClipboardItem" in window && navigator.clipboard?.write) {
      const item = new ClipboardItem({
        "text/plain": new Blob([plain], { type: "text/plain" }),
        "text/html": new Blob([html], { type: "text/html" })
      });

      await navigator.clipboard.write([item]);
    } else {
      await navigator.clipboard.writeText(plain);
    }

    setStatus("Copied for Substack");
  } catch {
    const temporary = document.createElement("textarea");
    temporary.value = plain;
    temporary.style.position = "fixed";
    temporary.style.opacity = "0";
    document.body.appendChild(temporary);
    temporary.select();
    document.execCommand("copy");
    temporary.remove();
    setStatus("Copied as plain text");
  }
}

function clearDraft(): void {
  const confirmed = window.confirm(
    "Clear the local writing draft? Export it first if you may need it later."
  );
  if (!confirmed || !source || !titleInput) return;

  titleInput.value = "Untitled finance note";
  source.value = "";
  localStorage.removeItem(STORAGE_KEY);
  update();
  setStatus("Draft cleared");
  source.focus();
}

let saveTimer = 0;

function scheduleSave(): void {
  update();
  window.clearTimeout(saveTimer);
  saveTimer = window.setTimeout(save, 350);
}

source?.addEventListener("input", scheduleSave);
titleInput?.addEventListener("input", scheduleSave);
exportButton?.addEventListener("click", exportFile);
copyButton?.addEventListener("click", copyForSubstack);
clearButton?.addEventListener("click", clearDraft);

document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "s") {
    event.preventDefault();
    exportFile();
  }
});

restore();

export {};
