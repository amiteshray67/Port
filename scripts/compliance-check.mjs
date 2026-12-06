#!/usr/bin/env node
// Blocks the build on credential overclaims, removed personal data and
// anything that reads as a securities recommendation.
//
// Scope:
//   STRICT  -> src/content, src/data, src/pages, src/components, src/layouts
//   PUBLIC  -> public/**/*.html  (legacy apps), excluding vendor bundles
//
// Run: npm run check:compliance

import { readdir, readFile, stat } from "node:fs/promises";
import { join, extname, relative, sep } from "node:path";

const ROOT = process.cwd();

const STRICT_DIRS = [
  "src/content",
  "src/data",
  "src/pages",
  "src/components",
  "src/layouts"
];

const PUBLIC_DIR = "public";

// Directories and filename patterns that are data or vendor code, not copy.
const EXCLUDED_DIRS = [
  "node_modules",
  ".git",
  "dist",
  ".astro",
  join("public", "library", "pdfs"),
  join("public", "studyhub", "assets"),
  join("public", "studyhub", "cfa-l3", "assets"),
  join("public", "uploads"),
  join("public", "_preview")
];

const EXCLUDED_FILE = /\.min\.(js|css)$/i;

// Shared rules. Each entry: [regex, human explanation].
const CORE_RULES = [
  [/\bCFA\s*L2\b/i, "Use \"Passed Level II of the CFA Program\", never \"CFA L2\"."],
  [/\bCFA\s*Level\s*2\s*cleared\b/i, "Use \"Passed Level II of the CFA Program\"."],
  [/\bLevel\s*2\s*cleared\b/i, "Use \"Passed Level II of the CFA Program\"."],
  [/\bCFA\s*Level\s*(2|II)\s*designation\b/i, "There is no Level II designation."],
  [/\bdesignations?\b/i, "The word \"designation\" is banned sitewide; use \"credential\"."],
  [/\bhumble learner\b/i, "Removed from the brand voice."],
  [/\bjust a learner\b/i, "Removed from the brand voice."],
  [/\bon a journey\b/i, "Removed from the brand voice."],
  [/\btarget price\b/i, "No price targets may be published."],
  [/\bprice target\b/i, "No price targets may be published."],
  [/\bfair value of\s*(rs\.?|inr|₹)?\s?[\d,]+/i, "No published fair value for a listed security."],
  [/14[,.]?179/, "The MSIL target price must not appear anywhere."],
  [/\bMSIL\b/, "Remove the Maruti Suzuki ticker reference."],
  [/\bMaruti\b/i, "The Maruti write-up is withdrawn from the public site."],
  [/\b(buy|sell|hold|accumulate|outperform|underperform)\s+rating\b/i, "No ratings on listed securities."],
  [/\b(we|i)\s+(recommend|advise)\s+(buying|selling|holding)\b/i, "No recommendations."],
  [/\brated\s+(a\s+)?(buy|sell|outperform|underperform)\b/i, "No ratings on listed securities."],
  [/\b(book profits|accumulate)\s+(at|above|below)\b/i, "No entry or exit levels."],
  [/\bClass\s+(X|XII|10th|12th)\b/, "School results are removed from the site."],
  [/\bCGPA[:\s]*6\.22\b/, "The MBA CGPA is removed from the site."],
  [/\bCGPA[:\s]*9\.4\b/, "School results are removed from the site."],
  [/\bIdeas\s+Lab\b/i, "Ideas Lab is retired; those memos are blog posts."],
  [/BUILD IT\s*\d\s*\/\s*10/i, "Self-scored idea ratings are not published."]
];

// Applied only to first-party source, where we control every word.
const STRICT_ONLY_RULES = [
  [/\bCoursera\b/i, "The Coursera DCF row is removed from Credentials."]
];

function isExcluded(path) {
  const rel = relative(ROOT, path);
  if (EXCLUDED_FILE.test(rel)) return true;
  return EXCLUDED_DIRS.some((d) => rel === d || rel.startsWith(d + sep));
}

async function walk(dir, exts, out = []) {
  let entries;
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch {
    return out;
  }
  for (const entry of entries) {
    const full = join(dir, entry.name);
    if (isExcluded(full)) continue;
    if (entry.isDirectory()) {
      await walk(full, exts, out);
    } else if (exts.includes(extname(entry.name).toLowerCase())) {
      out.push(full);
    }
  }
  return out;
}

function lineOf(text, index) {
  return text.slice(0, index).split("\n").length;
}

function scan(text, rules, label, file, problems) {
  for (const [re, why] of rules) {
    const flags = re.flags.includes("g") ? re.flags : re.flags + "g";
    const global = new RegExp(re.source, flags);
    let m;
    while ((m = global.exec(text)) !== null) {
      problems.push(
        `${relative(ROOT, file)}:${lineOf(text, m.index)}  [${label}]  "${m[0].trim()}"  — ${why}`
      );
      if (problems.length > 200) return;
    }
  }
}

const problems = [];
let contentCount = 0;
let htmlCount = 0;

// 1. First-party source
for (const dir of STRICT_DIRS) {
  const files = await walk(join(ROOT, dir), [".md", ".mdx", ".ts", ".astro"]);
  for (const file of files) {
    const text = await readFile(file, "utf8");
    // Skip drafts: they are never published and never built.
    if (/^\s*draft:\s*true\s*$/m.test(text)) continue;
    if (/^\s*noSecurityView:\s*false\s*$/m.test(text)) {
      problems.push(
        `${relative(ROOT, file)}  [FLAG]  noSecurityView is false — review before publishing.`
      );
    }
    scan(text, CORE_RULES, "CORE", file, problems);
    scan(text, STRICT_ONLY_RULES, "STRICT", file, problems);
    if (extname(file) === ".md") contentCount++;
  }
}

// 2. Legacy public HTML
const htmlFiles = await walk(join(ROOT, PUBLIC_DIR), [".html", ".htm"]);
for (const file of htmlFiles) {
  const info = await stat(file);
  // Guard against a stray multi-megabyte bundle renamed to .html
  if (info.size > 4_000_000) continue;
  const text = await readFile(file, "utf8");
  scan(text, CORE_RULES, "LEGACY", file, problems);
  htmlCount++;
}

if (problems.length) {
  console.error("\nCOMPLIANCE CHECK FAILED\n");
  for (const p of problems) console.error("  • " + p);
  console.error(
    `\n${problems.length} issue(s). Fix the copy, or add the file to EXCLUDED_DIRS ` +
      `only if it is vendor data rather than visible text.\n`
  );
  process.exit(1);
}

console.log(
  `Compliance check passed — ${contentCount} content files, ${htmlCount} public HTML files.`
);
