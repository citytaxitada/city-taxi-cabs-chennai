#!/usr/bin/env node
/**
 * Review Snippet Policy Guard.
 *
 * POLICY (see src/config/ratingConfig.ts)
 * ---------------------------------------
 * cabschennai.in deliberately publishes NO Review / AggregateRating structured
 * data. The visible "4.8★ · 76 reviews" claim is a third-party Google Business
 * Profile signal, not first-party review content collected on this site.
 * Emitting it as Review / AggregateRating JSON-LD would be self-serving review
 * markup for a LocalBusiness: ineligible for review rich results and a
 * structured-data manual-action risk.
 *
 * Search Console's Review-snippet "Valid" count therefore trends to zero. That
 * is the EXPECTED compliant state. This audit never reads Search Console and
 * never fails because a GSC count moved — it fails only when a structural
 * producer of review/rating markup reappears in the project.
 *
 * WHAT IT CHECKS
 *   1. Source producers: src/, scripts/ generators, supabase/functions/,
 *      public/, index.html — direct or generated declarations of
 *      Review / AggregateRating / aggregateRating / ratingValue /
 *      reviewCount / itemReviewed.
 *   2. Generated output: every dist HTML JSON-LD block, so the policy cannot
 *      be bypassed through a helper the source scan doesn't recognise.
 *
 * Run: node scripts/audit-review-snippets.mjs
 */
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const SOURCE_ROOTS = ["src", "scripts", "supabase/functions", "public"];
const EXTRA_FILES = ["index.html"];
const CODE_EXT = /\.(ts|tsx|js|jsx|mjs|cjs|html|txt|json)$/;

/**
 * Files allowed to mention the tokens because they do NOT emit structured
 * data. Each entry states why. Nothing is allowed to emit JSON-LD review or
 * rating nodes — these carry the values as plain application data or prose.
 */
const ALLOWED = new Map([
  ["src/config/ratingConfig.ts", "display-only GBP rating constants; policy owner"],
  ["src/lib/mcp/tools/get-business-reputation.ts", "MCP JSON payload, not JSON-LD"],
  ["src/lib/mcp/__tests__/mcp-v2.test.ts", "test asserting the MCP payload"],
  ["src/components/admin/SystemReportGenerator.tsx", "internal admin report checklist strings"],
  ["src/components/home/ProductTrustBar.tsx", "visible trust-bar text, not JSON-LD"],
  ["src/data/officialProfiles.ts", "GBP profile records (plain data, never emitted as schema)"],
  ["supabase/functions/mcp/index.ts", "bundled MCP edge function; JSON payload, not JSON-LD"],
]);

/** Checker/validator scripts legitimately contain the token patterns. */
const IS_CHECKER = (rel) => /^scripts[\\/](audit|validate)-/.test(rel);

const PATTERNS = [
  { id: "aggregateRating-property", re: /\baggregateRating\s*[:"]/ },
  { id: "AggregateRating-type", re: /["']@type["']\s*:\s*["']AggregateRating["']/ },
  { id: "Review-type", re: /["']@type["']\s*:\s*["']Review["']/ },
  { id: "review-property", re: /["']?\breview["']?\s*:\s*\[/ },
  { id: "ratingValue", re: /\bratingValue\b/ },
  { id: "reviewCount", re: /\breviewCount\b/ },
  { id: "itemReviewed", re: /\bitemReviewed\b/ },
];

/**
 * `starRating` on a Hotel is the hotel's official star classification, not a
 * review rating. Its nested `ratingValue` is permitted.
 */
function inStarRatingBlock(lines, idx) {
  for (let i = Math.max(0, idx - 4); i < idx; i += 1) {
    if (/\bstarRating\b/.test(lines[i])) return true;
  }
  return false;
}

function isCommentLine(line) {
  return /^\s*(\/\/|\*|\/\*|#|<!--)/.test(line);
}

function walk(dir, out = []) {
  if (!existsSync(dir)) return out;
  for (const entry of readdirSync(dir)) {
    if (entry === "node_modules" || entry === ".git") continue;
    const p = join(dir, entry);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (CODE_EXT.test(entry)) out.push(p);
  }
  return out;
}

const violations = [];

function scanSourceFile(file) {
  const rel = relative(process.cwd(), file).split(sep).join("/");
  if (ALLOWED.has(rel) || IS_CHECKER(rel)) return;
  const lines = readFileSync(file, "utf8").split("\n");
  lines.forEach((line, idx) => {
    if (isCommentLine(line)) return;
    for (const { id, re } of PATTERNS) {
      if (!re.test(line)) continue;
      if (id === "ratingValue" && inStarRatingBlock(lines, idx)) continue;
      violations.push({
        scope: "source",
        file: rel,
        line: idx + 1,
        pattern: id,
        excerpt: line.trim().slice(0, 120),
      });
    }
  });
}

for (const root of SOURCE_ROOTS) for (const f of walk(root)) scanSourceFile(f);
for (const f of EXTRA_FILES) if (existsSync(f)) scanSourceFile(f);

// ---- Generated output -------------------------------------------------
const JSONLD = /<script\s+type=["']application\/ld\+json["']\s*>([\s\S]*?)<\/script>/gi;
let distFiles = [];
if (existsSync("dist")) {
  distFiles = walk("dist").filter((f) => f.endsWith(".html"));
  for (const f of distFiles) {
    const html = readFileSync(f, "utf8");
    let m;
    JSONLD.lastIndex = 0;
    while ((m = JSONLD.exec(html))) {
      const block = m[1];
      for (const { id, re } of PATTERNS) {
        if (id === "review-property") continue; // JS-only shape
        if (!re.test(block)) continue;
        if (id === "ratingValue" && /starRating/.test(block)) continue;
        violations.push({
          scope: "output",
          file: relative(process.cwd(), f).split(sep).join("/"),
          line: 0,
          pattern: id,
          excerpt: "JSON-LD block contains review/rating markup",
        });
      }
    }
  }
}

const label = "[audit-review-snippets]";
if (violations.length) {
  console.error(`${label} POLICY VIOLATION — review/rating structured data reintroduced:\n`);
  for (const v of violations) {
    console.error(`  ${v.scope.padEnd(6)} ${v.file}:${v.line}  ${v.pattern}\n           ${v.excerpt}`);
  }
  console.error(
    `\n${label} cabschennai.in must not publish Review or AggregateRating markup for` +
      "\n  third-party Google Business Profile reviews. See src/config/ratingConfig.ts." +
      "\n  If first-party reviews are ever collected and displayed on-site, update the" +
      "\n  policy in ratingConfig.ts and this audit together — never bypass either.",
  );
  process.exit(1);
}

console.log(
  `${label} OK — no Review/AggregateRating producers in source` +
    (distFiles.length
      ? ` or in ${distFiles.length} generated HTML file(s).`
      : " (dist/ not built; output scan skipped)."),
);
