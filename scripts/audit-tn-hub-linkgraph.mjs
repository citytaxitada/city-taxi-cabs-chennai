#!/usr/bin/env node
/**
 * TN hub link-graph auditor.
 * Counts inbound internal links to each indexable Tamil Nadu district hub
 * (`/tamil-nadu/<district>`) across the codebase. Flags hubs with < 5
 * inbound links — those are at high risk of "Discovered – currently not
 * indexed" in Google Search Console.
 *
 * Run: node scripts/audit-tn-hub-linkgraph.mjs
 * Output: ./tn-hub-linkgraph.json
 */
import { readFileSync, writeFileSync } from "node:fs";
import { execSync } from "node:child_process";

const INDEXABLE = [
  "coimbatore", "madurai", "tiruchirappalli", "salem", "vellore",
  "tirunelveli", "erode", "tirupur", "thanjavur", "kanchipuram",
  "thiruvallur", "cuddalore", "dindigul", "kanniyakumari", "krishnagiri",
];

const MIN_INBOUND = 5;

const results = INDEXABLE.map((slug) => {
  const pattern = `/tamil-nadu/${slug}\\b`;
  let count = 0;
  let files = [];
  try {
    const out = execSync(
      `rg -l --type ts --type tsx --type js --type jsx '${pattern}' src/ 2>/dev/null || true`,
      { encoding: "utf8" }
    );
    files = out.trim().split("\n").filter(Boolean);
    // Count actual references (not just files)
    const refOut = execSync(
      `rg --type ts --type tsx '${pattern}' src/ -c 2>/dev/null || true`,
      { encoding: "utf8" }
    );
    count = refOut.trim().split("\n").filter(Boolean)
      .reduce((sum, line) => sum + parseInt(line.split(":").pop() || "0", 10), 0);
  } catch {}
  return {
    slug,
    inbound_link_count: count,
    source_files: files,
    status: count >= MIN_INBOUND ? "ok" : "weak",
  };
});

const summary = {
  generated_at: new Date().toISOString(),
  threshold: MIN_INBOUND,
  total_hubs: INDEXABLE.length,
  ok_count: results.filter((r) => r.status === "ok").length,
  weak_count: results.filter((r) => r.status === "weak").length,
  hubs: results,
};

writeFileSync("./tn-hub-linkgraph.json", JSON.stringify(summary, null, 2));
console.log(`✓ Audited ${INDEXABLE.length} hubs.`);
console.log(`  OK (>= ${MIN_INBOUND} inbound): ${summary.ok_count}`);
console.log(`  Weak (< ${MIN_INBOUND} inbound): ${summary.weak_count}`);
if (summary.weak_count > 0) {
  console.log("\nWeak hubs:");
  results.filter((r) => r.status === "weak")
    .forEach((r) => console.log(`  - ${r.slug} (${r.inbound_link_count} inbound)`));
}
console.log("\nReport written to: tn-hub-linkgraph.json");
