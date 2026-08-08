#!/usr/bin/env node
/**
 * Knowledge Asset Engineering v3.1 — cross-comparison / framework consolidation.
 *
 * Diffs two or more route entries against each other and reports on the
 * *framework*, not just the pages:
 *   - retrieval intents present on one page but missing on another
 *   - decision-tree personas that recur (promotion candidates)
 *   - evidence facts referenced by 2+ pages (already shared) vs single-use
 *   - verbatim sentences repeated across pages (uniqueness defects)
 *   - modules that only one page implements (adoption gaps)
 *
 * Read-only. Usage:
 *   node scripts/audit-knowledge-crosscompare.mjs [slug...]
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const SRC = "src/data/reverseRouteContent.ts";
const EVIDENCE_SRC = "src/data/knowledgeEvidence.ts";
const OUT = "audits/knowledge-asset-v3.1";
const TARGETS = process.argv.slice(2).length
  ? process.argv.slice(2)
  : [
      "gummidipoondi-to-chennai-taxi",
      "sullurupeta-to-chennai-taxi",
      "sricity-to-chennai-taxi",
      "tada-to-chennai-taxi",
      "nellore-to-chennai-taxi",
    ];

mkdirSync(OUT, { recursive: true });
const src = readFileSync(SRC, "utf8");
const evidenceSrc = readFileSync(EVIDENCE_SRC, "utf8");

const registeredFacts = [...evidenceSrc.matchAll(/\n\s{4}id: '([^']+)'/g)].map((m) => m[1]);

function entryBlock(slug) {
  const start = src.indexOf(`  '${slug}': {`);
  if (start === -1) return null;
  const rest = src.slice(start);
  const end = rest.indexOf("\n  },\n");
  return rest.slice(0, end === -1 ? rest.length : end + 5);
}

const MODULES = [
  "knowledgeSections",
  "comparisons",
  "industrialEcosystem",
  "landmarkIntel",
  "operationalEvidence",
  "operationalMetrics",
  "communityTips",
  "entityChain",
  "advisories",
  "entityDefinitions",
  "decisionTrees",
  "misconceptions",
  "travelTimeline",
  "travelPurposes",
  "intentMatrix",
  "travellerChain",
  "evidenceRefs",
  "knowledgeVersion",
  "knowledgeGaps",
];

const pages = [];
for (const slug of TARGETS) {
  const block = entryBlock(slug);
  if (!block) {
    console.error(`✗ ${slug}: entry not found in ${SRC}`);
    process.exitCode = 1;
    continue;
  }
  pages.push({
    slug,
    block,
    modules: new Set(MODULES.filter((m) => new RegExp(`\\n\\s{4}${m}:`).test(block))),
    intents: [...block.matchAll(/\n\s{6}\{ intent: '([^']+)'/g)].map((m) => m[1]),
    personas: [...block.matchAll(/\n\s{8}persona: '([^']+)'/g)].map((m) => m[1]),
    comparisons: [...block.matchAll(/\n\s{8}heading: '([^']+)'/g)].map((m) => m[1]),
    refs: (() => {
      const m = block.match(/\n\s{4}evidenceRefs: \[([\s\S]*?)\n\s{4}\],/);
      return m ? [...m[1].matchAll(/'([^']+)'/g)].map((x) => x[1]) : [];
    })(),
    sentences: [...block.matchAll(/'([^']{80,})'/g)]
      .map((m) => m[1])
      .flatMap((s) => s.split(/(?<=\.)\s+/))
      .map((s) => s.trim())
      // Drop multi-line matches: those are quote-spanning parser artefacts,
      // not real sentences shared between pages.
      .filter((s) => s.length >= 60 && !s.includes("\n")),

  });
}

const union = (key) => [...new Set(pages.flatMap((p) => p[key]))].sort();

/* ------------------------------------------------------------- reporting -- */
const L = [];
L.push("# Cross-comparison — Knowledge Asset Engineering v3.1");
L.push("");
L.push(`Pages compared: ${pages.map((p) => `\`${p.slug}\``).join(" · ")}`);
L.push("");

// 1. Module adoption matrix
L.push("## 1. Module adoption matrix");
L.push("");
L.push(`| Module | ${pages.map((p) => p.slug.replace("-to-chennai-taxi", "")).join(" | ")} |`);
L.push(`| --- | ${pages.map(() => "---").join(" | ")} |`);
const adoptionGaps = [];
for (const m of MODULES) {
  const cells = pages.map((p) => (p.modules.has(m) ? "yes" : "—"));
  if (cells.includes("—") && cells.includes("yes")) adoptionGaps.push(m);
  L.push(`| ${m} | ${cells.join(" | ")} |`);
}
L.push("");
L.push(
  adoptionGaps.length
    ? `Adoption gaps (implemented on some pages, missing on others): ${adoptionGaps.join(", ")}.`
    : "No adoption gaps — every compared page implements the same module set.",
);
L.push("");

// 2. Retrieval intent coverage
L.push("## 2. Retrieval intent coverage");
L.push("");
const allIntents = union("intents");
L.push(`| Intent | ${pages.map((p) => p.slug.replace("-to-chennai-taxi", "")).join(" | ")} |`);
L.push(`| --- | ${pages.map(() => "---").join(" | ")} |`);
const intentGaps = [];
for (const i of allIntents) {
  const cells = pages.map((p) => (p.intents.includes(i) ? "yes" : "—"));
  if (cells.includes("—")) intentGaps.push(i);
  L.push(`| ${i} | ${cells.join(" | ")} |`);
}
L.push("");
L.push(
  intentGaps.length
    ? `Intents covered on at least one page but not all: ${intentGaps.join(", ")}. Each is either a genuine geography difference or a coverage defect — decide per page.`
    : "All compared pages cover the same intent set.",
);
L.push("");

// 3. Decision-tree personas
L.push("## 3. Decision-tree personas — promotion candidates");
L.push("");
const personaCount = new Map();
for (const p of pages) for (const persona of p.personas) personaCount.set(persona, (personaCount.get(persona) ?? 0) + 1);
const recurring = [...personaCount].filter(([, n]) => n > 1).sort((a, b) => b[1] - a[1]);
L.push("| Persona | Pages using it | Verdict |");
L.push("| --- | ---: | --- |");
for (const [persona, n] of [...personaCount].sort((a, b) => b[1] - a[1])) {
  L.push(`| ${persona} | ${n} | ${n > 1 ? "promote to shared persona catalogue" : "destination-specific — keep local"} |`);
}
L.push("");
L.push(`${recurring.length} persona(s) recur across pages and should be maintained as shared presets rather than re-authored per route.`);
L.push("");

// 4. Evidence register sharing
L.push("## 4. Evidence register sharing");
L.push("");
const refCount = new Map();
for (const p of pages) for (const r of p.refs) refCount.set(r, (refCount.get(r) ?? 0) + 1);
const shared = [...refCount].filter(([, n]) => n > 1).map(([r]) => r);
const singleUse = [...refCount].filter(([, n]) => n === 1).map(([r]) => r);
const unknown = [...refCount.keys()].filter((r) => !registeredFacts.includes(r));
const unused = registeredFacts.filter((r) => !refCount.has(r));
L.push(`- Registered facts in the shared register: **${registeredFacts.length}**`);
L.push(`- Referenced by 2+ compared pages (truly shared): **${shared.length}** — ${shared.join(", ") || "none"}`);
L.push(`- Referenced by exactly one page: **${singleUse.length}** — ${singleUse.join(", ") || "none"}`);
L.push(`- Referenced but not registered (defect): **${unknown.length}** — ${unknown.join(", ") || "none"}`);
L.push(`- Registered but unused by the compared pages: **${unused.length}** — ${unused.join(", ") || "none"}`);
L.push("");

// 5. Verbatim repetition
L.push("## 5. Verbatim repetition across pages (uniqueness defects)");
L.push("");
const sentenceOwners = new Map();
for (const p of pages) {
  for (const s of new Set(p.sentences)) {
    if (!sentenceOwners.has(s)) sentenceOwners.set(s, new Set());
    sentenceOwners.get(s).add(p.slug);
  }
}
const dupes = [...sentenceOwners].filter(([, owners]) => owners.size > 1);
if (dupes.length) {
  L.push("| Repeated sentence | Pages |");
  L.push("| --- | --- |");
  for (const [s, owners] of dupes.slice(0, 40)) {
    L.push(`| ${s.slice(0, 160).replace(/\|/g, "\\|")}${s.length > 160 ? "…" : ""} | ${[...owners].join(", ")} |`);
  }
  L.push("");
  L.push(
    `${dupes.length} sentence(s) appear verbatim on more than one page. Policy-level statements (fare inclusions, night surcharge, driver verification) are intentionally identical and must stay so; descriptive prose repeated across destinations is a uniqueness defect and should be rewritten per corridor.`,
  );
} else {
  L.push("No verbatim sentence repetition detected across the compared pages.");
}
L.push("");

// 6. Framework actions
L.push("## 6. Framework actions");
L.push("");
L.push("1. Keep every recurring persona and comparison table in the shared framework; route data supplies only the corridor-specific values.");
L.push("2. Any grounding fact used by two or more pages must live in `src/data/knowledgeEvidence.ts` and be referenced by ID, never restated inline.");
L.push("3. Modules with adoption gaps are migration work, not new engineering — apply the existing module to the lagging page.");
L.push("4. Uniqueness defects outside the fixed policy statements are rewritten, not deleted.");
L.push("");

writeFileSync(`${OUT}/15-cross-comparison.md`, L.join("\n"));

console.log(`Compared ${pages.length} page(s).`);
console.log(`  module adoption gaps : ${adoptionGaps.length ? adoptionGaps.join(", ") : "none"}`);
console.log(`  intent coverage gaps : ${intentGaps.length ? intentGaps.join(", ") : "none"}`);
console.log(`  recurring personas   : ${recurring.length}`);
console.log(`  shared evidence facts: ${shared.length} (single-use ${singleUse.length}, unregistered ${unknown.length})`);
console.log(`  verbatim repeats     : ${dupes.length}`);
console.log(`\nReport: ${OUT}/15-cross-comparison.md`);
if (unknown.length) process.exitCode = 1;
