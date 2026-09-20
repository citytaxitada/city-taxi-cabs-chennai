#!/usr/bin/env node
/**
 * Audit-All Umbrella — Phase 1 SEO/AEO v3 (Section A).
 *
 * Runs every audit script in sequence and prints a summary. Used as the
 * "Phase 2 gate" check before requesting indexing in GSC.
 */
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync } from "node:fs";

mkdirSync("audits", { recursive: true });

const SCRIPTS = [
  ["sitemap", "scripts/validate-sitemap.mjs"],
  ["sitemap-canonicals", "scripts/audit-sitemap-canonicals.mjs"],
  ["seo-uniqueness", "scripts/audit-seo-uniqueness.mjs"],
  ["aeo-readiness", "scripts/audit-aeo-readiness.mjs"],
  ["route-content", "scripts/audit-route-content.mjs"],
  ["schema-rating", "scripts/audit-schema-rating-duplication.mjs"],
  ["review-snippets", "scripts/audit-review-snippets.mjs"],
  ["tn-hub-linkgraph", "scripts/audit-tn-hub-linkgraph.mjs"],
  ["https", "scripts/audit-https.mjs"],
  ["indexation-priority", "scripts/audit-indexation-priority.mjs"],
  ["entity", "scripts/audit-entity.mjs"],
  ["intent-matrix", "scripts/audit-intent-matrix.mjs"],
  ["schema-validation", "scripts/audit-schema-validation.mjs"],
  ["snippet-length", "scripts/audit-snippet-length.mjs"],
  ["freshness", "scripts/audit-freshness.mjs"],
  ["search-performance-history", "scripts/audit-search-performance-history.mjs"],
  ["sri-city-content", "scripts/audit-sri-city-content.mjs"],
  ["cluster-fare-sync", "scripts/audit-cluster-fare-sync.mjs"],
  ["pondy-fact-sync", "scripts/audit-pondy-fact-sync.mjs"],
  ["pondy-commercial-facts", "scripts/audit-pondy-commercial-facts.mjs"],
  ["sri-city-nellore-facts", "scripts/audit-sri-city-nellore-facts.mjs"],
  ["ttd-facts", "scripts/audit-ttd-facts.mjs"],
  ["homepage-product-trust", "scripts/audit-homepage-product-trust.mjs"],
  ["reverse-routes-v1.0", "scripts/audit-reverse-routes.mjs"],
  ["locations-tn-v1.0", "scripts/audit-locations-tn.mjs"],
  ["knowledge-asset-v3.0", "scripts/audit-knowledge-asset.mjs"],
  ["tn-retired-slugs", "scripts/audit-tn-retired-slugs.mjs"],
  ["corridor-authority", "scripts/audit-corridor-authority.mjs"],


];

const results = [];
for (const [label, path] of SCRIPTS) {
  if (!existsSync(path)) { results.push({ label, status: "skip", note: "missing" }); continue; }
  const r = spawnSync("node", [path], { stdio: "inherit" });
  results.push({ label, status: r.status === 0 ? "ok" : "fail", note: r.status === 0 ? "" : `exit ${r.status}` });
}

console.log("\n========== AUDIT SUMMARY ==========");
for (const r of results) {
  const marker = r.status === "ok" ? "✓" : r.status === "skip" ? "○" : "✗";
  console.log(`${marker}  ${r.label.padEnd(28)} ${r.note}`);
}
const failed = results.filter((r) => r.status === "fail");
if (failed.length) {
  console.log(`\n${failed.length} audit(s) failed.`);
  process.exit(1);
}
console.log(`\nAll ${results.length} audits passed. Reports in audits/`);
