#!/usr/bin/env node
/**
 * AEO Readiness Audit — Phase 1 SEO/AEO patch.
 *
 * Scores each prerendered HTML file in dist/ on AEO/SEO readiness:
 *  - title length, description length, H1 presence
 *  - canonical self-reference
 *  - JSON-LD parse + required types (WebPage / FAQPage / BreadcrumbList / LocalBusiness)
 *  - body word count, FAQ count, internal link count
 *  - destination knowledge block presence
 *
 * Writes audits/aeo-readiness.csv with per-URL 0-100 score.
 *
 * Usage:  bun run build && node scripts/audit-aeo-readiness.mjs
 *      or: bunx tsx scripts/audit-aeo-readiness.mjs   (no build args needed)
 */

import { readdirSync, readFileSync, statSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join, relative } from "node:path";

const DIST = "dist";
const OUT_DIR = "audits";
const OUT_FILE = join(OUT_DIR, "aeo-readiness.csv");

if (!existsSync(DIST)) {
  console.error(`[audit-aeo] ${DIST}/ not found. Run \`bun run build\` first.`);
  process.exit(1);
}
if (!existsSync(OUT_DIR)) mkdirSync(OUT_DIR, { recursive: true });

const htmlFiles = [];
walk(DIST, (p) => p.endsWith(".html") && htmlFiles.push(p));

const rows = [
  ["url", "score", "title_len", "desc_len", "h1_count", "canonical_ok", "schemas", "word_count", "faq_count", "internal_links", "has_knowledge_block", "notes"],
];

for (const file of htmlFiles) {
  const html = readFileSync(file, "utf8");
  const urlPath = "/" + relative(DIST, file).replace(/index\.html$/, "").replace(/\\/g, "/").replace(/\/$/, "");
  const url = urlPath === "/" || urlPath === "" ? "/" : urlPath;

  const title = match(html, /<title>([^<]*)<\/title>/i) || "";
  const desc = matchAttr(html, /<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i) || "";
  const canonical = matchAttr(html, /<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']*)["']/i) || "";
  const h1Count = (html.match(/<h1\b/gi) || []).length;
  const canonicalOk = canonical.endsWith(url) || canonical.endsWith(url + "/") || canonical === `https://cabschennai.in${url}`;

  // JSON-LD types
  const schemas = new Set();
  for (const m of html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      const obj = JSON.parse(m[1].trim());
      collectTypes(obj, schemas);
    } catch {
      schemas.add("PARSE_ERROR");
    }
  }

  // Body word count (strip tags)
  const bodyMatch = match(html, /<body[\s\S]*?>([\s\S]*?)<\/body>/i) || "";
  const text = bodyMatch.replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<style[\s\S]*?<\/style>/gi, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  const words = text ? text.split(/\s+/).length : 0;

  const faqCount = (html.match(/<AccordionTrigger|accordion-trigger|<dt\b/gi) || []).length
    + (html.match(/"@type"\s*:\s*"Question"/g) || []).length;
  const internalLinks = (html.match(/href=["']\/[^"'#]+["']/gi) || []).length;
  const hasKnowledgeBlock = /destination-quick-facts|Quick Travel Facts/i.test(html);

  // Score 0-100
  let score = 0;
  const notes = [];

  if (title.length > 0 && title.length <= 60) score += 12;
  else notes.push(`title_len=${title.length}`);

  if (desc.length >= 80 && desc.length <= 160) score += 12;
  else notes.push(`desc_len=${desc.length}`);

  if (h1Count === 1) score += 10;
  else notes.push(`h1_count=${h1Count}`);

  if (canonicalOk) score += 10;
  else notes.push("canonical_drift");

  if (schemas.has("WebPage") || schemas.has("WebSite")) score += 8;
  if (schemas.has("LocalBusiness") || schemas.has("TaxiService") || schemas.has("Organization")) score += 8;
  if (schemas.has("BreadcrumbList")) score += 6;
  if (schemas.has("FAQPage")) score += 6;
  if (schemas.has("Service")) score += 4;
  if (schemas.has("PARSE_ERROR")) { score -= 15; notes.push("jsonld_parse_error"); }

  if (words >= 800) score += 10;
  else if (words >= 400) score += 6;
  else notes.push(`thin_content_${words}w`);

  if (faqCount >= 8) score += 8;
  else if (faqCount >= 4) score += 5;
  else notes.push(`faq_count=${faqCount}`);

  if (internalLinks >= 20) score += 6;
  else if (internalLinks >= 10) score += 4;
  else notes.push(`few_internal_links_${internalLinks}`);

  if (hasKnowledgeBlock) score += 8;

  score = Math.max(0, Math.min(100, score));

  rows.push([
    url,
    String(score),
    String(title.length),
    String(desc.length),
    String(h1Count),
    canonicalOk ? "yes" : "no",
    [...schemas].sort().join("|"),
    String(words),
    String(faqCount),
    String(internalLinks),
    hasKnowledgeBlock ? "yes" : "no",
    notes.join(";"),
  ]);
}

const csv = rows.map((r) => r.map(csvEscape).join(",")).join("\n");
writeFileSync(OUT_FILE, csv);

const dataRows = rows.slice(1);
const avg = dataRows.length ? Math.round(dataRows.reduce((s, r) => s + Number(r[1]), 0) / dataRows.length) : 0;
const top = [...dataRows].sort((a, b) => Number(b[1]) - Number(a[1])).slice(0, 5);
const bottom = [...dataRows].sort((a, b) => Number(a[1]) - Number(b[1])).slice(0, 5);

console.log(`[audit-aeo] Scanned ${dataRows.length} URL(s). Avg score: ${avg}/100`);
console.log(`[audit-aeo] CSV: ${OUT_FILE}`);
console.log("\nTop 5:");
top.forEach((r) => console.log(`  ${r[1].padStart(3)}  ${r[0]}`));
console.log("\nBottom 5:");
bottom.forEach((r) => console.log(`  ${r[1].padStart(3)}  ${r[0]}  [${r[11]}]`));

// ---------- helpers ----------
function walk(dir, cb) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const s = statSync(p);
    if (s.isDirectory()) walk(p, cb);
    else cb(p);
  }
}
function match(s, re) { const m = s.match(re); return m ? m[1] : null; }
function matchAttr(s, re) { return match(s, re); }
function collectTypes(node, set) {
  if (!node || typeof node !== "object") return;
  if (Array.isArray(node)) { node.forEach((n) => collectTypes(n, set)); return; }
  const t = node["@type"];
  if (typeof t === "string") set.add(t);
  else if (Array.isArray(t)) t.forEach((x) => set.add(x));
  if (Array.isArray(node["@graph"])) node["@graph"].forEach((n) => collectTypes(n, set));
  for (const k of Object.keys(node)) {
    const v = node[k];
    if (v && typeof v === "object") collectTypes(v, set);
  }
}
function csvEscape(v) {
  if (v == null) return "";
  const s = String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}
