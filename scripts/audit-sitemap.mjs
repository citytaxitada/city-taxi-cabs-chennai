#!/usr/bin/env node
/**
 * Sitemap quality gate.
 * - Total indexable URLs across all sub-sitemaps must be <= MAX_URLS (150).
 * - No URL listed in NOINDEX_PATHS may appear in any sitemap.
 *
 * Run: node scripts/audit-sitemap.mjs
 */
import fs from "node:fs";
import path from "node:path";

const MAX_URLS = 150;
const NOINDEX_PATHS = [
  "/hotel-comparison",
  "/best-practices",
  "/data-deletion",
  "/sitemap",
  "/admin",
  "/auth",
  "/reports",
];

const SITEMAPS = [
  "public/sitemap-pages.xml",
  "public/sitemap-routes.xml",
  "public/sitemap-locations.xml",
];

const errors = [];
let total = 0;
const counts = {};

for (const file of SITEMAPS) {
  const abs = path.resolve(file);
  if (!fs.existsSync(abs)) {
    errors.push(`Missing sitemap: ${file}`);
    continue;
  }
  const xml = fs.readFileSync(abs, "utf8");
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  counts[file] = locs.length;
  total += locs.length;

  for (const url of locs) {
    const u = new URL(url);
    if (NOINDEX_PATHS.some((p) => u.pathname === p || u.pathname.startsWith(p + "/"))) {
      errors.push(`${file}: forbidden noindex path present -> ${url}`);
    }
  }
}

console.log("Sitemap audit");
console.log("-------------");
for (const [f, n] of Object.entries(counts)) console.log(`  ${f.padEnd(35)} ${n} URLs`);
console.log(`  ${"TOTAL".padEnd(35)} ${total} URLs (cap: ${MAX_URLS})`);
console.log("");

if (total > MAX_URLS) {
  errors.push(`Total ${total} exceeds cap of ${MAX_URLS}`);
}

if (errors.length) {
  console.error("FAIL:");
  for (const e of errors) console.error("  -", e);
  process.exit(1);
}
console.log("OK: sitemap within budget and clean of noindex paths.");
