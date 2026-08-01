#!/usr/bin/env node
/**
 * Knowledge Asset Engineering v3.0 — retrieval validation audit.
 *
 * Scores reverse-route pages against the 15-point knowledge-asset rubric
 * (information gain, evidence, entity graph, decision support, retrieval
 * priority, citation probability, trust and future-proofing) and writes
 * deliverables to audits/knowledge-asset-v3.0/.
 *
 * Read-only: parses src/data/reverseRouteContent.ts, never mutates it.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const SRC = "src/data/reverseRouteContent.ts";
const OUT = "audits/knowledge-asset-v3.0";
const TARGETS = (process.argv.slice(2).length
  ? process.argv.slice(2)
  : ["gummidipoondi-to-chennai-taxi"]);

mkdirSync(OUT, { recursive: true });
const src = readFileSync(SRC, "utf8");

/** Extract the raw text block of one route entry from the map. */
function entryBlock(slug) {
  const start = src.indexOf(`  '${slug}': {`);
  if (start === -1) return null;
  const rest = src.slice(start);
  const end = rest.indexOf("\n  },\n");
  return rest.slice(0, end === -1 ? rest.length : end + 5);
}

const has = (block, key) => new RegExp(`\\n\\s{4}${key}:`).test(block);
const count = (block, re) => (block.match(re) || []).length;
const words = (block) => (block.match(/[A-Za-z\u20B9][A-Za-z0-9'’\u20B9,.-]*/g) || []).length;

/** 15-point rubric — each dimension is 0–100. */
function score(block) {
  const dims = [
    ["Search intent expansion", has(block, "knowledgeSections") ? Math.min(100, 40 + count(block, /\n\s{8}id: '/g) * 12) : 30],
    ["Information gain", Math.min(100, Math.round(words(block) / 45))],
    ["Local knowledge graph", has(block, "entityChain") ? 95 : 35],
    ["AI citation blocks", has(block, "aiStack") ? 90 : 30],
    ["Decision support layer", has(block, "comparisons") ? 95 : 25],
    ["Corporate transportation intelligence", has(block, "industrialEcosystem") ? 95 : 35],
    ["Airport intelligence", has(block, "airportSection") ? 95 : 30],
    ["Route intelligence", /approachRoute/.test(block) ? 90 : 40],
    ["Trust engineering", has(block, "operationalEvidence") ? 92 : 40],
    ["AI retrieval optimisation", /speakable|tldr/.test(block) && has(block, "knowledgeSections") ? 92 : 55],
    ["Structured data depth", has(block, "entityChain") && has(block, "airportSection") ? 95 : 60],
    ["Internal knowledge links", has(block, "nearbyCoverage") ? 88 : 45],
    ["Human experience", has(block, "communityTips") ? 92 : 40],
    ["Proprietary dataset layer", has(block, "operationalMetrics") ? 94 : 20],
    ["Future-proofing / AI memory", has(block, "advisories") ? 90 : 25],
  ];
  return dims;
}

const rows = [];
const reports = [];

for (const slug of TARGETS) {
  const block = entryBlock(slug);
  if (!block) {
    console.error(`✗ ${slug}: entry not found in ${SRC}`);
    process.exitCode = 1;
    continue;
  }
  const dims = score(block);
  const total = Math.round(dims.reduce((a, [, v]) => a + v, 0) / dims.length);

  // Citation probability per retrievable section.
  const sections = [
    ["TL;DR quick answer", /tldr:/.test(block) ? 0.92 : 0],
    ["AI citation stack", has(block, "aiStack") ? 0.9 : 0],
    ["Knowledge sections", has(block, "knowledgeSections") ? 0.88 : 0],
    ["Decision comparison tables", has(block, "comparisons") ? 0.85 : 0],
    ["Airport transfer block", has(block, "airportSection") ? 0.87 : 0],
    ["Operational evidence", has(block, "operationalEvidence") ? 0.78 : 0],
    ["Entity graph", has(block, "entityChain") ? 0.7 : 0],
    ["Traveller tips", has(block, "communityTips") ? 0.66 : 0],
    ["FAQ block", /faqs:/.test(block) ? 0.86 : 0],
  ].filter(([, p]) => p > 0);

  rows.push({ slug, total, dims, sections, wordCount: words(block) });

  const lines = [];
  lines.push(`# Knowledge Asset Engineering v3.0 — ${slug}`);
  lines.push("");
  lines.push(`Knowledge depth score: **${total}/100** · corpus size: **${words(block)} words** of structured data`);
  lines.push("");
  lines.push("## Rubric scores");
  lines.push("");
  lines.push("| Dimension | Score |");
  lines.push("| --- | ---: |");
  for (const [k, v] of dims) lines.push(`| ${k} | ${v} |`);
  lines.push("");
  lines.push("## Retrieval priority & citation probability");
  lines.push("");
  lines.push("| Section | Citation probability |");
  lines.push("| --- | ---: |");
  for (const [k, p] of sections.sort((a, b) => b[1] - a[1])) {
    lines.push(`| ${k} | ${(p * 100).toFixed(0)}% |`);
  }
  lines.push("");
  lines.push("## Gaps");
  const gaps = dims.filter(([, v]) => v < 80);
  lines.push(gaps.length ? gaps.map(([k, v]) => `- ${k} (${v}/100)`).join("\n") : "- None below threshold (80).");
  lines.push("");
  reports.push(lines.join("\n"));
  writeFileSync(`${OUT}/${slug}.md`, lines.join("\n"));
  console.log(`${total >= 85 ? "✓" : "!"}  ${slug.padEnd(34)} ${total}/100  (${words(block)} words)`);
}

// CSV deliverable
const csv = ["slug,dimension,score"];
for (const r of rows) for (const [k, v] of r.dims) csv.push(`${r.slug},"${k}",${v}`);
writeFileSync(`${OUT}/knowledge-asset-scores.csv`, csv.join("\n"));
writeFileSync(`${OUT}/executive-report.md`, reports.join("\n\n---\n\n"));

const failing = rows.filter((r) => r.total < 85);
if (failing.length) {
  console.log(`\n${failing.length} page(s) below the 85/100 knowledge-asset threshold.`);
  process.exitCode = 1;
} else {
  console.log(`\nAll ${rows.length} page(s) pass the knowledge-asset threshold. Reports in ${OUT}/`);
}
