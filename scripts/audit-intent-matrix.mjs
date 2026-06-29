#!/usr/bin/env node
/**
 * Intent Matrix Audit — Phase 1 SEO/AEO v3 (Section A, B).
 *
 * Walks prerendered HTML for each money page declared in intentMap.ts and
 * verifies the H1 / opening paragraph reflects the declared intent. Flags
 * drift (e.g. /tariff drifting into transactional booking language).
 *
 * Heuristic: each money page's H1 must contain at least one keyword from
 * the declared `h1Hint`, and the meta description must contain the primary
 * query token.
 *
 * Output: audits/intent-matrix.csv
 */
import { readFileSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const DIST = "dist";
const OUT = "audits/intent-matrix.csv";

// Inline-loaded copy of intentMap (avoid TS import in mjs). Keep paths in
// sync with src/data/intentMap.ts.
const intentMap = [
  { path: "/airport-transfers", intent: "Transactional", h1Hint: "Chennai Airport Taxi", primaryQuery: "chennai airport taxi" },
  { path: "/corporate-cab-chennai", intent: "Commercial", h1Hint: "Corporate Cab Service Chennai", primaryQuery: "corporate cab chennai" },
  { path: "/one-way-cab-chennai", intent: "Transactional", h1Hint: "One Way Cab Chennai", primaryQuery: "one way" },
  { path: "/luxury-car-rental-chennai", intent: "Transactional", h1Hint: "Luxury Car Rental Chennai", primaryQuery: "luxury" },
  { path: "/wedding-car-hire-chennai", intent: "Transactional", h1Hint: "Wedding Car Hire Chennai", primaryQuery: "wedding" },
  { path: "/tariff", intent: "Commercial Investigation", h1Hint: "Cab Tariff Rates", primaryQuery: "fare" },
  { path: "/travel-guide", intent: "Informational", h1Hint: "Travel Guide", primaryQuery: "travel" },
  { path: "/faq", intent: "Informational", h1Hint: "Frequently Asked Questions", primaryQuery: "cancellation" },
  { path: "/blog", intent: "Informational", h1Hint: "Travel Blog", primaryQuery: "blog" },
];

function loadHtml(p) {
  const f = join(DIST, p.replace(/^\//, ""), "index.html");
  if (!existsSync(f)) return null;
  return readFileSync(f, "utf8");
}

// Strip <noscript>…</noscript> so we don't read the global fallback H1.
// Then return the LAST <h1> on the page — the prerender plugin injects
// the page-specific H1 below the static homepage hero, which is removed
// at runtime for non-/ paths but still present in the static HTML.
function extractH1(html) {
  const stripped = html.replace(/<noscript[\s\S]*?<\/noscript>/gi, "");
  const matches = [...stripped.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)];
  if (!matches.length) return "";
  const last = matches[matches.length - 1][1];
  return last.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

function extractMetaDesc(html) {
  const m = html.match(/<meta\s+name=["']description["']\s+content=["']([^"']+)/i);
  return m ? m[1] : "";
}

function tokensOf(s) {
  return s.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
}

function main() {
  mkdirSync("audits", { recursive: true });
  const rows = [["path", "intent", "h1", "h1_match", "primary_query_in_meta", "drift_flag"]];
  let drifts = 0;
  for (const entry of intentMap) {
    const html = loadHtml(entry.path);
    if (!html) { rows.push([entry.path, entry.intent, "MISSING", "no", "no", "missing-prerender"]); drifts++; continue; }
    const h1 = extractH1(html);
    const meta = extractMetaDesc(html);
    const h1Tok = new Set(tokensOf(h1));
    const hintTok = tokensOf(entry.h1Hint);
    const h1Match = hintTok.filter((t) => h1Tok.has(t)).length / hintTok.length;
    const metaMatch = tokensOf(entry.primaryQuery).every((t) => meta.toLowerCase().includes(t));
    const drift = h1Match < 0.4 || !metaMatch;
    if (drift) drifts++;
    rows.push([entry.path, entry.intent, h1.slice(0, 80), `${Math.round(h1Match * 100)}%`, metaMatch ? "yes" : "no", drift ? "DRIFT" : "ok"]);
  }
  writeFileSync(OUT, rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n"));
  console.log(`[intent-matrix] ${intentMap.length} money pages · ${drifts} drift → ${OUT}`);
}

main();
