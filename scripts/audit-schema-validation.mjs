#!/usr/bin/env node
/**
 * Schema Validation Audit — Phase 1 SEO/AEO v3 (Section A).
 *
 * Walks every prerendered HTML file in dist/, extracts every JSON-LD block,
 * parses it, and reports:
 *   - invalid JSON (parse errors)
 *   - missing required fields per @type (Organization needs name+url, etc.)
 *   - duplicate @id values across nodes
 *   - @id references that point to non-existent nodes
 *
 * Output: audits/schema-validation.csv
 */
import { readFileSync, readdirSync, statSync, mkdirSync, existsSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const DIST = "dist";
const OUT = "audits/schema-validation.csv";

// Required fields per @type. Only enforced on TOP-LEVEL graph nodes that
// declare an @id — inline value-object references (e.g. provider:{@type:
// LocalBusiness,name}) and aggregate-only Offer nodes are skipped to avoid
// noise from intentional, valid patterns.
const REQUIRED_FIELDS = {
  Organization: ["name", "url"],
  LocalBusiness: ["name", "url", "address"],
  TaxiService: ["name"],
  WebSite: ["name", "url"],
  WebPage: ["name"],
  BreadcrumbList: ["itemListElement"],
  FAQPage: ["mainEntity"],
  Service: ["name"],
  Place: ["name"],
  ImageObject: ["url"],
  Review: ["author", "reviewRating"],
  AggregateRating: ["ratingValue"],
  Brand: ["name"],
  Offer: ["price", "priceCurrency"],
};

// Globally-declared @ids that legitimately appear inside multiple JSON-LD
// blocks across the page (static head graph + per-page injection). Duplicates
// of these are NOT a validation error — they're cross-references.
const GLOBAL_GRAPH_IDS = new Set([
  "https://cabschennai.in/#localbusiness",
  "https://cabschennai.in/#organization",
  "https://cabschennai.in/#brand",
  "https://cabschennai.in/#servicearea",
  "https://cabschennai.in/#reserveaction",
  "https://cabschennai.in/#website",
  "https://cabschennai.in/#webpage",
]);

function walk(dir, out = []) {
  if (!existsSync(dir)) return out;
  for (const entry of readdirSync(dir)) {
    const p = join(dir, entry);
    const s = statSync(p);
    if (s.isDirectory()) walk(p, out);
    else if (entry === "index.html") out.push(p);
  }
  return out;
}

function extractJsonLdBlocks(html) {
  const re = /<script\s+type=["']application\/ld\+json["']\s*>([\s\S]*?)<\/script>/gi;
  const out = [];
  let m;
  while ((m = re.exec(html))) out.push(m[1]);
  return out;
}

function collectIds(node, ids, types) {
  if (!node || typeof node !== "object") return;
  if (Array.isArray(node)) { node.forEach((n) => collectIds(n, ids, types)); return; }
  if (node["@id"]) ids.set(node["@id"], (ids.get(node["@id"]) || 0) + 1);
  if (node["@type"]) {
    const t = Array.isArray(node["@type"]) ? node["@type"][0] : node["@type"];
    types.push({ id: node["@id"], type: t, node });
  }
  for (const v of Object.values(node)) collectIds(v, ids, types);
}

function collectRefs(node, refs) {
  if (!node || typeof node !== "object") return;
  if (Array.isArray(node)) { node.forEach((n) => collectRefs(n, refs)); return; }
  if (node["@id"] && Object.keys(node).length === 1) refs.push(node["@id"]);
  for (const v of Object.values(node)) collectRefs(v, refs);
}

function auditFile(path) {
  const html = readFileSync(path, "utf8");
  const issues = [];
  const blocks = extractJsonLdBlocks(html);
  const ids = new Map();
  const types = [];
  const refs = [];
  for (const block of blocks) {
    try {
      const parsed = JSON.parse(block);
      collectIds(parsed, ids, types);
      collectRefs(parsed, refs);
    } catch (e) {
      issues.push({ kind: "invalid-json", detail: e.message.slice(0, 80) });
    }
  }
  for (const [id, count] of ids) {
    if (count > 1 && !GLOBAL_GRAPH_IDS.has(id)) issues.push({ kind: "duplicate-id", detail: id });
  }
  for (const r of refs) {
    // Cross-block @id refs to the global graph (defined in index.html
    // static head) are valid even though we don't see the declaration
    // inside per-page injected blocks.
    if (!ids.has(r) && !GLOBAL_GRAPH_IDS.has(r)) issues.push({ kind: "broken-ref", detail: r });
  }
  for (const t of types) {
    const req = REQUIRED_FIELDS[t.type];
    if (!req) continue;
    // Only enforce required fields on top-level nodes with an @id.
    // Inline value-object refs (provider:{@type:LocalBusiness,name}) are
    // intentional shortcuts and should not trigger missing-field noise.
    if (!t.id) continue;
    // Skip Offer nodes that use AggregateOffer-style lowPrice/highPrice
    // instead of single price+priceCurrency.
    if (t.type === "Offer" && ("lowPrice" in t.node || "priceSpecification" in t.node)) continue;
    for (const f of req) {
      if (!(f in t.node)) issues.push({ kind: "missing-field", detail: `${t.type}.${f} (@id=${t.id})` });
    }
  }
  return issues;
}

function main() {
  const files = walk(DIST);
  if (!files.length) {
    console.warn(`[schema-validation] no HTML in ${DIST}/ — run \`bun run build\` first`);
    return;
  }
  mkdirSync("audits", { recursive: true });
  const rows = [["url", "issue_kind", "detail"]];
  let totalIssues = 0;
  for (const f of files) {
    const url = "/" + f.replace(/^dist\/?/, "").replace(/index\.html$/, "");
    const issues = auditFile(f);
    totalIssues += issues.length;
    if (!issues.length) rows.push([url, "ok", ""]);
    for (const i of issues) rows.push([url, i.kind, i.detail]);
  }
  writeFileSync(OUT, rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n"));
  console.log(`[schema-validation] ${files.length} URLs · ${totalIssues} issue(s) → ${OUT}`);
}

main();
