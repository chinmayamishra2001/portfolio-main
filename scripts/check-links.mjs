// Verifies every internal link, asset and #anchor in the static export (./out) resolves.
// Usage: npm run build && npm run check:links
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";

const OUT = path.resolve("out");
const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";

if (!existsSync(OUT)) {
  console.error("No ./out folder. Run `npm run build` first.");
  process.exit(1);
}

const htmlFiles = [];
(function walk(dir) {
  for (const f of readdirSync(dir)) {
    const p = path.join(dir, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (p.endsWith(".html")) htmlFiles.push(p);
  }
})(OUT);

const idsCache = new Map();
const idsOf = (file) => {
  if (!idsCache.has(file)) {
    const html = readFileSync(file, "utf8");
    idsCache.set(file, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  }
  return idsCache.get(file);
};

const resolveTarget = (urlPath) => {
  let p = decodeURIComponent(urlPath);
  if (BASE && p.startsWith(BASE)) p = p.slice(BASE.length) || "/";
  const candidates = [path.join(OUT, p), path.join(OUT, p, "index.html"), path.join(OUT, `${p}.html`)];
  return candidates.find((c) => existsSync(c) && statSync(c).isFile());
};

let checked = 0;
const external = new Set();
const problems = [];

for (const file of htmlFiles) {
  const html = readFileSync(file, "utf8");
  const rel = path.relative(OUT, file);
  for (const [, attr, value] of html.matchAll(/\s(href|src)="([^"]*)"/g)) {
    if (!value || value.startsWith("data:") || value.startsWith("javascript:")) continue;
    if (/^(mailto:|tel:)/.test(value)) {
      checked++;
      continue;
    }
    if (/^https?:\/\//.test(value)) {
      external.add(value.replace(/&amp;/g, "&"));
      continue;
    }
    checked++;
    const [urlPath, hash] = value.replace(/&amp;/g, "&").split("#");
    const target = urlPath ? resolveTarget(urlPath.split("?")[0]) : file;
    if (!target) {
      problems.push(`${rel}: ${attr}="${value}" → missing file`);
      continue;
    }
    if (hash && target.endsWith(".html") && !idsOf(target).has(hash)) {
      problems.push(`${rel}: ${attr}="${value}" → no element with id="${hash}"`);
    }
  }
}

console.log(`Checked ${checked} internal links/assets across ${htmlFiles.length} pages.`);
console.log(`External links (not fetched):\n  ${[...external].sort().join("\n  ")}`);
if (problems.length) {
  console.error(`\n${problems.length} problem(s):\n  ${problems.join("\n  ")}`);
  process.exit(1);
}
console.log("\nAll internal links resolve.");
