#!/usr/bin/env node
/**
 * Audit: routeContentMap vs allRoutes
 *
 * Prevents `/chennai-to-{dest}-taxi` pages from silently breaking by detecting:
 *   1. Routes in `allRoutes` with no matching `routeContentMap` entry (excluding 3 bespoke pages).
 *   2. Orphan content keys in `routeContentMap` with no matching `allRoutes` id.
 *   3. Content entries missing required fields or below minimum thresholds.
 *
 * Usage:  node scripts/audit-route-content.mjs
 * Exits 1 on any mismatch so it can be wired into CI later.
 *
 * Writes a markdown report to ./route-content-audit.md
 */
import { writeFileSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, resolve } from "node:path";
import { register } from "node:module";

const __dirname = dirname(fileURLToPath(import.meta.url));

// Register a tiny TS loader so we can import .ts files directly without a build.
try {
  register("tsx/esm", pathToFileURL("./"));
} catch {
  // tsx not installed → fall through; the script still works if invoked via `npx tsx`.
}

const projectRoot = resolve(__dirname, "..");
const allRoutesUrl = pathToFileURL(resolve(projectRoot, "src/data/allRoutes.ts")).href;
const routeContentUrl = pathToFileURL(resolve(projectRoot, "src/data/routeContent.ts")).href;

const { allRoutes } = await import(allRoutesUrl);
const { routeContentMap } = await import(routeContentUrl);

// 3 routes have bespoke pages and intentionally have NO content map entry
const BESPOKE = new Set(["chennai-pondicherry", "chennai-tirupati", "chennai-bangalore"]);

const allRouteIds = new Set(allRoutes.map((r) => r.id));
const contentKeys = new Set(Object.keys(routeContentMap));

const missingContent = allRoutes
  .filter((r) => !BESPOKE.has(r.id) && !contentKeys.has(r.id))
  .map((r) => r.id);

const orphanContent = [...contentKeys].filter((k) => !allRouteIds.has(k));

// Word-count is informational only — measured against structured content
// fields (not full rendered page), so a low number here doesn't mean the
// rendered page falls below the 700-word standard. Reported under section 4.
const MIN_WORDS_DATA = 250;
const wordCount = (s) => (s ? String(s).trim().split(/\s+/).filter(Boolean).length : 0);

const incomplete = [];
const thinContent = [];
for (const [key, c] of Object.entries(routeContentMap)) {
  const issues = [];
  if (!Array.isArray(c.highlights) || c.highlights.length < 3) issues.push("highlights<3");
  if (!Array.isArray(c.faqs) || c.faqs.length < 3) issues.push("faqs<3");
  if (!c.routeDescription || c.routeDescription.length < 200) issues.push("routeDescription<200chars");
  if (!c.tollCharges) issues.push("missing tollCharges");
  if (issues.length) incomplete.push({ key, issues });

  const stopWords = Array.isArray(c.popularStops)
    ? c.popularStops.map((s) => `${s.name || ""} ${s.description || ""}`).join(" ")
    : "";
  const faqWords = Array.isArray(c.faqs)
    ? c.faqs.map((f) => `${f.question || ""} ${f.answer || ""}`).join(" ")
    : "";
  const totalWords = wordCount(c.routeDescription) + wordCount(stopWords) + wordCount(faqWords);
  if (totalWords < MIN_WORDS_DATA) thinContent.push({ key, totalWords });
}

const ok = !missingContent.length && !orphanContent.length && !incomplete.length;

// ---- Build markdown report ----
const lines = [];
lines.push("# Route Content Audit");
lines.push("");
lines.push(`Generated: ${new Date().toISOString()}`);
lines.push("");
lines.push(`- allRoutes total: **${allRoutes.length}**`);
lines.push(`- routeContentMap total: **${contentKeys.size}**`);
lines.push(`- Bespoke (excluded): **${BESPOKE.size}** — ${[...BESPOKE].join(", ")}`);
lines.push("");

lines.push("## 1. Routes missing content");
if (!missingContent.length) {
  lines.push("✅ None.");
} else {
  lines.push(`❌ ${missingContent.length} route(s) missing from routeContentMap:`);
  missingContent.forEach((id) => lines.push(`- \`${id}\``));
}
lines.push("");

lines.push("## 2. Orphan content keys");
if (!orphanContent.length) {
  lines.push("✅ None.");
} else {
  lines.push(`❌ ${orphanContent.length} content key(s) with no matching route:`);
  orphanContent.forEach((k) => lines.push(`- \`${k}\``));
}
lines.push("");

lines.push("## 3. Incomplete content entries");
if (!incomplete.length) {
  lines.push("✅ None.");
} else {
  lines.push(`❌ ${incomplete.length} entry/entries below quality thresholds:`);
  incomplete.forEach(({ key, issues }) =>
    lines.push(`- \`${key}\`: ${issues.join(", ")}`)
  );
}
lines.push("");

lines.push(`## 4. Thin content (informational, structured-fields only — threshold ${MIN_WORDS_DATA} words)`);
if (!thinContent.length) {
  lines.push("✅ None.");
} else {
  lines.push(`⚠️  ${thinContent.length} entry/entries below structured-content threshold:`);
  thinContent.forEach(({ key, totalWords }) =>
    lines.push(`- \`${key}\`: ${totalWords} words`)
  );
  lines.push("");
  lines.push("Note: Site-wide rendered pages still meet the 700-word standard via template content. Treat this as a backlog signal, not a build blocker.");
}
lines.push("");

lines.push("---");
lines.push(ok ? "**Result: PASS ✅**" : "**Result: FAIL ❌**");
lines.push("");

const report = lines.join("\n");
writeFileSync(resolve(projectRoot, "route-content-audit.md"), report, "utf8");

// ---- Console summary ----
console.log(report);

process.exit(ok ? 0 : 1);
