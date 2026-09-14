#!/usr/bin/env node
/**
 * Guard against re-introducing per-page AggregateRating / Review nodes.
 *
 * GSC was flagging "Review has multiple aggregate ratings" + "Invalid object
 * type for field <parent_node>" because page-level JSON-LD nodes carried
 * their own aggregateRating / review[] on top of the sitewide LocalBusiness
 * graph in index.html.
 *
 * Single source of truth = LocalBusiness in index.html. Any aggregateRating
 * or @type:"Review" found in src/pages, src/data, scripts or supabase
 * functions is a regression. index.html is intentionally allowed.
 */
import fs from "node:fs";
import path from "node:path";

const ROOTS = ["src/pages", "src/data", "src/components", "scripts", "supabase/functions"];
const ALLOWED = new Set(["index.html"]);

function walk(dir, acc = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, acc);
    else if (/\.(ts|tsx|js|mjs|html)$/.test(e.name)) acc.push(p);
  }
  return acc;
}

const rating = /aggregateRating\s*[:"]/;
const review = /"@type"\s*:\s*"Review"/;

const offenders = [];
for (const root of ROOTS) {
  if (!fs.existsSync(root)) continue;
  for (const f of walk(root)) {
    if (ALLOWED.has(path.basename(f))) continue;
    // Audit/validator scripts carry these tokens as detection patterns, not markup.
    if (/^(audit|validate)-/.test(path.basename(f)) && f.startsWith("scripts")) continue;
    const src = fs.readFileSync(f, "utf8");
    // Allow plain comments mentioning aggregateRating (e.g. "// removed aggregateRating")
    const hasRating = rating.test(src) &&
      !src.split("\n").every((l) => !rating.test(l) || /^\s*(\/\/|\*)/.test(l));
    const hasReview = review.test(src);
    if (hasRating || hasReview) offenders.push({ file: f, hasRating, hasReview });
  }
}

if (offenders.length) {
  console.error("[audit-schema-rating-duplication] regressions found:");
  for (const o of offenders) console.error(`  ${o.file}  rating=${o.hasRating}  review=${o.hasReview}`);
  process.exit(1);
}
console.log("[audit-schema-rating-duplication] OK — no per-page aggregateRating or Review nodes outside index.html");
