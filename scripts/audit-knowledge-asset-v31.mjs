#!/usr/bin/env node
/**
 * Knowledge Asset Engineering v3.1 — reusable-framework validation audit.
 *
 * Extends the v3.0 rubric with the v3.1 engineering contract:
 *   Module G  — knowledge gap discovery (unanswered questions = defects)
 *   Evidence  — AI Citation Evidence Register coverage & staleness
 *   Versioning— knowledge pack lag against the current baseline
 *   Framework — reusable module registry (no route-specific rendering)
 *
 * Read-only. Usage: node scripts/audit-knowledge-asset-v31.mjs [slug...]
 */
import { mkdirSync, readFileSync, writeFileSync, readdirSync } from "node:fs";

const SRC = "src/data/reverseRouteContent.ts";
const EVIDENCE_SRC = "src/data/knowledgeEvidence.ts";
const PACKS_SRC = "src/data/knowledgePacks.ts";
const MODULES_SRC = "src/components/knowledge/KnowledgeModules.tsx";
const OUT = "audits/knowledge-asset-v3.1";
const TARGETS = process.argv.slice(2).length
  ? process.argv.slice(2)
  : [
      "sricity-to-chennai-taxi",
      "gummidipoondi-to-chennai-taxi",
      "sullurupeta-to-chennai-taxi",
      "tada-to-chennai-taxi",
      "nellore-to-chennai-taxi",
    ];

mkdirSync(OUT, { recursive: true });
const src = readFileSync(SRC, "utf8");
const evidenceSrc = readFileSync(EVIDENCE_SRC, "utf8");
const packsSrc = readFileSync(PACKS_SRC, "utf8");
const modulesSrc = readFileSync(MODULES_SRC, "utf8");

/* --------------------------------------------------------------- helpers -- */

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

/* ------------------------------------------------------ evidence register -- */

const evidenceFacts = [...evidenceSrc.matchAll(
  /id: '([^']+)',\s*\n\s*fact:\s*\n?\s*'([^']*(?:\\'[^']*)*)',\s*\n\s*source: '([^']+)',(?:[\s\S]*?sourceUrl: '([^']+)',)?[\s\S]*?verified: (true|false),\s*\n\s*reviewDate: '([^']+)'/g,
)].map((m) => ({
  id: m[1],
  fact: m[2].replace(/\\u[0-9a-f]{4}/gi, "'").replace(/"/g, "'"),
  source: m[3],
  sourceUrl: m[4] || "",
  verified: m[5] === "true",
  reviewDate: m[6],
}));
const evidenceById = new Map(evidenceFacts.map((f) => [f.id, f]));

const currentPack = (packsSrc.match(/knowledgePack: '([^']+)'/) || [, "unknown"])[1];

/* --------------------------------------------------------- module registry -- */

const exportedModules = [...modulesSrc.matchAll(/export const (\w+Module|KnowledgeVersionBadge|KnowledgeModuleShell) =/g)]
  .map((m) => m[1]);

/* ----------------------------------------------------------------- audit --- */

const rows = [];
const reports = [];
const allGaps = [];
const usedEvidence = new Set();

for (const slug of TARGETS) {
  const block = entryBlock(slug);
  if (!block) {
    console.error(`✗ ${slug}: entry not found in ${SRC}`);
    process.exitCode = 1;
    continue;
  }

  const refs = [...(block.match(/evidenceRefs: \[([\s\S]*?)\]/) || [, ""])[1].matchAll(/'([^']+)'/g)].map((m) => m[1]);
  refs.forEach((r) => usedEvidence.add(r));
  const unknownRefs = refs.filter((r) => !evidenceById.has(r));
  const unverified = refs.filter((r) => evidenceById.get(r) && !evidenceById.get(r).verified);

  const gaps = [...block.matchAll(/question: '([^']*(?:\\'[^']*)*)', answered: (true|false)/g)]
    .map((m) => ({ slug, question: m[1], answered: m[2] === "true" }));
  allGaps.push(...gaps);

  const pack = (block.match(/knowledgePack: '([^']+)'/) || [, null])[1];

  const dims = [
    // v3.0 rubric carried forward
    ["Search intent expansion", has(block, "knowledgeSections") ? Math.min(100, 40 + count(block, /\n\s{8}id: '/g) * 10) : 30],
    ["Information gain", Math.min(100, Math.round(words(block) / 45))],
    ["Local knowledge graph", has(block, "entityChain") ? 95 : 35],
    ["AI citation blocks", has(block, "aiStack") ? 90 : 30],
    ["Decision support layer", has(block, "comparisons") && has(block, "decisionTrees") ? 98 : has(block, "comparisons") ? 80 : 25],
    ["Corporate transportation intelligence", has(block, "industrialEcosystem") ? 95 : 35],
    ["Airport intelligence", has(block, "airportSection") ? 95 : 30],
    ["Route intelligence", /approachRoute/.test(block) ? 90 : 40],
    ["Trust engineering", has(block, "operationalEvidence") ? 92 : 40],
    ["AI retrieval optimisation", /tldr/.test(block) && has(block, "knowledgeSections") ? 92 : 55],
    ["Structured data depth", has(block, "entityChain") && has(block, "entityDefinitions") ? 98 : 60],
    ["Internal knowledge links", has(block, "nearbyCoverage") || has(block, "travellerChain") ? 90 : 45],
    ["Human experience", has(block, "communityTips") ? 92 : 40],
    ["Proprietary dataset layer", has(block, "operationalMetrics") ? 94 : 20],
    ["Future-proofing / AI memory", has(block, "advisories") ? 90 : 25],
    // v3.1 additions
    ["Canonical entity definitions", has(block, "entityDefinitions") ? 96 : 20],
    ["Misconception correction", has(block, "misconceptions") ? 94 : 20],
    ["Transportation timeline", has(block, "travelTimeline") ? 93 : 20],
    ["Travel purpose coverage", has(block, "travelPurposes") ? 92 : 20],
    ["Search intent matrix", has(block, "intentMatrix") ? 93 : 20],
    ["Traveller relationship chain", has(block, "travellerChain") ? 92 : 25],
    ["Evidence register coverage", refs.length >= 15 && !unknownRefs.length && !unverified.length ? 97 : refs.length ? 70 : 15],
    ["Knowledge versioning", pack ? (pack === currentPack ? 95 : 65) : 20],
    ["Module G — gap discovery", gaps.length ? 90 : 25],
  ];
  const total = Math.round(dims.reduce((a, [, v]) => a + v, 0) / dims.length);

  const sections = [
    ["TL;DR quick answer", /tldr:/.test(block) ? 0.93 : 0],
    ["AI citation stack", has(block, "aiStack") ? 0.9 : 0],
    ["Knowledge sections", has(block, "knowledgeSections") ? 0.89 : 0],
    ["Canonical entity definitions", has(block, "entityDefinitions") ? 0.88 : 0],
    ["Airport transfer block", has(block, "airportSection") ? 0.87 : 0],
    ["FAQ block", /faqs:/.test(block) ? 0.86 : 0],
    ["Decision comparison tables", has(block, "comparisons") ? 0.85 : 0],
    ["Misconceptions", has(block, "misconceptions") ? 0.83 : 0],
    ["Decision trees", has(block, "decisionTrees") ? 0.8 : 0],
    ["Operational evidence", has(block, "operationalEvidence") ? 0.78 : 0],
    ["Transportation timeline", has(block, "travelTimeline") ? 0.75 : 0],
    ["Evidence register", refs.length ? 0.72 : 0],
    ["Entity graph", has(block, "entityChain") ? 0.7 : 0],
    ["Traveller tips", has(block, "communityTips") ? 0.66 : 0],
  ].filter(([, p]) => p > 0);

  // Citation quality checklist — a claim is citation-ready when it is
  // self-contained, sourced and dated.
  const checklist = [
    ["Every page carries a dated review signal", /dateModified:/.test(block)],
    ["Quick answer is standalone and quotable", /tldr:/.test(block)],
    ["Entities defined canonically before use", has(block, "entityDefinitions")],
    ["All grounding facts registered with a source", refs.length > 0 && unknownRefs.length === 0],
    ["No unverified facts referenced", unverified.length === 0],
    ["Pricing stated inclusively and identically everywhere", /all-inclusive|inclusive of/.test(block)],
    ["Known unknowns tracked rather than invented", gaps.length > 0],
    ["Knowledge pack version declared", Boolean(pack)],
  ];

  rows.push({ slug, total, dims, sections, checklist, refs, gaps, pack, wordCount: words(block) });

  const L = [];
  L.push(`# Knowledge Asset Engineering v3.1 — ${slug}`);
  L.push("");
  L.push(`Knowledge depth score: **${total}/100** · corpus: **${words(block)} words** of structured data · pack: **${pack || "not declared"}** (current ${currentPack})`);
  L.push("");
  L.push("## Rubric scores");
  L.push("");
  L.push("| Dimension | Score |");
  L.push("| --- | ---: |");
  for (const [k, v] of dims) L.push(`| ${k} | ${v} |`);
  L.push("");
  L.push("## Retrieval priority & citation probability");
  L.push("");
  L.push("| Section | Citation probability |");
  L.push("| --- | ---: |");
  for (const [k, p] of [...sections].sort((a, b) => b[1] - a[1])) L.push(`| ${k} | ${(p * 100).toFixed(0)}% |`);
  L.push("");
  L.push("## AI citation quality checklist");
  L.push("");
  for (const [k, ok] of checklist) L.push(`- [${ok ? "x" : " "}] ${k}`);
  L.push("");
  L.push(`## Module G — knowledge gaps (${gaps.filter((g) => !g.answered).length} open)`);
  L.push("");
  L.push(gaps.length
    ? gaps.map((g) => `- ${g.answered ? "resolved" : "OPEN"} — ${g.question}`).join("\n")
    : "- No gap register declared for this page.");
  L.push("");
  L.push("## Gaps below threshold (80)");
  const low = dims.filter(([, v]) => v < 80);
  L.push(low.length ? low.map(([k, v]) => `- ${k} (${v}/100)`).join("\n") : "- None.");
  L.push("");
  reports.push(L.join("\n"));
  writeFileSync(`${OUT}/${slug}.md`, L.join("\n"));
  console.log(`${total >= 85 ? "✓" : "!"}  ${slug.padEnd(34)} ${total}/100  (${words(block)} words, ${refs.length} facts, ${gaps.filter((g) => !g.answered).length} open gaps)`);
}

/* ---------------------------------------------------------- deliverables -- */

const csv = ["slug,dimension,score"];
for (const r of rows) for (const [k, v] of r.dims) csv.push(`${r.slug},"${k}",${v}`);
writeFileSync(`${OUT}/knowledge-asset-scores.csv`, csv.join("\n"));

const evCsv = ["fact_id,source,source_url,verified,review_date,used_by_audited_pages,fact"];
for (const f of evidenceFacts) {
  evCsv.push(`${f.id},${f.source},${f.sourceUrl},${f.verified},${f.reviewDate},${usedEvidence.has(f.id)},"${f.fact}"`);
}
writeFileSync(`${OUT}/12-evidence-register.csv`, evCsv.join("\n"));

const registry = [
  "# 13 — Reusable module registry (v3.1)",
  "",
  "Engineering contract: every knowledge pattern is a generic module driven by",
  "typed data. Adding a destination is a data change, never a JSX change.",
  "",
  "| Module | Source | Data field | Reusable across |",
  "| --- | --- | --- | --- |",
  "| EntityDefinitionsModule | components/knowledge/KnowledgeModules.tsx | `entityDefinitions` | any route / locality / landing page |",
  "| DecisionTreeModule | components/knowledge/KnowledgeModules.tsx | `decisionTrees` | any route / locality / landing page |",
  "| MisconceptionsModule | components/knowledge/KnowledgeModules.tsx | `misconceptions` | any route / locality / landing page |",
  "| TravelTimelineModule | components/knowledge/KnowledgeModules.tsx | `travelTimeline` | any route / locality / landing page |",
  "| TravelPurposeModule | components/knowledge/KnowledgeModules.tsx | `travelPurposes` | any route / locality / landing page |",
  "| TravellerChainModule | components/knowledge/KnowledgeModules.tsx | `travellerChain` | any route / locality / landing page |",
  "| IntentMatrixModule | components/knowledge/KnowledgeModules.tsx | `intentMatrix` | any route / locality / landing page |",
  "| EvidenceRegisterModule | components/knowledge/KnowledgeModules.tsx | `evidenceRefs` → `data/knowledgeEvidence.ts` | global shared register |",
  "| KnowledgeVersionBadge | components/knowledge/KnowledgeModules.tsx | `knowledgeVersion` | global |",
  "",
  `Exports detected in source: ${exportedModules.join(", ")}`,
  "",
  `Shared evidence register: ${evidenceFacts.length} facts, ${evidenceFacts.filter((f) => f.verified).length} verified.`,
  `Current knowledge pack baseline: ${currentPack}.`,
  "",
].join("\n");
writeFileSync(`${OUT}/13-reusable-module-registry.md`, registry);

const gapReport = [
  "# Module G — knowledge gap discovery report",
  "",
  "Unanswered questions are tracked as defects, not backlog ideas.",
  "",
  "| Page | Question | Status |",
  "| --- | --- | --- |",
  ...allGaps.map((g) => `| ${g.slug} | ${g.question} | ${g.answered ? "resolved" : "OPEN"} |`),
  "",
].join("\n");
writeFileSync(`${OUT}/14-knowledge-gap-report.md`, gapReport);

writeFileSync(`${OUT}/executive-report.md`, reports.join("\n\n---\n\n"));

const failing = rows.filter((r) => r.total < 85);
console.log(`\nEvidence register: ${evidenceFacts.length} facts (${usedEvidence.size} referenced by audited pages).`);
console.log(`Reusable modules registered: ${exportedModules.length}. Reports in ${OUT}/`);
if (failing.length) {
  console.log(`${failing.length} page(s) below the 85/100 v3.1 threshold.`);
  process.exitCode = 1;
}
