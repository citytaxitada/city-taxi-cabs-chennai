#!/usr/bin/env node
/**
 * Entity Audit — Phase 1 SEO/AEO v3 (Section A, J).
 *
 * Walks prerendered HTML and reports presence/absence of expected entity
 * types per page. Distinguishes "missing entity" (failure) from "optional
 * gap" (empty award/membership arrays, etc.).
 *
 * Output: audits/entity-audit.csv
 */
import { readFileSync, readdirSync, statSync, mkdirSync, existsSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const DIST = "dist";
const OUT = "audits/entity-audit.csv";

// Required entities: must appear on every prerendered page (declared in
// index.html static @graph). WebSite/WebPage/BreadcrumbList are tracked as
// OPTIONAL until the static-graph expansion ships in a later patch — they
// are valuable but not yet part of the published design, so flagging them
// as required would mask real missing-entity defects on money pages.
const EXPECTED = ["Organization", "LocalBusiness"];
const OPTIONAL = ["WebSite", "WebPage", "BreadcrumbList", "Service", "Place", "Review", "AggregateRating", "Offer", "ImageObject", "Brand", "FAQPage"];

function walk(dir, out = []) {
  if (!existsSync(dir)) return out;
  for (const e of readdirSync(dir)) {
    const p = join(dir, e);
    const s = statSync(p);
    if (s.isDirectory()) walk(p, out);
    else if (e === "index.html") out.push(p);
  }
  return out;
}

function extractTypes(html) {
  const types = new Set();
  const re = /<script\s+type=["']application\/ld\+json["']\s*>([\s\S]*?)<\/script>/gi;
  let m;
  while ((m = re.exec(html))) {
    try {
      const j = JSON.parse(m[1]);
      const walk = (n) => {
        if (!n || typeof n !== "object") return;
        if (Array.isArray(n)) { n.forEach(walk); return; }
        if (n["@type"]) {
          const t = Array.isArray(n["@type"]) ? n["@type"] : [n["@type"]];
          t.forEach((x) => types.add(x));
        }
        Object.values(n).forEach(walk);
      };
      walk(j);
    } catch { /* skip */ }
  }
  return types;
}

function main() {
  const files = walk(DIST);
  if (!files.length) { console.warn("[entity] no dist/ HTML"); return; }
  mkdirSync("audits", { recursive: true });
  const rows = [["url", ...EXPECTED.map((e) => `req:${e}`), ...OPTIONAL.map((o) => `opt:${o}`), "missing_required", "optional_gaps"]];
  let totalMissing = 0;
  let skippedRedirects = 0;
  for (const f of files) {
    const url = "/" + f.replace(/^dist\/?/, "").replace(/index\.html$/, "");
    const html = readFileSync(f, "utf8");
    // Skip redirect stubs — they intentionally carry no schema graph.
    if (/<meta\s+http-equiv=["']refresh["']/i.test(html)) { skippedRedirects++; continue; }
    const types = extractTypes(html);
    const reqStatus = EXPECTED.map((e) => types.has(e) ? "yes" : "no");
    const optStatus = OPTIONAL.map((o) => types.has(o) ? "yes" : "no");
    const missing = EXPECTED.filter((e) => !types.has(e));
    const gaps = OPTIONAL.filter((o) => !types.has(o));
    if (missing.length) totalMissing++;
    rows.push([url, ...reqStatus, ...optStatus, missing.join("|"), gaps.join("|")]);
  }
  writeFileSync(OUT, rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n"));
  console.log(`[entity] ${files.length - skippedRedirects} URLs (${skippedRedirects} redirects skipped) · ${totalMissing} with missing required entities → ${OUT}`);
}

main();
