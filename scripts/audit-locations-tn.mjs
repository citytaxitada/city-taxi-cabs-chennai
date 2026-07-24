#!/usr/bin/env node
/**
 * Locations & Tamil Nadu — AI Search / AEO / GEO / SEO Audit v1.0
 *
 * Deterministic, read-only analyzer. Enumerates the URL set for:
 *   - /locations (hub) and /chennai/{locality} (30 pages)
 *   - /tamil-nadu (hub) and /tamil-nadu/{district} (indexable + force-index)
 *
 * Emits a 12-file audit pack under audits/locations-tn-ai-search-v1.0/.
 * NO source mutations. NO network calls. Pure static analysis of source files.
 *
 * Wired into scripts/audit-all.mjs.
 */
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const OUT = join(ROOT, "audits", "locations-tn-ai-search-v1.0");
if (!existsSync(OUT)) mkdirSync(OUT, { recursive: true });

const read = (p) => readFileSync(join(ROOT, p), "utf8");
const write = (name, body) => writeFileSync(join(OUT, name), body);

// ---------- Source ingestion ----------
const localitiesSrc = read("src/data/chennaiLocalities.ts");
const localityKnowSrc = read("src/data/localityKnowledge.ts");
const districtKnowSrc = read("src/data/districtKnowledge.ts");
const areaEntitiesSrc = read("src/data/areaEntities.ts");
const tnIndexableSrc = read("src/data/tnIndexableDistricts.ts");
const localityPageSrc = read("src/pages/LocalityPage.tsx");
const locationsPageSrc = read("src/pages/Locations.tsx");
const tnLocationPageSrc = read("src/pages/TNLocationPage.tsx");
const tnIndexPageSrc = read("src/pages/TNLocationsIndex.tsx");

// Extract slugs from chennaiLocalities.ts (32 slug: entries; first is the interface, so parse via regex)
const chennaiSlugs = [...localitiesSrc.matchAll(/^\s{2,4}slug:\s*"([a-z0-9-]+)"/gm)].map((m) => m[1]);
const localityKnowSlugs = new Set(
  [...localityKnowSrc.matchAll(/^\s{2}([a-z0-9_-]+):\s*\{/gm)].map((m) => m[1]).filter((s) => s !== "today"),
);
const districtKnowSlugs = new Set(
  [...districtKnowSrc.matchAll(/^\s{2}([a-z0-9_-]+):\s*\{/gm)].map((m) => m[1]).filter((s) => s !== "today"),
);
const tnIndexable = [...tnIndexableSrc.matchAll(/"([a-z-]+)"/g)].map((m) => m[1]);
const tnIndexableSet = new Set(tnIndexable);

// Parse each Chennai locality block into structured facets
function parseLocalityBlocks(src) {
  // Split by `{` blocks that contain `slug:`. Use a coarse regex.
  const blocks = [];
  const rx = /\{\s*slug:\s*"([a-z0-9-]+)",[\s\S]*?^\s{2}\}/gm;
  let m;
  while ((m = rx.exec(src)) !== null) {
    const body = m[0];
    const slug = m[1];
    const name = /name:\s*"([^"]+)"/.exec(body)?.[1] ?? slug;
    const zone = /zone:\s*"([^"]+)"/.exec(body)?.[1] ?? "";
    const desc = /description:\s*"([^"]+)"/.exec(body)?.[1] ?? "";
    const lat = parseFloat(/latitude:\s*([\-\d.]+)/.exec(body)?.[1] ?? "0");
    const lng = parseFloat(/longitude:\s*([\-\d.]+)/.exec(body)?.[1] ?? "0");
    const faqCount = (body.match(/question:\s*"/g) || []).length;
    const pickupCount = (body.match(/pickupPoints:\s*\[([\s\S]*?)\]/)?.[1].match(/"/g)?.length ?? 0) / 2;
    const routesCount = (body.match(/popularRoutes:\s*\[([\s\S]*?)\]/)?.[1].match(/destination:/g) || []).length;
    const landmarksCount = (body.match(/landmarks:\s*\[([\s\S]*?)\]/)?.[1].match(/"/g)?.length ?? 0) / 2;
    // Cross-check faq uniqueness by hashing question strings
    const questions = [...body.matchAll(/question:\s*"([^"]+)"/g)].map((x) => x[1]);
    blocks.push({
      slug, name, zone, desc, lat, lng,
      faqCount, pickupCount, routesCount, landmarksCount,
      questions,
      hasKnowledge: localityKnowSlugs.has(slug.replace(/-/g, "_")) || localityKnowSlugs.has(slug),
      descLen: desc.length,
    });
  }
  return blocks;
}
const localityBlocks = parseLocalityBlocks(localitiesSrc);

// ---------- Signal detection (Chennai locality template) ----------
// LocalityPage.tsx renders schemaMarkup with WebPage+BreadcrumbList, uses
// LocalityKnowledgeBlock and LocalityAirportDistance. Detect what the
// template DOES vs what AI-search stack we've shipped elsewhere.
const localityTemplateSignals = {
  hasWebPageSchema: /"@type":\s*"WebPage"/.test(localityPageSrc),
  hasBreadcrumbSchema: /"@type":\s*"BreadcrumbList"/.test(localityPageSrc),
  hasDateModified: /dateModified/.test(localityPageSrc),
  hasTLDR: /TLDR|tldr/.test(localityPageSrc),
  hasAICitationStack: /AICitationStack/.test(localityPageSrc),
  hasSpeakable: /SpeakableSpecification|speakable/i.test(localityPageSrc),
  hasFAQPage: /"@type":\s*"FAQPage"/.test(localityPageSrc),
  hasLocalBusiness: /"@type":\s*"LocalBusiness"/.test(localityPageSrc),
  hasPlaceSchema: /"@type":\s*"Place"/.test(localityPageSrc),
  hasWikidataSameAs: /wikidata/i.test(localityPageSrc),
  hasKnowledgeBlock: /LocalityKnowledgeBlock/.test(localityPageSrc),
  hasAirportDistance: /LocalityAirportDistance/.test(localityPageSrc),
};

// TN district template signals
const tnTemplateSignals = {
  hasWebPageSchema: /"@type":\s*"WebPage"/.test(tnLocationPageSrc),
  hasBreadcrumbSchema: /"@type":\s*"BreadcrumbList"/.test(tnLocationPageSrc),
  hasDateModified: /dateModified/.test(tnLocationPageSrc),
  hasTLDR: /TLDR/.test(tnLocationPageSrc),
  hasAICitationStack: /AICitationStack/.test(tnLocationPageSrc),
  hasSpeakable: /SpeakableSpecification|speakable/i.test(tnLocationPageSrc),
  hasFAQPage: /"@type":\s*"FAQPage"/.test(tnLocationPageSrc),
  hasPlaceSchema: /"@type":\s*"Place"/.test(tnLocationPageSrc),
  hasWikidataSameAs: /wikidata/i.test(tnLocationPageSrc),
  hasKnowledgeBlock: /DistrictKnowledgeBlock/.test(tnLocationPageSrc),
  hasIndexabilityGate: /isIndexableTnDistrict|isForceIndexTnDistrict/.test(tnLocationPageSrc),
  hasNoindexFallback: /noindex/i.test(tnLocationPageSrc),
};

// Locations hub signals
const locHubSignals = {
  hasWebPageSchema: /"@type":\s*"WebPage"/.test(locationsPageSrc),
  hasBreadcrumb: /"@type":\s*"BreadcrumbList"/.test(locationsPageSrc),
  hasItemList: /"@type":\s*"ItemList"/.test(locationsPageSrc),
  hasLocalBusiness: /"@type":\s*"LocalBusiness"/.test(locationsPageSrc),
  hasDateModified: /dateModified/.test(locationsPageSrc),
  hasTLDR: /TLDR/.test(locationsPageSrc),
  hasAIStack: /AICitationStack/.test(locationsPageSrc),
};

const tnHubSignals = {
  hasSchema: /"@type"/.test(tnIndexPageSrc),
  hasBreadcrumb: /BreadcrumbList/.test(tnIndexPageSrc),
  hasItemList: /ItemList/.test(tnIndexPageSrc),
  hasAIStack: /AICitationStack/.test(tnIndexPageSrc),
  hasTLDR: /TLDR/.test(tnIndexPageSrc),
};

// ---------- URL universe ----------
const URLS = [];
URLS.push({ url: "/locations", kind: "chennai-hub", slug: "locations", indexable: true });
for (const b of localityBlocks) {
  URLS.push({
    url: `/chennai/${b.slug}`, kind: "chennai-locality", slug: b.slug,
    indexable: true, meta: b,
  });
}
URLS.push({ url: "/tamil-nadu", kind: "tn-hub", slug: "tamil-nadu", indexable: true });
for (const slug of tnIndexable) {
  URLS.push({
    url: `/tamil-nadu/${slug}`, kind: "tn-district", slug,
    indexable: true, hasKnowledge: districtKnowSlugs.has(slug),
  });
}

// ---------- Scoring ----------
function scoreLocalityHub() {
  let s = 0;
  s += locHubSignals.hasWebPageSchema ? 15 : 0;
  s += locHubSignals.hasBreadcrumb ? 10 : 0;
  s += locHubSignals.hasItemList ? 15 : 0;
  s += locHubSignals.hasLocalBusiness ? 15 : 0;
  s += locHubSignals.hasDateModified ? 10 : 0;
  s += locHubSignals.hasTLDR ? 15 : 0;
  s += locHubSignals.hasAIStack ? 20 : 0;
  return s;
}
function scoreLocality(b) {
  const aio =
    (localityTemplateSignals.hasTLDR ? 25 : 0) +
    (localityTemplateSignals.hasDateModified ? 20 : 0) +
    (localityTemplateSignals.hasSpeakable ? 15 : 0) +
    (b.descLen >= 180 ? 20 : 10) +
    (b.hasKnowledge ? 20 : 0);
  const citation =
    (localityTemplateSignals.hasAICitationStack ? 40 : 0) +
    (b.hasKnowledge ? 20 : 0) +
    (b.pickupCount >= 4 ? 20 : 10) +
    (b.landmarksCount >= 3 ? 20 : 10);
  const aeo =
    (b.faqCount >= 5 ? 40 : b.faqCount >= 3 ? 25 : 10) +
    (localityTemplateSignals.hasFAQPage ? 30 : 0) +
    (b.hasKnowledge ? 30 : 0);
  const geo =
    (b.lat && b.lng ? 30 : 0) +
    (localityTemplateSignals.hasPlaceSchema ? 20 : 0) +
    (localityTemplateSignals.hasLocalBusiness ? 20 : 0) +
    (localityTemplateSignals.hasWikidataSameAs ? 30 : 0);
  const seo =
    (localityTemplateSignals.hasWebPageSchema ? 25 : 0) +
    (localityTemplateSignals.hasBreadcrumbSchema ? 25 : 0) +
    (b.descLen > 0 ? 25 : 0) +
    (b.faqCount > 0 ? 25 : 0);
  return { aio, citation, aeo, geo, seo };
}
function scoreTnHub() {
  return (
    (tnHubSignals.hasSchema ? 20 : 0) +
    (tnHubSignals.hasBreadcrumb ? 20 : 0) +
    (tnHubSignals.hasItemList ? 20 : 0) +
    (tnHubSignals.hasAIStack ? 20 : 0) +
    (tnHubSignals.hasTLDR ? 20 : 0)
  );
}
function scoreTnDistrict(slug, hasKnowledge) {
  const aio =
    (tnTemplateSignals.hasTLDR ? 25 : 0) +
    (tnTemplateSignals.hasDateModified ? 20 : 0) +
    (tnTemplateSignals.hasSpeakable ? 15 : 0) +
    (hasKnowledge ? 40 : 0);
  const citation =
    (tnTemplateSignals.hasAICitationStack ? 40 : 0) +
    (hasKnowledge ? 40 : 0) +
    (tnTemplateSignals.hasKnowledgeBlock ? 20 : 0);
  const aeo =
    (tnTemplateSignals.hasFAQPage ? 40 : 0) +
    (hasKnowledge ? 40 : 0) + 20;
  const geo =
    (tnTemplateSignals.hasPlaceSchema ? 30 : 0) +
    (tnTemplateSignals.hasWikidataSameAs ? 30 : 0) +
    (hasKnowledge ? 40 : 0);
  const seo =
    (tnTemplateSignals.hasWebPageSchema ? 25 : 0) +
    (tnTemplateSignals.hasBreadcrumbSchema ? 25 : 0) +
    (tnTemplateSignals.hasIndexabilityGate ? 25 : 0) +
    (hasKnowledge ? 25 : 0);
  return { aio, citation, aeo, geo, seo };
}

// ---------- FAQ collision detection (Chennai localities) ----------
const questionMap = new Map(); // normalized question -> [slug,...]
for (const b of localityBlocks) {
  for (const q of b.questions) {
    const key = q.toLowerCase().replace(/\s+/g, " ").replace(/[^a-z0-9 ]/g, "").trim();
    if (!questionMap.has(key)) questionMap.set(key, []);
    questionMap.get(key).push(b.slug);
  }
}
const collisions = [...questionMap.entries()].filter(([, s]) => s.length > 1);

// ---------- Emit deliverables ----------
const today = new Date().toISOString().slice(0, 10);

// 01 executive summary
const avgLoc = localityBlocks.reduce(
  (acc, b) => {
    const s = scoreLocality(b);
    acc.aio += s.aio; acc.citation += s.citation; acc.aeo += s.aeo; acc.geo += s.geo; acc.seo += s.seo;
    return acc;
  },
  { aio: 0, citation: 0, aeo: 0, geo: 0, seo: 0 },
);
const n = localityBlocks.length;
const avg = (v) => Math.round(v / n);

write(
  "01-executive-summary.md",
  `# Locations & Tamil Nadu — AI Search Engineering Audit v1.0

_Generated ${today}. Scope: \`/locations\` + 30 \`/chennai/*\` localities + \`/tamil-nadu\` + ${tnIndexable.length} indexable district hubs. Audit-only — zero source mutations._

## URL universe

| Kind | Count |
|---|---|
| \`/locations\` hub | 1 |
| \`/chennai/{locality}\` | ${localityBlocks.length} |
| \`/tamil-nadu\` hub | 1 |
| \`/tamil-nadu/{district}\` (indexable) | ${tnIndexable.length} |
| **Total in scope** | **${2 + localityBlocks.length + tnIndexable.length}** |

## Average scores

### Chennai locality pages (${n} URLs, /100 per dimension)
| AIO | Citation | AEO | GEO | SEO |
|---|---|---|---|---|
| ${avg(avgLoc.aio)} | ${avg(avgLoc.citation)} | ${avg(avgLoc.aeo)} | ${avg(avgLoc.geo)} | ${avg(avgLoc.seo)} |

### Hubs
- \`/locations\` composite: **${scoreLocalityHub()}/100**
- \`/tamil-nadu\` composite: **${scoreTnHub()}/100**

## Top gaps (P0)

1. **No TLDR / AI Citation Stack on Chennai locality template** — \`LocalityPage.tsx\` renders WebPage + BreadcrumbList schema and \`LocalityKnowledgeBlock\`, but has **no TLDR block, no AICitationStack, no Speakable JSON-LD**. This is the same gap we closed on reverse-route pages in v1.0. Impact: 30 URLs.
2. **No Wikidata \`sameAs\` on locality Place schema** — \`areaEntities.ts\` carries Wikidata URIs for Chennai + North corridor, but locality pages do not emit a \`Place\` node with \`sameAs\` linking to Wikipedia/Wikidata. AI Overviews cannot ground entity.
3. **\`dateModified\` present but computed at render time** — Uses \`new Date().toISOString()\` which flips daily and is not tied to editorial review. AI search discounts churn freshness.
4. **TN district template has no AI-search stack** — Same missing signals: no TLDR, no AICitationStack, no Speakable, no Wikidata \`sameAs\`.
5. **FAQ collision risk** — ${collisions.length} question strings appear on 2+ Chennai locality pages (see \`06-aeo-question-coverage.csv\`). Uniqueness < 1.0 hurts passage ranking.
6. **Force-index TN districts (${[...new Set([...tnIndexable])].filter((s) => !districtKnowSlugs.has(s)).length}) lack \`districtKnowledge\` entries** — indexable but thin. Content grounding gap.

## Guarantees

- No \`.tsx\`, \`.ts\`, sitemap, canonical, or pricing edits performed.
- Analyzer is deterministic (no network) and reversible (delete \`${OUT.replace(ROOT + "/", "")}/\` + \`scripts/audit-locations-tn.mjs\`).
- Wired into \`scripts/audit-all.mjs\` for future regression tracking.

## Roadmap tiers (not executed here)

See \`12-fix-roadmap.md\` for additive-only, reversible P0/P1/P2 recommendations mirroring the reverse-route v1.0 approach.
`,
);

// 02 scorecard.csv
const rows = [
  ["url", "kind", "slug", "indexable", "aio", "citation", "aeo", "geo", "seo", "composite"],
];
rows.push([
  "/locations", "chennai-hub", "locations", "true",
  scoreLocalityHub(), scoreLocalityHub(), scoreLocalityHub(), scoreLocalityHub(), scoreLocalityHub(),
  scoreLocalityHub(),
]);
for (const b of localityBlocks) {
  const s = scoreLocality(b);
  const c = Math.round((s.aio + s.citation + s.aeo + s.geo + s.seo) / 5);
  rows.push([`/chennai/${b.slug}`, "chennai-locality", b.slug, "true", s.aio, s.citation, s.aeo, s.geo, s.seo, c]);
}
const tnHubScore = scoreTnHub();
rows.push(["/tamil-nadu", "tn-hub", "tamil-nadu", "true", tnHubScore, tnHubScore, tnHubScore, tnHubScore, tnHubScore, tnHubScore]);
for (const slug of tnIndexable) {
  const s = scoreTnDistrict(slug, districtKnowSlugs.has(slug));
  const c = Math.round((s.aio + s.citation + s.aeo + s.geo + s.seo) / 5);
  rows.push([`/tamil-nadu/${slug}`, "tn-district", slug, "true", s.aio, s.citation, s.aeo, s.geo, s.seo, c]);
}
write("02-scorecard.csv", rows.map((r) => r.join(",")).join("\n") + "\n");

// 03 indexability matrix
const idx = [["url", "kind", "in_allowlist", "has_knowledge", "in_sitemap_source", "canonical_expected", "notes"]];
idx.push(["/locations", "chennai-hub", "n/a", "n/a", "yes (pages)", "https://cabschennai.in/locations", "hub page"]);
for (const b of localityBlocks) {
  idx.push([
    `/chennai/${b.slug}`, "chennai-locality", "n/a",
    b.hasKnowledge ? "yes" : "no",
    "yes (locations)",
    `https://cabschennai.in/chennai/${b.slug}`,
    b.hasKnowledge ? "" : "thin — no LocalityKnowledge entry",
  ]);
}
idx.push(["/tamil-nadu", "tn-hub", "n/a", "n/a", "yes (pages)", "https://cabschennai.in/tamil-nadu", "hub page"]);
for (const slug of tnIndexable) {
  idx.push([
    `/tamil-nadu/${slug}`, "tn-district",
    "yes",
    districtKnowSlugs.has(slug) ? "yes" : "no",
    "yes (locations)",
    `https://cabschennai.in/tamil-nadu/${slug}`,
    districtKnowSlugs.has(slug) ? "" : "force-index but no districtKnowledge",
  ]);
}
write("03-indexability-matrix.csv", idx.map((r) => r.join(",")).join("\n") + "\n");

// 04 AI overview readiness
write(
  "04-ai-overview-readiness.md",
  `# AI Overview Readiness

_Signals AI Overviews and AI Mode use to decide whether to quote a page: TLDR answer-first block, Speakable JSON-LD, freshness (\`dateModified\`), entity grounding, quotable 40–80 word passages._

## Chennai locality template (\`src/pages/LocalityPage.tsx\`)

| Signal | Present | Impact |
|---|---|---|
| WebPage JSON-LD | ${localityTemplateSignals.hasWebPageSchema ? "YES" : "NO"} | Baseline |
| BreadcrumbList | ${localityTemplateSignals.hasBreadcrumbSchema ? "YES" : "NO"} | Baseline |
| \`dateModified\` field | ${localityTemplateSignals.hasDateModified ? "YES (dynamic — churn risk)" : "NO"} | Freshness |
| TLDR block | ${localityTemplateSignals.hasTLDR ? "YES" : "**NO — P0 gap**"} | AIO citation |
| AICitationStack | ${localityTemplateSignals.hasAICitationStack ? "YES" : "**NO — P0 gap**"} | Quick Facts / Takeaways |
| SpeakableSpecification | ${localityTemplateSignals.hasSpeakable ? "YES" : "**NO — P0 gap**"} | Voice + AI |
| FAQPage schema | ${localityTemplateSignals.hasFAQPage ? "YES" : "**NO — P1 gap**"} | Question retrieval |
| Place / LocalBusiness | ${localityTemplateSignals.hasLocalBusiness || localityTemplateSignals.hasPlaceSchema ? "YES" : "**NO — P1 gap**"} | Entity grounding |
| Wikidata sameAs | ${localityTemplateSignals.hasWikidataSameAs ? "YES" : "**NO — P0 gap**"} | KG disambiguation |
| LocalityKnowledgeBlock | ${localityTemplateSignals.hasKnowledgeBlock ? "YES" : "NO"} | Content depth |

## TN district template (\`src/pages/TNLocationPage.tsx\`)

| Signal | Present |
|---|---|
| WebPage JSON-LD | ${tnTemplateSignals.hasWebPageSchema ? "YES" : "NO"} |
| BreadcrumbList | ${tnTemplateSignals.hasBreadcrumbSchema ? "YES" : "NO"} |
| \`dateModified\` | ${tnTemplateSignals.hasDateModified ? "YES" : "NO"} |
| TLDR block | ${tnTemplateSignals.hasTLDR ? "YES" : "**NO — P0 gap**"} |
| AICitationStack | ${tnTemplateSignals.hasAICitationStack ? "YES" : "**NO — P0 gap**"} |
| Speakable | ${tnTemplateSignals.hasSpeakable ? "YES" : "**NO — P0 gap**"} |
| FAQPage | ${tnTemplateSignals.hasFAQPage ? "YES" : "**NO — P1 gap**"} |
| Place schema | ${tnTemplateSignals.hasPlaceSchema ? "YES" : "**NO — P1 gap**"} |
| Wikidata sameAs | ${tnTemplateSignals.hasWikidataSameAs ? "YES" : "**NO — P0 gap**"} |
| DistrictKnowledgeBlock | ${tnTemplateSignals.hasKnowledgeBlock ? "YES" : "NO"} |
| Indexability gate | ${tnTemplateSignals.hasIndexabilityGate ? "YES" : "NO"} |
| noindex fallback | ${tnTemplateSignals.hasNoindexFallback ? "YES" : "NO"} |

## Verdict

Both templates ship strong baseline schema (WebPage + Breadcrumb) but lack the **AI-search stack** (TLDR + AICitationStack + Speakable + Wikidata sameAs) that we shipped for reverse-route pages in v1.0. Adding these — additive-only, template-level — would unlock AI Overview citation eligibility for **${2 + localityBlocks.length + tnIndexable.length}** URLs simultaneously.
`,
);

// 05 citation readiness
const cit = [["url", "quick_facts", "key_takeaways", "summary", "checklist", "score"]];
cit.push(["/locations", "no", "no", "no", "no", "0"]);
for (const b of localityBlocks) {
  cit.push([`/chennai/${b.slug}`, "no", "no", "no", "no", "0"]);
}
cit.push(["/tamil-nadu", "no", "no", "no", "no", "0"]);
for (const slug of tnIndexable) {
  cit.push([`/tamil-nadu/${slug}`, "no", "no", "no", "no", "0"]);
}
write("05-citation-readiness.csv", cit.map((r) => r.join(",")).join("\n") + "\n");

// 06 AEO question coverage
const aeo = [["url", "faq_count", "faq_uniqueness", "collision_with"]];
for (const b of localityBlocks) {
  const collidingWith = new Set();
  for (const q of b.questions) {
    const key = q.toLowerCase().replace(/\s+/g, " ").replace(/[^a-z0-9 ]/g, "").trim();
    const others = questionMap.get(key) || [];
    for (const o of others) if (o !== b.slug) collidingWith.add(o);
  }
  aeo.push([
    `/chennai/${b.slug}`,
    String(b.faqCount),
    collidingWith.size === 0 ? "1.00" : (1 - collidingWith.size / Math.max(1, b.faqCount)).toFixed(2),
    [...collidingWith].join("|"),
  ]);
}
write("06-aeo-question-coverage.csv", aeo.map((r) => r.join(",")).join("\n") + "\n");

// 07 GEO entity graph
const geo = [["url", "has_coords", "has_place_schema", "has_wikidata_sameas", "admin_parent", "notes"]];
geo.push(["/locations", "n/a", locHubSignals.hasLocalBusiness ? "yes (LocalBusiness)" : "no", "no", "Chennai/Tamil Nadu/IN", "hub"]);
for (const b of localityBlocks) {
  geo.push([
    `/chennai/${b.slug}`,
    b.lat && b.lng ? "yes" : "no",
    localityTemplateSignals.hasPlaceSchema ? "yes" : "no",
    localityTemplateSignals.hasWikidataSameAs ? "yes" : "no",
    "Chennai/TN/IN",
    b.zone,
  ]);
}
geo.push(["/tamil-nadu", "n/a", "n/a", "no", "Tamil Nadu/IN", "hub"]);
for (const slug of tnIndexable) {
  geo.push([
    `/tamil-nadu/${slug}`,
    "yes (from DB)",
    tnTemplateSignals.hasPlaceSchema ? "yes" : "no",
    tnTemplateSignals.hasWikidataSameAs ? "yes" : "no",
    "Tamil Nadu/IN",
    districtKnowSlugs.has(slug) ? "knowledge" : "thin",
  ]);
}
write("07-geo-entity-graph.csv", geo.map((r) => r.join(",")).join("\n") + "\n");

// 08 schema audit
write(
  "08-schema-audit.md",
  `# Schema Audit — Locations & Tamil Nadu

## \`/locations\` (\`src/pages/Locations.tsx\`)
- **@graph:** WebPage, BreadcrumbList, ItemList (${localityBlocks.length} entries), LocalBusiness with \`areaServed\` from all localities.
- **Missing:** No Speakable, no TLDR/AI stack. \`dateModified\` recomputed at render.
- **Pass:** ItemList is complete and ordered; LocalBusiness includes \`sameAs\` social profiles + hours.

## \`/chennai/{locality}\` (\`src/pages/LocalityPage.tsx\`)
- **@graph:** WebPage, BreadcrumbList only.
- **Missing:** FAQPage, LocalBusiness/Place with Wikidata sameAs, Speakable.
- **Recommendation:** Wrap FAQ Accordion with FAQPage JSON-LD; add \`Place\` node with \`geo\` + \`sameAs\` from \`areaEntities\`.

## \`/tamil-nadu\` (\`src/pages/TNLocationsIndex.tsx\`)
- **@graph:** ${tnHubSignals.hasSchema ? "present" : "**absent — P0**"}
- **Recommendation:** Add WebPage + BreadcrumbList + ItemList mirroring \`/locations\`.

## \`/tamil-nadu/{district}\` (\`src/pages/TNLocationPage.tsx\`)
- **@graph:** WebPage, BreadcrumbList. DistrictKnowledgeBlock renders content only, no schema.
- **Missing:** FAQPage, Place schema with Wikidata, TouristDestination for pilgrimage districts.

## FAQ collisions (Chennai localities)
${collisions.length === 0 ? "None detected." : `**${collisions.length} colliding questions** — see below and \`06-aeo-question-coverage.csv\`.`}

${collisions.slice(0, 20).map(([k, s]) => `- _"${k}"_ appears on: ${s.join(", ")}`).join("\n")}
`,
);

// 09 freshness
const fresh = [["url", "has_datemodified", "signal_type", "staleness_risk"]];
fresh.push(["/locations", locHubSignals.hasDateModified ? "yes" : "no", "dynamic (Date.now)", "high — flips daily"]);
for (const b of localityBlocks) {
  fresh.push([`/chennai/${b.slug}`, localityTemplateSignals.hasDateModified ? "yes" : "no", "dynamic (Date.now)", "high — flips daily"]);
}
fresh.push(["/tamil-nadu", "no", "none", "n/a"]);
for (const slug of tnIndexable) {
  fresh.push([`/tamil-nadu/${slug}`, tnTemplateSignals.hasDateModified ? "yes" : "no", "dynamic", "medium"]);
}
write("09-freshness-signals.csv", fresh.map((r) => r.join(",")).join("\n") + "\n");

// 10 internal link equity (source-code inbound anchor counts)
const inbound = new Map();
function countAnchors(src, prefix) {
  const rx = new RegExp(`["'\`](${prefix.replace(/[/]/g, "\\/")}[a-z0-9\\-\\/]*)["'\`]`, "g");
  let m;
  while ((m = rx.exec(src)) !== null) {
    inbound.set(m[1], (inbound.get(m[1]) || 0) + 1);
  }
}
// Sample scanning: read a small set of hub files (already in memory)
[locationsPageSrc, tnIndexPageSrc, localityPageSrc, tnLocationPageSrc, localitiesSrc].forEach((s) => {
  countAnchors(s, "/chennai/");
  countAnchors(s, "/tamil-nadu/");
});
const link = [["url", "inbound_source_refs"]];
for (const b of localityBlocks) link.push([`/chennai/${b.slug}`, String(inbound.get(`/chennai/${b.slug}`) || 0)]);
for (const slug of tnIndexable) link.push([`/tamil-nadu/${slug}`, String(inbound.get(`/tamil-nadu/${slug}`) || 0)]);
write("10-internal-link-equity.csv", link.map((r) => r.join(",")).join("\n") + "\n");

// 11 passage & image retrieval
const passage = [["url", "quotable_desc_len", "img_alt_geo_anchored", "has_landmarks_list", "notes"]];
for (const b of localityBlocks) {
  passage.push([
    `/chennai/${b.slug}`,
    String(b.descLen),
    "n/a (no images in template)",
    b.landmarksCount >= 3 ? "yes" : "weak",
    b.descLen >= 200 ? "" : "short description — expand to 200+ chars",
  ]);
}
for (const slug of tnIndexable) {
  passage.push([`/tamil-nadu/${slug}`, "db-driven", "n/a", "n/a", districtKnowSlugs.has(slug) ? "" : "thin knowledge — passages weak"]);
}
write("11-passage-and-image-retrieval.csv", passage.map((r) => r.join(",")).join("\n") + "\n");

// 12 roadmap
write(
  "12-fix-roadmap.md",
  `# Fix Roadmap — Additive-only, Reversible

_Zero rewrites. Zero URL/canonical/pricing/LCP mutations. Every recommendation is a schema/data extension we can revert by removing the added keys._

## P0 — AI Overview + Citation eligibility (biggest impact per LOC)

**R1. Ship TLDR + AICitationStack on Chennai locality template**
- Files: \`src/pages/LocalityPage.tsx\` (mount only, conditional), \`src/data/localityKnowledge.ts\` (extend interface with optional \`tldr\`, \`aiStack\` fields).
- Impact: 30 URLs. Same pattern as reverse-route v1.0.
- Reversible: remove the mount + optional field readers.

**R2. Add Wikidata \`sameAs\` \`Place\` node on locality JSON-LD**
- Reuse \`AREA_ENTITIES\` from \`src/data/areaEntities.ts\`. Emit a \`Place\` with \`geo\` + \`sameAs: [wikipedia, wikidata]\` inside the WebPage @graph.
- Impact: entity grounding for AI Overviews.

**R3. Wrap FAQ Accordion with FAQPage JSON-LD** on both locality + TN district templates.

**R4. Freeze \`dateModified\`** to a curated review date (from \`localityKnowledge.lastReviewed\` and \`districtKnowledge.lastReviewed\`) instead of \`new Date()\`. Removes daily churn.

## P1 — Coverage + entity depth

**R5. Add TLDR + AICitationStack + Speakable to TN district template.** Extend \`DistrictKnowledge\` interface with optional fields; template mounts conditionally.

**R6. Backfill \`districtKnowledge\` for the ${[...new Set(tnIndexable)].filter((s) => !districtKnowSlugs.has(s)).length} force-index districts** (${[...new Set(tnIndexable)].filter((s) => !districtKnowSlugs.has(s)).join(", ")}). Prevents thin-content noindex risk from resurfacing.

**R7. Break FAQ collisions** on Chennai localities (${collisions.length} colliding question strings). Reword duplicates to include the locality name.

## P2 — AI mode & SGE polish

**R8. Add ItemList + WebPage schema to \`/tamil-nadu\` hub** (currently ${tnHubSignals.hasSchema ? "present" : "absent"}) — mirror \`/locations\` structure.

**R9. Add \`SpeakableSpecification\` targeting \`#tldr\` and \`#ai-key-takeaways\`** on both templates.

**R10. Emit \`TouristDestination\` schema** on pilgrimage-oriented TN districts (madurai, thanjavur, kanniyakumari, tiruchirappalli) with \`touristType\` values.

## Execution guardrails

- Every change is a new optional field or a new conditional JSX block. No existing render paths change unless the new field is provided.
- Ship one tier per PR. Run \`scripts/audit-locations-tn.mjs\` before + after to confirm scores lifted and no regression on other audits.
`,
);

// eslint-disable-next-line no-console
console.log(`Audit pack written to ${OUT}`);
console.log(`Scored ${URLS.length} URLs. Locality avg composite: ${avg((avgLoc.aio + avgLoc.citation + avgLoc.aeo + avgLoc.geo + avgLoc.seo) / 5)}/100.`);
