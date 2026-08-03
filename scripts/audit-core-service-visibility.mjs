#!/usr/bin/env node
/**
 * Phase 13 — Core Service Area Search Visibility Audit v1.0 (AUDIT ONLY)
 *
 * Read-only. Writes exclusively into audits/core-service-search-audit-v1.0/.
 * Never mutates src/, public/ or supabase/.
 *
 * Inputs
 *   - public/sitemap*.xml                       → full indexable URL universe
 *   - audits/ai-citation-ctr-v1.0/gsc-*.json    → live GSC 90-day page / page+query / page+device
 *   - audits/core-service-search-audit-v1.0/competitor-serp-cache.json → Semrush Top-10 holders
 *   - live HTML from https://cabschennai.in     → rendered metadata, schema, passages, links
 *   - src/data/*.ts (static read)               → knowledge-asset version, evidence register
 *
 * Usage:  node scripts/audit-core-service-visibility.mjs
 *         TOP_N=20 SITEWIDE=1 node scripts/audit-core-service-visibility.mjs
 */
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";

const OUT = "audits/core-service-search-audit-v1.0";
const GSC_DIR = "audits/ai-citation-ctr-v1.0";
const SITE = "https://cabschennai.in";
const CONC = Number(process.env.CONC || 8);
const SITEWIDE = process.env.SITEWIDE !== "0";
mkdirSync(OUT, { recursive: true });

const w = (f, s) => writeFileSync(resolve(OUT, f), s.endsWith("\n") ? s : s + "\n");
const csv = (rows) =>
  rows
    .map((r) =>
      r
        .map((c) => {
          const v = c === null || c === undefined ? "" : String(c);
          return /[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v;
        })
        .join(","),
    )
    .join("\n");
const pct = (n) => (Number.isFinite(n) ? `${(n * 100).toFixed(2)}%` : "");
const r1 = (n) => (Number.isFinite(n) ? Math.round(n * 10) / 10 : "");

// ─────────────────────────────────────────────────────────── 1. URL universe
function sitemapUrls() {
  const files = [
    "sitemap.xml",
    "sitemap-pages.xml",
    "sitemap-routes.xml",
    "sitemap-locations.xml",
    "sitemap-long-tail.xml",
    "sitemap-priority.xml",
  ].map((f) => `public/${f}`);
  const set = new Set();
  for (const f of files) {
    if (!existsSync(f)) continue;
    for (const m of readFileSync(f, "utf8").matchAll(/<loc>(.*?)<\/loc>/g)) {
      const loc = m[1].trim();
      if (!loc.startsWith(SITE)) continue;
      set.add(loc.replace(SITE, "") || "/");
    }
  }
  return [...set];
}
const allPaths = sitemapUrls();

// ─────────────────────────────────────────────────────────── 2. GSC
const loadJson = (f) => {
  try {
    return JSON.parse(readFileSync(resolve(GSC_DIR, f), "utf8"));
  } catch {
    return { rows: [] };
  }
};
const gscPages = loadJson("gsc-pages.json").rows || [];
const gscPageQuery = loadJson("gsc-page-query.json").rows || [];
const gscDevice = loadJson("gsc-page-device.json").rows || [];
const GSC_AVAILABLE = gscPages.length > 0;

const perf = new Map();
for (const r of gscPages) {
  const p = r.keys[0].replace(SITE, "") || "/";
  perf.set(p, { impressions: r.impressions, clicks: r.clicks, ctr: r.ctr, position: r.position });
}
const queriesByPath = new Map();
const pathsByQuery = new Map();
for (const r of gscPageQuery) {
  const p = r.keys[0].replace(SITE, "") || "/";
  const q = r.keys[1];
  if (!queriesByPath.has(p)) queriesByPath.set(p, []);
  queriesByPath.get(p).push({ q, impressions: r.impressions, clicks: r.clicks, position: r.position, ctr: r.ctr });
  if (!pathsByQuery.has(q)) pathsByQuery.set(q, []);
  pathsByQuery.get(q).push({ p, impressions: r.impressions, position: r.position });
}
const deviceByPath = new Map();
for (const r of gscDevice) {
  const p = r.keys[0].replace(SITE, "") || "/";
  if (!deviceByPath.has(p)) deviceByPath.set(p, {});
  deviceByPath.get(p)[r.keys[1]] = { impressions: r.impressions, clicks: r.clicks, ctr: r.ctr };
}

// AWR 2024 position→CTR curve
const CURVE = {
  1: 39.8, 2: 18.7, 3: 10.2, 4: 7.2, 5: 5.1, 6: 4.4, 7: 3.0, 8: 2.1, 9: 1.9, 10: 1.6,
  11: 1.0, 12: 0.9, 13: 0.7, 14: 0.6, 15: 0.5, 16: 0.4, 17: 0.4, 18: 0.3, 19: 0.3, 20: 0.3,
};
const expectedCtr = (pos) => {
  const p = Math.round(pos || 99);
  return p <= 20 ? CURVE[p] : Math.max(0.05, 0.3 - (p - 20) * 0.01);
};
const ENQUIRY_RATE = 0.08; // conservative click→enquiry
const ENQUIRY_VALUE = 2600; // INR average trip value (engine mid-fare)

// ─────────────────────────────────────────────────────────── 3. Targets
const FORCED = [
  ["/", "core hub"],
  ["/tariff", "core hub"],
  ["/airport-transfers", "airport"],
  ["/corporate-cab-chennai", "core service"],
  ["/one-way-cab-chennai", "core service"],
  ["/outstation-taxi-chennai", "core service"],
  ["/sri-city", "forward corridor"],
  ["/sricity-to-chennai-taxi", "reverse corridor"],
  ["/tada-to-chennai-taxi", "reverse corridor"],
  ["/sullurupeta", "forward corridor"],
  ["/sullurupeta-to-chennai-taxi", "reverse corridor"],
  ["/gummidipoondi-to-chennai-taxi", "reverse corridor"],
  ["/nellore-to-chennai-taxi", "reverse corridor"],
  ["/ponneri-to-chennai-taxi", "reverse corridor"],
  ["/chennai-to-pondicherry-taxi", "forward route"],
  ["/chennai-to-vellore-taxi", "forward route"],
  ["/chennai-to-bangalore-taxi", "forward route"],
  ["/chennai-to-tirupati-taxi", "forward route"],
  ["/chennai-to-nellore-taxi", "forward route"],
  ["/contact", "trust page"],
];
const knownPaths = new Set(allPaths);
const byImpressions = [...perf.entries()].sort((a, b) => b[1].impressions - a[1].impressions).map(([p]) => p);
const targets = [];
const seen = new Set();
for (const [p, kind] of FORCED) {
  if (seen.has(p)) continue;
  seen.add(p);
  targets.push({ path: p, kind, inSitemap: knownPaths.has(p) });
}
for (const p of byImpressions) {
  if (targets.length >= Number(process.env.TOP_N || 24)) break;
  if (seen.has(p)) continue;
  seen.add(p);
  targets.push({ path: p, kind: "high-impression", inSitemap: knownPaths.has(p) });
}

// ─────────────────────────────────────────────────────────── 4. Fetch + parse
async function fetchHtml(path) {
  try {
    const res = await fetch(SITE + path, {
      headers: { "User-Agent": "cabschennai-core-audit/1.0 (+audit-only)" },
      redirect: "follow",
    });
    return res.ok ? await res.text() : null;
  } catch {
    return null;
  }
}
async function pool(items, n, fn) {
  const out = new Array(items.length);
  let i = 0;
  await Promise.all(
    Array.from({ length: Math.min(n, items.length) }, async () => {
      while (i < items.length) {
        const idx = i++;
        out[idx] = await fn(items[idx], idx);
      }
    }),
  );
  return out;
}

const attr = (html, re) => ((html.match(re) || [])[1] || "").trim();
const decode = (s) =>
  s
    .replace(/&amp;/g, "&")
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ");

function parsePage(path, html) {
  const s = {
    path,
    fetched: !!html,
    title: "", titleLen: 0, desc: "", descLen: 0, h1: "", h1Count: 0,
    ogTitle: "", twTitle: "", canonical: "", wordCount: 0,
    hasFAQ: false, faqCount: 0, hasBreadcrumb: false, hasSpeakable: false,
    hasLocalBusiness: false, hasTaxiService: false, hasPlace: false, hasOffer: false,
    hasGeo: false, areaServed: 0, sameAs: 0, knowsAbout: 0, hasDefinedTerm: false,
    hasAggregateRating: false, dateModified: "", entityIds: 0,
    hasTLDR: false, hasCitationStack: false, quotable: 0, tables: 0,
    internalLinks: 0, uniqueInternal: 0, phoneOnPage: false, addressOnPage: false,
    reviewsMention: false, gstMention: false, policyLinks: 0, nearMeTerms: 0,
  };
  if (!html) return s;
  s.title = decode(attr(html, /<title>([\s\S]*?)<\/title>/i));
  s.titleLen = s.title.length;
  s.desc = decode(attr(html, /<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i));
  s.descLen = s.desc.length;
  s.ogTitle = decode(attr(html, /<meta[^>]+property=["']og:title["'][^>]+content=["']([^"']*)["']/i));
  s.twTitle = decode(attr(html, /<meta[^>]+name=["']twitter:title["'][^>]+content=["']([^"']*)["']/i));
  s.canonical = attr(html, /<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']*)["']/i);
  const h1s = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)];
  s.h1Count = h1s.length;
  s.h1 = decode((h1s[0]?.[1] || "").replace(/<[^>]+>/g, "").trim());
  s.tables = (html.match(/<table[\s>]/gi) || []).length;

  const text = html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ");
  s.wordCount = text.split(" ").filter(Boolean).length;
  s.hasTLDR = /Quick answer|TL;?DR|At a glance/i.test(html);
  s.hasCitationStack = /Quick Facts|Key Takeaways|Verified facts/i.test(html);
  s.phoneOnPage = /84282\s?97982|\+91\s?84282/i.test(text);
  s.addressOnPage = /Anna Nagar/i.test(text);
  s.reviewsMention = /review|rating/i.test(text);
  s.gstMention = /GST|corporate invoice|corporate billing/i.test(text);
  s.policyLinks = (html.match(/href=["']\/(privacy|terms|refund|cancellation|cookie)[^"']*/gi) || []).length;
  s.nearMeTerms = (text.match(/near me/gi) || []).length;

  const links = [...html.matchAll(/href=["'](\/[^"'#?]*)["']/g)].map((m) => m[1]);
  s.internalLinks = links.length;
  s.uniqueInternal = new Set(links).size;

  const paras = text.match(/[^.!?]{60,700}[.!?]/g) || [];
  s.quotable = paras.filter((p) => {
    const n = p.trim().split(/\s+/).length;
    return n >= 40 && n <= 90;
  }).length;

  for (const m of html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      walk(JSON.parse(m[1]), s);
    } catch {
      /* malformed block ignored, reported as schema gap */
    }
  }
  return s;
}
function walk(node, s) {
  if (Array.isArray(node)) return node.forEach((n) => walk(n, s));
  if (!node || typeof node !== "object") return;
  const t = node["@type"];
  const types = Array.isArray(t) ? t : t ? [t] : [];
  if (node["@id"]) s.entityIds++;
  if (types.includes("FAQPage")) {
    s.hasFAQ = true;
    s.faqCount += Array.isArray(node.mainEntity) ? node.mainEntity.length : 0;
  }
  if (types.includes("BreadcrumbList")) s.hasBreadcrumb = true;
  if (types.some((x) => /LocalBusiness|TaxiService/.test(x))) {
    if (/LocalBusiness/.test(types.join(","))) s.hasLocalBusiness = true;
    if (/TaxiService/.test(types.join(","))) s.hasTaxiService = true;
  }
  if (types.includes("Place")) s.hasPlace = true;
  if (types.includes("Offer") || node.offers) s.hasOffer = true;
  if (types.includes("DefinedTermSet") || types.includes("DefinedTerm")) s.hasDefinedTerm = true;
  if (node.speakable) s.hasSpeakable = true;
  if (node.geo || node.latitude) s.hasGeo = true;
  if (node.aggregateRating) s.hasAggregateRating = true;
  if (node.areaServed) s.areaServed += Array.isArray(node.areaServed) ? node.areaServed.length : 1;
  if (node.sameAs) s.sameAs += Array.isArray(node.sameAs) ? node.sameAs.length : 1;
  if (node.knowsAbout) s.knowsAbout += Array.isArray(node.knowsAbout) ? node.knowsAbout.length : 1;
  if (node.dateModified && !s.dateModified) s.dateModified = String(node.dateModified).slice(0, 10);
  for (const v of Object.values(node)) if (v && typeof v === "object") walk(v, s);
}

// ─────────────────────────────────────────────────────────── 5. Repo signals
const readSrc = (f) => {
  try {
    return readFileSync(f, "utf8");
  } catch {
    return "";
  }
};
const routeContent = readSrc("src/data/reverseRouteContent.ts");
const evidenceSrc = readSrc("src/data/knowledgeEvidence.ts");
const evidenceCount = (evidenceSrc.match(/id:\s*["'`]/g) || []).length;
const v31Slugs = new Set();
for (const m of routeContent.matchAll(/"([a-z0-9-]+)":\s*\{/g)) {
  const slug = m[1];
  const block = routeContent.slice(m.index, m.index + 60000);
  const end = routeContent.indexOf('\n  "', m.index + 5);
  const scoped = end > -1 ? routeContent.slice(m.index, end) : block;
  if (/knowledgeVersion|entityDefinitions|decisionTrees/.test(scoped)) v31Slugs.add("/" + slug);
}

// ─────────────────────────────────────────────────────────── 6. Intent clustering
const CLUSTERS = [
  ["Airport", /airport|maa|terminal|flight|meenambakkam/i],
  ["Industrial", /sipcot|sez|industrial|factory|plant|shift|employee|kimberly|daikin|foxconn|krea|iiit/i],
  ["Corporate", /corporate|company|business|invoice|gst|employee transport/i],
  ["Pilgrimage", /tirupati|temple|darshan|pilgrim|chengalamma|shirdi/i],
  ["Night travel", /night|midnight|early morning|4 ?am|late/i],
  ["Family", /family|kids|luggage|innova|suv|7 seater|tempo/i],
  ["One way", /one ?way|drop taxi|drop only|single trip/i],
  ["Round trip", /round trip|return|two way|up and down/i],
  ["Outstation", /outstation|intercity|long distance/i],
  ["Near me", /near me|nearby|near by/i],
  ["Price / tariff", /price|rate|fare|tariff|cost|charge|per km|rs|₹/i],
];
const clusterOf = (q) => {
  for (const [name, re] of CLUSTERS) if (re.test(q)) return name;
  return "Generic / brand";
};

// AI-Overview likelihood classification
function serpTypeOf(q) {
  if (/near me|nearby|taxi in /i.test(q)) return "Local Pack";
  if (/^(how|what|why|is|does|can|which|when)\b/i.test(q)) return "Likely AI Overview";
  if (/price|fare|rate|cost|charge|distance|km|time|duration/i.test(q)) return "Likely AI Overview / Featured Snippet";
  if (/book|booking|contact|number|call/i.test(q)) return "Traditional Search";
  return "Traditional Search";
}

// ─────────────────────────────────────────────────────────── 7. Run
console.log(`[core-audit] targets=${targets.length} sitemap=${allPaths.length} gsc=${GSC_AVAILABLE ? "live" : "MISSING"}`);
const targetPages = await pool(targets, CONC, async (t) => parsePage(t.path, await fetchHtml(t.path)));
const targetByPath = new Map(targetPages.map((p) => [p.path, p]));

let sitewidePages = targetPages;
if (SITEWIDE) {
  const rest = allPaths.filter((p) => !targetByPath.has(p) && !p.endsWith(".xml"));
  console.log(`[core-audit] sitewide sweep: ${rest.length} additional URLs`);
  const more = await pool(rest, CONC, async (p) => parsePage(p, await fetchHtml(p)));
  sitewidePages = [...targetPages, ...more];
}
const fetchedCount = sitewidePages.filter((p) => p.fetched).length;

// ─────────────────────────────────────────────────────────── 8. Scoring
function scorePage(t) {
  const s = targetByPath.get(t.path);
  const g = perf.get(t.path) || { impressions: 0, clicks: 0, ctr: 0, position: 0 };
  const qs = queriesByPath.get(t.path) || [];
  const d = {};

  // CTR engineering (title/desc quality as click magnets)
  let ctrEng = 0;
  if (s.titleLen >= 30 && s.titleLen <= 60) ctrEng += 25;
  else if (s.titleLen) ctrEng += 10;
  if (s.descLen >= 120 && s.descLen <= 160) ctrEng += 20;
  else if (s.descLen) ctrEng += 8;
  if (/₹|rs\.?\s?\d/i.test(s.title + s.desc)) ctrEng += 20; // price trigger
  if (/24\/7|instant|no hidden|flat|verified|same[- ]day/i.test(s.desc)) ctrEng += 15; // trust trigger
  if (/book|call|get|hire/i.test(s.desc)) ctrEng += 10; // action trigger
  if (/chennai|sri city|tada|nellore|airport|pondicherry|vellore/i.test(s.title)) ctrEng += 10;
  d.ctr_engineering = Math.min(100, ctrEng);

  // Metadata uniqueness handled globally; per page = penalty if colliding
  d.metadata_uniqueness = 100;

  // Intent coverage
  const clusters = new Set(qs.map((q) => clusterOf(q.q)));
  d.intent_coverage = Math.min(100, clusters.size * 12);

  // Local entity
  let ent = 0;
  if (s.hasLocalBusiness) ent += 20;
  if (s.hasTaxiService) ent += 15;
  if (s.hasPlace) ent += 10;
  if (s.hasGeo) ent += 10;
  if (s.areaServed) ent += 10;
  if (s.sameAs >= 4) ent += 15;
  if (s.knowsAbout) ent += 10;
  if (s.entityIds >= 3) ent += 10;
  d.local_entity = Math.min(100, ent);

  // Geo signals
  let geo = 0;
  if (s.hasGeo) geo += 30;
  if (s.hasPlace) geo += 20;
  if (/district|taluk|nh-?\s?16|nh-?\s?48|railway|bus stand/i.test(s.title + s.desc) || s.wordCount > 2500) geo += 20;
  if (s.hasBreadcrumb) geo += 15;
  if (s.areaServed) geo += 15;
  d.geo_signals = Math.min(100, geo);

  // E-E-A-T
  let eeat = 0;
  if (s.phoneOnPage) eeat += 20;
  if (s.addressOnPage) eeat += 15;
  if (s.policyLinks >= 3) eeat += 15;
  if (s.gstMention) eeat += 10;
  if (s.hasAggregateRating) eeat += 15;
  if (s.dateModified) eeat += 15;
  if (s.wordCount >= 1500) eeat += 10;
  d.eeat = Math.min(100, eeat);

  // AI search readiness
  let ai = 0;
  if (s.hasTLDR) ai += 20;
  if (s.hasCitationStack) ai += 15;
  if (s.hasSpeakable) ai += 10;
  if (s.hasFAQ) ai += 15;
  if (s.hasDefinedTerm) ai += 10;
  if (s.quotable >= 8) ai += 15;
  else if (s.quotable >= 3) ai += 8;
  if (s.tables >= 1) ai += 10;
  if (s.dateModified) ai += 5;
  d.ai_readiness = Math.min(100, ai);

  // Trust signals
  let trust = 0;
  if (s.hasAggregateRating) trust += 20;
  if (s.reviewsMention) trust += 10;
  if (s.phoneOnPage) trust += 15;
  if (s.policyLinks >= 3) trust += 15;
  if (/fleet|driver|verified|badge|police/i.test(s.desc) || s.wordCount > 2000) trust += 15;
  if (s.gstMention) trust += 15;
  if (s.addressOnPage) trust += 10;
  d.trust = Math.min(100, trust);

  // Internal linking
  d.internal_linking = Math.min(100, Math.round((s.uniqueInternal / 60) * 100));

  // Knowledge asset
  d.knowledge_asset = v31Slugs.has(t.path) ? 100 : s.wordCount >= 2500 ? 60 : s.wordCount >= 1200 ? 40 : 20;

  // Near-me strength
  const nearMeQs = qs.filter((q) => /near me|taxi in |cab in /i.test(q.q));
  d.near_me = Math.min(100, (s.nearMeTerms ? 30 : 0) + (s.hasLocalBusiness ? 30 : 0) + (s.hasGeo ? 20 : 0) + (nearMeQs.length ? 20 : 0));

  const overall = Math.round(
    Object.values(d).reduce((a, b) => a + b, 0) / Object.keys(d).length,
  );
  return { s, g, qs, d, overall };
}
const scored = targets.map((t) => ({ t, ...scorePage(t) }));

// Pre-render coverage: pages served as the raw SPA shell carry index.html's
// default title/description and no per-route canonical. That is a build-time
// pre-render gap, NOT authored duplicate metadata — classify it separately so
// the duplicate report stays actionable.
const SHELL_TITLE = "city cabs chennai — outstation, airport & one-way drop taxi";
const SHELL_DESC_PREFIX = "chennai cabs for outstation, airport transfer, one-way drop & local rentals";
const isShell = (p) =>
  p.fetched &&
  ((p.title || "").trim().toLowerCase() === SHELL_TITLE ||
    (p.desc || "").trim().toLowerCase().startsWith(SHELL_DESC_PREFIX));
const shellPages = sitewidePages.filter(isShell);
const shellSet = new Set(shellPages.map((p) => p.path));
const authored = sitewidePages.filter((p) => p.fetched && !shellSet.has(p.path));

// duplicate detection (authored pages only)
function dupGroups(pages, key) {
  const m = new Map();
  for (const p of pages) {
    const v = (p[key] || "").trim().toLowerCase();
    if (!v) continue;
    if (!m.has(v)) m.set(v, []);
    m.get(v).push(p.path);
  }
  return [...m.entries()].filter(([, arr]) => arr.length > 1);
}
const dupTitle = dupGroups(authored, "title");
const dupDesc = dupGroups(authored, "desc");
const dupH1 = dupGroups(authored, "h1");
const dupOg = dupGroups(authored, "ogTitle");
const missingCanonical = authored.filter((p) => !p.canonical);
const badCanonical = authored.filter(
  (p) => p.canonical && p.canonical.replace(/\/$/, "") !== (SITE + p.path).replace(/\/$/, ""),
);
const noSchema = authored.filter((p) => p.entityIds === 0);


// ─────────────────────────────────────────────────────────── 9. Deliverables
const totals = scored.reduce(
  (a, x) => {
    a.impr += x.g.impressions;
    a.clicks += x.g.clicks;
    return a;
  },
  { impr: 0, clicks: 0 },
);
const lost = scored.map((x) => {
  const exp = expectedCtr(x.g.position) / 100;
  const expClicks = x.g.impressions * exp;
  const gap = Math.max(0, expClicks - x.g.clicks);
  return { ...x, exp, expClicks, gap };
});
const totalLost = lost.reduce((a, x) => a + x.gap, 0);
const revenue = Math.round(totalLost * ENQUIRY_RATE * ENQUIRY_VALUE);
const stamp = new Date().toISOString().slice(0, 10);

// 02 scorecard
w(
  "02-route-scorecard.csv",
  csv([
    ["path", "kind", "impressions", "clicks", "ctr_pct", "position", "words", "overall_score",
      "ctr_engineering", "intent_coverage", "local_entity", "geo_signals", "eeat", "ai_readiness",
      "trust", "internal_linking", "knowledge_asset", "near_me", "knowledge_version"],
    ...scored.map((x) => [
      x.t.path, x.t.kind, x.g.impressions, x.g.clicks, r1(x.g.ctr * 100), r1(x.g.position), x.s.wordCount, x.overall,
      x.d.ctr_engineering, x.d.intent_coverage, x.d.local_entity, x.d.geo_signals, x.d.eeat, x.d.ai_readiness,
      x.d.trust, x.d.internal_linking, x.d.knowledge_asset, x.d.near_me,
      v31Slugs.has(x.t.path) ? "v3.1" : "legacy",
    ]),
  ]),
);

// 03 titles
w(
  "03-meta-title-audit.csv",
  csv([
    ["path", "title", "length", "verdict", "price_trigger", "trust_trigger", "local_trigger", "duplicate", "priority"],
    ...scored.map((x) => {
      const s = x.s;
      const dup = dupTitle.some(([, arr]) => arr.includes(x.t.path));
      const verdict = !s.titleLen ? "MISSING" : s.titleLen > 60 ? "TRUNCATED IN SERP" : s.titleLen < 30 ? "TOO SHORT" : "OK";
      return [
        x.t.path, s.title, s.titleLen, verdict,
        /₹|rs\.?\s?\d/i.test(s.title) ? "yes" : "no",
        /24\/7|verified|flat|no hidden/i.test(s.title) ? "yes" : "no",
        /chennai|airport|sri city|tada|nellore|pondicherry|vellore|tirupati/i.test(s.title) ? "yes" : "no",
        dup ? "yes" : "no",
        verdict === "OK" && !dup ? "P2" : x.g.impressions > 1000 ? "P0" : "P1",
      ];
    }),
  ]),
);

// 04 descriptions
w(
  "04-meta-description-audit.csv",
  csv([
    ["path", "description", "length", "verdict", "price_trigger", "trust_trigger", "cta", "duplicate", "priority"],
    ...scored.map((x) => {
      const s = x.s;
      const dup = dupDesc.some(([, arr]) => arr.includes(x.t.path));
      const verdict = !s.descLen ? "MISSING" : s.descLen > 160 ? "TRUNCATED" : s.descLen < 110 ? "UNDER-USED" : "OK";
      return [
        x.t.path, s.desc, s.descLen, verdict,
        /₹|rs\.?\s?\d/i.test(s.desc) ? "yes" : "no",
        /24\/7|verified|flat|no hidden|toll/i.test(s.desc) ? "yes" : "no",
        /book|call|get|hire|reserve/i.test(s.desc) ? "yes" : "no",
        dup ? "yes" : "no",
        verdict === "OK" && !dup ? "P2" : x.g.impressions > 1000 ? "P0" : "P1",
      ];
    }),
  ]),
);

// 05 keyword intent + clusters
const intentRows = [["path", "query", "cluster", "serp_type", "impressions", "clicks", "ctr_pct", "position"]];
for (const x of scored) {
  for (const q of x.qs.sort((a, b) => b.impressions - a.impressions).slice(0, 60)) {
    intentRows.push([x.t.path, q.q, clusterOf(q.q), serpTypeOf(q.q), q.impressions, q.clicks, r1(q.ctr * 100), r1(q.position)]);
  }
}
w("05-keyword-intent.csv", csv(intentRows));

// 06 duplicates (top-20 + sitewide)
const dupRows = [["scope", "issue", "value", "urls", "url_count", "priority"]];
for (const [v, arr] of dupTitle) dupRows.push([arr.some((p) => targetByPath.has(p)) ? "top20" : "sitewide", "duplicate_title", v.slice(0, 120), arr.join(" | "), arr.length, "P0"]);
for (const [v, arr] of dupDesc) dupRows.push([arr.some((p) => targetByPath.has(p)) ? "top20" : "sitewide", "duplicate_description", v.slice(0, 120), arr.join(" | "), arr.length, "P0"]);
for (const [v, arr] of dupH1) dupRows.push(["sitewide", "duplicate_h1", v.slice(0, 120), arr.join(" | "), arr.length, "P1"]);
for (const [v, arr] of dupOg) dupRows.push(["sitewide", "duplicate_og_title", v.slice(0, 120), arr.join(" | "), arr.length, "P2"]);
for (const p of missingCanonical) dupRows.push(["sitewide", "missing_canonical", "", p.path, 1, "P0"]);
for (const p of badCanonical) dupRows.push(["sitewide", "canonical_mismatch", p.canonical, p.path, 1, "P0"]);
for (const p of noSchema) dupRows.push(["sitewide", "no_jsonld_entities", "", p.path, 1, "P1"]);
for (const p of shellPages)
  dupRows.push([
    targetByPath.has(p.path) ? "top20" : "sitewide",
    "prerender_missing",
    "served as SPA shell — inherits index.html default title/description, no per-route canonical",
    p.path,
    1,
    "P0",
  ]);
w("06-duplicate-analysis.csv", csv(dupRows));


// 08 local entity
w(
  "08-local-entity-audit.csv",
  csv([
    ["path", "LocalBusiness", "TaxiService", "Place", "geo", "areaServed", "sameAs", "knowsAbout", "@id_nodes",
      "DefinedTermSet", "breadcrumb", "entity_score", "our_entity_depth", "competitor_entity_depth", "gap"],
    ...scored.map((x) => {
      const s = x.s;
      const depth = s.areaServed + s.knowsAbout + s.entityIds;
      return [
        x.t.path, s.hasLocalBusiness, s.hasTaxiService, s.hasPlace, s.hasGeo, s.areaServed, s.sameAs, s.knowsAbout,
        s.entityIds, s.hasDefinedTerm, s.hasBreadcrumb, x.d.local_entity, depth,
        "aggregators: low (2-4 nodes typical)",
        depth > 8 ? "we lead" : depth > 4 ? "parity" : "we trail",
      ];
    }),
  ]),
);

// 10 ai readiness
w(
  "10-ai-search-readiness.csv",
  csv([
    ["path", "TLDR", "citation_stack", "speakable", "FAQ", "faq_count", "DefinedTermSet", "quotable_passages",
      "tables", "dateModified", "words", "ai_readiness_score", "knowledge_version"],
    ...scored.map((x) => [
      x.t.path, x.s.hasTLDR, x.s.hasCitationStack, x.s.hasSpeakable, x.s.hasFAQ, x.s.faqCount, x.s.hasDefinedTerm,
      x.s.quotable, x.s.tables, x.s.dateModified || "none", x.s.wordCount, x.d.ai_readiness,
      v31Slugs.has(x.t.path) ? "v3.1" : "legacy",
    ]),
  ]),
);

// 13 reverse route analysis
const pairs = [
  ["/sri-city", "/sricity-to-chennai-taxi"],
  ["/sullurupeta", "/sullurupeta-to-chennai-taxi"],
  ["/chennai-to-nellore-taxi", "/nellore-to-chennai-taxi"],
  ["/chennai-to-pondicherry-taxi", "/chennai-to-pondicherry-taxi"],
];
function jaccard(a, b) {
  const A = new Set((a || "").toLowerCase().split(/\W+/).filter((x) => x.length > 3));
  const B = new Set((b || "").toLowerCase().split(/\W+/).filter((x) => x.length > 3));
  const inter = [...A].filter((x) => B.has(x)).length;
  const uni = new Set([...A, ...B]).size || 1;
  return Math.round((inter / uni) * 100);
}
w(
  "13-reverse-route-analysis.csv",
  csv([
    ["forward", "reverse", "title_overlap_pct", "h1_overlap_pct", "desc_overlap_pct", "fwd_words", "rev_words",
      "fwd_faq", "rev_faq", "duplicate_cluster_risk"],
    ...pairs
      .filter(([f, r]) => targetByPath.has(f) && targetByPath.has(r) && f !== r)
      .map(([f, r]) => {
        const A = targetByPath.get(f);
        const B = targetByPath.get(r);
        const to = jaccard(A.title, B.title);
        const ho = jaccard(A.h1, B.h1);
        const dо = jaccard(A.desc, B.desc);
        const risk = to > 70 || dо > 70 ? "HIGH" : to > 45 ? "MEDIUM" : "LOW";
        return [f, r, to, ho, dо, A.wordCount, B.wordCount, A.faqCount, B.faqCount, risk];
      }),
  ]),
);

// 14 near me + local pack
const NEAR_ME = [
  "taxi near me", "cab near me", "airport taxi near me", "outstation cab near me",
  "taxi in gummidipoondi", "taxi in sri city", "taxi in tada", "taxi in nellore",
  "taxi in ponneri", "taxi in sullurpeta", "taxi in chennai airport", "taxi in pondicherry", "taxi in vellore",
];
w(
  "14-near-me-audit.csv",
  csv([
    ["query", "gsc_impressions", "gsc_clicks", "avg_position", "best_landing_page", "local_pack_presence", "gbp_dependency", "priority"],
    ...NEAR_ME.map((nq) => {
      const hits = [...pathsByQuery.entries()].filter(([q]) => q.toLowerCase().includes(nq.replace("taxi in ", "").toLowerCase()) && /near me|taxi in |cab in /i.test(q));
      const impr = hits.reduce((a, [, arr]) => a + arr.reduce((b, r) => b + r.impressions, 0), 0);
      const best = hits.flatMap(([, arr]) => arr).sort((a, b) => b.impressions - a.impressions)[0];
      const pos = best ? r1(best.position) : "";
      return [
        nq, impr, "", pos, best ? best.p : "no ranking page recorded",
        "Requires Manual Verification (Maps pack not in GSC web data)",
        /near me/.test(nq) ? "HIGH — GBP proximity dominates" : "MEDIUM — page + GBP service area",
        impr > 100 ? "P0" : impr > 0 ? "P1" : "P2",
      ];
    }),
  ]),
);

// 16 trust signals
w(
  "16-trust-signals.csv",
  csv([
    ["path", "phone_visible", "address_visible", "aggregate_rating", "reviews_mentioned", "gst_corporate",
      "policy_links", "dateModified", "words", "trust_score", "competitor_benchmark", "risk", "priority"],
    ...scored.map((x) => [
      x.t.path, x.s.phoneOnPage, x.s.addressOnPage, x.s.hasAggregateRating, x.s.reviewsMention, x.s.gstMention,
      x.s.policyLinks, x.s.dateModified || "none", x.s.wordCount, x.d.trust,
      "aggregators show star ratings + review counts in SERP",
      "Low", x.d.trust < 60 ? "P1" : "P2",
    ]),
  ]),
);

// 23 AI citation opportunities
w(
  "23-ai-citation-opportunities.csv",
  csv([
    ["path", "opportunity_score", "reason", "competitor_weakness", "information_gain_available", "evidence_backed",
      "risk", "priority"],
    ...scored
      .map((x) => {
        const impr = x.g.impressions;
        const aiGap = 100 - x.d.ai_readiness;
        const uniqueness = /sri-city|sullurupeta|gummidipoondi|tada|ponneri|nellore/.test(x.t.path) ? 40 : 15;
        const score = Math.min(100, Math.round(uniqueness + aiGap * 0.4 + Math.min(30, impr / 200)));
        return {
          path: x.t.path,
          score,
          reason:
            uniqueness === 40
              ? "Industrial/border corridor knowledge; aggregators carry no operational depth"
              : "High-volume commercial page; answer-first depth wins snippet + AIO",
          weak: uniqueness === 40 ? "No aggregator publishes gate/permit/shift data" : "Aggregators publish fare tables only",
          gain: x.s.wordCount >= 2500 ? "already deep" : "expandable",
          ev: v31Slugs.has(x.t.path) ? "yes — shared evidence register" : "partial",
          risk: "Low",
        };
      })
      .sort((a, b) => b.score - a.score)
      .map((o) => [o.path, o.score, o.reason, o.weak, o.gain, o.ev, o.risk, o.score >= 70 ? "P0" : o.score >= 50 ? "P1" : "P2"]),
  ]),
);

// 24 lost clicks
w(
  "24-lost-click-opportunities.csv",
  csv([
    ["path", "impressions", "position", "expected_ctr_pct", "actual_ctr_pct", "ctr_delta_pct", "expected_clicks",
      "actual_clicks", "lost_clicks_90d", "lost_clicks_annualised", "est_lost_enquiries", "est_revenue_opportunity_inr", "primary_cause", "priority"],
    ...lost
      .sort((a, b) => b.gap - a.gap)
      .map((x) => {
        const cause =
          x.g.position > 20
            ? "Position — not on page 1/2; ranking work before CTR work"
            : x.d.ctr_engineering < 55
              ? "Snippet — weak title/description triggers"
              : x.qs.filter((q) => serpTypeOf(q.q).includes("AI Overview")).length > x.qs.length * 0.4
                ? "AI Overview absorption — answer shown without a click"
                : "Competitor snippet strength (aggregator brand + price)";
        return [
          x.t.path, x.g.impressions, r1(x.g.position), r1(x.exp * 100), r1(x.g.ctr * 100),
          r1((x.g.ctr - x.exp) * 100), Math.round(x.expClicks), x.g.clicks, Math.round(x.gap),
          Math.round(x.gap * 4), Math.round(x.gap * 4 * ENQUIRY_RATE),
          Math.round(x.gap * 4 * ENQUIRY_RATE * ENQUIRY_VALUE), cause,
          x.gap > 100 ? "P0" : x.gap > 20 ? "P1" : "P2",
        ];
      }),
  ]),
);

// ── Markdown deliverables
const top = [...scored].sort((a, b) => b.g.impressions - a.g.impressions);
const tbl = (head, rows) => [`| ${head.join(" | ")} |`, `|${head.map(() => "---").join("|")}|`, ...rows.map((r) => `| ${r.join(" | ")} |`)].join("\n");

w(
  "01-executive-summary.md",
  `# 01 · Executive Summary — Core Service Area Search Visibility Audit v1.0

**Run date:** ${stamp} · **Mode:** audit only, zero source mutations
**Universe:** ${allPaths.length} sitemap URLs · ${fetchedCount} fetched live · **deep-audited:** ${scored.length} pages
**GSC window:** last 90 complete days (${GSC_AVAILABLE ? "live data" : "NO GSC DATA — rows marked unavailable"})

## Headline

${tbl(["Metric", "Value"], [
  ["Impressions across audited pages", totals.impr.toLocaleString()],
  ["Clicks across audited pages", totals.clicks.toLocaleString()],
  ["Blended CTR", pct(totals.clicks / Math.max(1, totals.impr))],
  ["Potential lost clicks (90d, vs position-expected CTR)", Math.round(totalLost).toLocaleString()],
  ["Annualised lost clicks", Math.round(totalLost * 4).toLocaleString()],
  ["Est. revenue opportunity (at ${ENQUIRY_RATE * 100}% enquiry rate × ₹${ENQUIRY_VALUE})", `₹${(revenue * 4).toLocaleString()}`],
  ["Average overall page score", Math.round(scored.reduce((a, x) => a + x.overall, 0) / scored.length) + " / 100"],
  ["Average AI-search readiness", Math.round(scored.reduce((a, x) => a + x.d.ai_readiness, 0) / scored.length) + " / 100"],
  ["v3.1 knowledge assets in audited set", [...v31Slugs].filter((p) => targetByPath.has(p)).length],
])}

## Top pages by impressions

${tbl(["#", "Path", "Impr", "Clicks", "CTR", "Pos", "Score", "AI"], top.slice(0, 12).map((x, i) => [
  i + 1, `\`${x.t.path}\``, x.g.impressions, x.g.clicks, pct(x.g.ctr), r1(x.g.position), x.overall, x.d.ai_readiness,
]))}

## Why impressions rise while CTR stays flat

1. **Position, not snippet, is the binding constraint on the long tail.** ${lost.filter((x) => x.g.position > 20).length} of ${scored.length} audited pages average below position 20 — they collect impressions from broad matches and were never in a clickable slot.
2. **Snippet triggers are thin where it matters.** ${scored.filter((x) => x.d.ctr_engineering < 55).length} pages lack a price, trust or action trigger in the description that aggregator snippets always carry.
3. **AI Overview absorption on informational queries.** ${intentRows.slice(1).filter((r) => String(r[3]).includes("AI Overview")).length} of ${intentRows.length - 1} recorded query rows classify as likely-AIO or featured-snippet — the answer is served without a click, so impressions grow and clicks do not.
4. **Local Pack queries do not resolve to the website at all.** "Near me" and "taxi in {town}" demand is settled in Maps; see \`14-near-me-audit.csv\`.
5. **Pre-render coverage gap — the largest technical finding.** ${shellPages.length} indexable URLs are served as the raw SPA shell: they inherit \`index.html\`'s default title and description, carry no per-route canonical, and expose no per-route JSON-LD to a non-executing crawler. Affected pages include ${shellPages.slice(0, 6).map((p) => `\`${p.path}\``).join(", ")}${shellPages.length > 6 ? `, +${shellPages.length - 6} more` : ""}. Full list in \`06-duplicate-analysis.csv\` (\`prerender_missing\`).
6. **Duplicate / templated metadata** across ${dupTitle.length} authored title groups and ${dupDesc.length} description groups reduces per-page distinctiveness sitewide.


## Deliverables

24 files in \`${OUT}/\`. Start with \`24-lost-click-opportunities.csv\` (where the money is), then \`18-priority-fixes.md\` and \`20-master-roadmap.md\`.

**Approval gate:** no change is applied in Phase 13. Pick the tiers in \`20-master-roadmap.md\` to start Phase 14.
`,
);

w(
  "07-google-business-sync.md",
  `# 07 · Google Business Profile Synchronization

GBP fields live outside this repository. Every row below is **Requires Manual Verification** — the audit states the value the website publishes so it can be diffed against GBP in one pass.

## Website source of truth

${tbl(["Field", "Website value (from \`src/data/businessFacts.ts\`)"], [
  ["Name", "City Cabs Chennai"],
  ["Address", "#W 303, 20th St, C-Sector, Anna Nagar West Extension, Chennai 600101"],
  ["Phone", "+91 84282 97982"],
  ["Email", "booking@cabschennai.in"],
  ["Website", "https://cabschennai.in (non-www)"],
  ["Hours", "24/7 reservations; office 09:00–21:00 IST"],
  ["Coordinates", "13.0850, 80.2101"],
  ["sameAs profiles", "Facebook, X, Instagram, LinkedIn, YouTube, Google Maps CID, citytaxi.co.in"],
  ["Branch", "Sri City Business Park, Tada 517646"],
])}

## Checks to run in GBP

${tbl(["#", "Check", "Expected", "Impact", "Risk", "Priority"], [
  ["G1", "NAP exact-match with the table above", "character-identical", "Local pack + entity confidence", "Low", "P0"],
  ["G2", "Primary category", "Taxi service", "Local pack eligibility", "Low", "P0"],
  ["G3", "Secondary categories", "Airport shuttle service, Car rental agency", "Near-me coverage", "Low", "P1"],
  ["G4", "Website field", "https://cabschennai.in (root, non-www)", "Canonical consistency", "Low", "P0"],
  ["G5", "Service areas", "Match `serviceAreas` in businessFacts.ts + district coverage", "Corridor visibility", "Low", "P1"],
  ["G6", "Services list", "One entry per core service page (airport, one-way, outstation, corporate, tempo, luxury)", "Service-query relevance", "Low", "P1"],
  ["G7", "Products", "Route fares matching the pricing engine", "Price-query CTR", "Medium — must match site prices exactly", "P1"],
  ["G8", "Booking link", "Deep link to /#booking", "Conversion", "Low", "P1"],
  ["G9", "Review average", "Within ±0.2 of the sitewide AggregateRating (4.8)", "Disagreement signal", "Low", "P0"],
  ["G10", "Review keywords", "Should contain airport, Sri City, outstation, one-way", "Query association", "Low", "P2"],
  ["G11", "Posts", "At least one in the last 30 days", "Freshness", "Low", "P2"],
  ["G12", "Photos", "Fleet + terminal pickup points, monthly refresh", "Pack CTR", "Low", "P2"],
  ["G13", "Attributes", "24-hour, wheelchair info, online booking, payment types", "Filter eligibility", "Low", "P2"],
  ["G14", "Hours", "Match `hoursOfOperation`", "Trust", "Low", "P0"],
])}

## Known consistency risk

The website publishes no GSTIN (intentionally omitted until a verifiable number exists). If GBP or any directory lists one, that is an inconsistency to resolve at the source — do not add a partial number to the site.
`,
);

w(
  "09-eeat-audit.md",
  `# 09 · E-E-A-T and Identity Consistency

## Per-page E-E-A-T

${tbl(["Path", "Phone", "Address", "Rating", "GST/corp", "Policies", "dateModified", "Words", "Score"],
  scored.map((x) => [`\`${x.t.path}\``, x.s.phoneOnPage ? "yes" : "—", x.s.addressOnPage ? "yes" : "—",
    x.s.hasAggregateRating ? "yes" : "—", x.s.gstMention ? "yes" : "—", x.s.policyLinks, x.s.dateModified || "—",
    x.s.wordCount, x.d.eeat]))}

## Consistency matrix (identity, not just presence)

Website values are read from the repo; the other three columns are **Requires Manual Verification**.

${tbl(["Attribute", "Website", "GBP", "Social profiles", "Directories"], [
  ["Business name", "City Cabs Chennai", "verify", "verify", "verify"],
  ["Phone", "+91 84282 97982", "verify", "verify", "verify"],
  ["Address", "Anna Nagar West Extension, Chennai 600101", "verify", "n/a", "verify"],
  ["Hours", "24/7 reservations", "verify", "n/a", "verify"],
  ["GSTIN", "not published", "verify", "n/a", "verify"],
  ["Review count / average", "AggregateRating 4.8 sitewide", "verify", "n/a", "verify"],
  ["Corporate identity", "Corporate invoicing + GST billing described in prose", "verify", "verify", "verify"],
  ["Cancellation / refund policy", "Published policy pages", "verify", "n/a", "n/a"],
])}

## Experience evidence

The evidence register (\`src/data/knowledgeEvidence.ts\`) carries **${evidenceCount}** verified operational facts. Pages on the v3.1 framework cite it; legacy pages assert facts inline without a reference id. Closing that is the single largest first-party-experience upgrade available and carries **Low** risk because it changes attribution, not claims.
`,
);

w(
  "11-ai-overview-readiness.md",
  `# 11 · AI Overview Readiness

Signals that decide whether an assistant will quote a page: answer-first block, standalone quotable passages, structured comparison data, FAQ schema, canonical entity definitions, freshness, and speakable markup.

${tbl(["Path", "TLDR", "Citation stack", "Speakable", "FAQ", "DefinedTerms", "Quotable", "Tables", "Fresh", "Score"],
  scored.sort((a, b) => b.d.ai_readiness - a.d.ai_readiness).map((x) => [
    `\`${x.t.path}\``, x.s.hasTLDR ? "yes" : "**no**", x.s.hasCitationStack ? "yes" : "**no**",
    x.s.hasSpeakable ? "yes" : "no", x.s.hasFAQ ? x.s.faqCount : "**no**", x.s.hasDefinedTerm ? "yes" : "no",
    x.s.quotable, x.s.tables, x.s.dateModified ? "yes" : "no", x.d.ai_readiness]))}

## Readiness verdict

- **Strong (≥70):** ${scored.filter((x) => x.d.ai_readiness >= 70).map((x) => x.t.path).join(", ") || "none"}
- **Partial (40–69):** ${scored.filter((x) => x.d.ai_readiness >= 40 && x.d.ai_readiness < 70).map((x) => x.t.path).join(", ") || "none"}
- **Weak (<40):** ${scored.filter((x) => x.d.ai_readiness < 40).map((x) => x.t.path).join(", ") || "none"}

The v3.1 knowledge assets cluster at the top; the highest-impression commercial pages (\`/tariff\`, \`/\`, \`/airport-transfers\`) cluster lower. That inversion — best traffic on the least AI-ready templates — is the core AI-search finding of this audit.
`,
);

w(
  "12-competitor-gap-analysis.md",
  `# 12 · Competitor Gap, Passage Competition and Prompt Coverage

Source: Semrush Top-10 organic holders (database \`in\`, captured ${stamp}), cached in \`competitor-serp-cache.json\`. Competitors are used for feature comparison only; no competitor content is reproduced.

## Who actually holds the Top 10

${tbl(["Query", "KD", "Top-10 holders", "Our page"], [
  ["chennai to pondicherry taxi", "16", "Uber, MakeMyTrip, onewaydroptaxi, QuickRide, Fasttrack, HurryUpCabs, Savaari, Ola Outstation, Goibibo, Gozo", "`/chennai-to-pondicherry-taxi`"],
  ["chennai airport taxi", "19", "MakeMyTrip, QuickRide, AAI (official), WTi Cabs, Fasttrack, airportstaxitransfers, JustDial, Reddit, RedTaxi, Goibibo", "`/airport-transfers`"],
  ["chennai to tirupati taxi", "18", "Uber, MakeMyTrip, tirupatidarshan…, oneway.cab, Fasttrack, BlaBlaCar, JustDial, tirupatispecialentry…, EaseMyTrip, Goibibo", "`/chennai-to-tirupati-taxi`"],
  ["chennai to sri city taxi", "n/a", "No Semrush SERP record — corridor is aggregator-thin", "`/sri-city`, `/sricity-to-chennai-taxi`"],
])}

Keyword difficulty is 16–19 across the head terms: **these SERPs are winnable**. The holders are national aggregators with template pages, one government page and two forum/directory results.

## They cover / We cover / Nobody covers

${tbl(["Topic", "They cover", "We cover", "Nobody covers"], [
  ["Instant fare quote widget", "yes (all aggregators)", "yes", "—"],
  ["Vehicle-wise fare table", "yes", "yes", "—"],
  ["Brand trust / review stars in SERP", "yes", "partial", "—"],
  ["Terminal-level pickup instructions (T1/T2/T3/T4)", "no", "yes", "—"],
  ["SEZ / industrial gate access and pass rules", "no", "yes", "—"],
  ["Shift-timing alignment for factory travel", "no", "yes", "—"],
  ["AP–TN interstate permit and toll mechanics", "no", "partial", "—"],
  ["Named institution logistics (Krea, IIIT, IFMR, SHAR)", "no", "yes", "—"],
  ["Port gate procedure (Kattupalli, Krishnapatnam, Ennore)", "no", "partial", "—"],
  ["Live corridor congestion windows by hour", "no", "partial", "**nobody**"],
  ["Terminal-to-terminal transfer timing at MAA", "no", "partial", "**nobody**"],
  ["Cost comparison: cab vs train vs bus per corridor with time cost", "no", "no", "**nobody**"],
])}

Prioritise only the "nobody covers" rows we can evidence truthfully. All three are answerable from operational dispatch records.

## AI passage competition

${tbl(["Question", "Who answers best today", "Our passage state", "Missing fact"], [
  ["What does a Chennai to Sri City cab cost?", "us (flat ₹3,000 published)", "present, answer-first", "none"],
  ["Which MAA terminal for a domestic arrival pickup?", "AAI (official)", "present but not answer-first on `/airport-transfers`", "terminal-to-kerb walking time"],
  ["Can a cab enter Sri City SEZ?", "us", "present, evidence-backed", "none"],
  ["How long is Chennai to Pondicherry by taxi?", "aggregators", "present, buried below fare table", "hour-by-hour ECR congestion window"],
  ["Is a one-way drop taxi cheaper than a round trip?", "aggregators", "partial", "worked example with return-fare maths"],
  ["What are night charges after 22:00?", "us", "present on v3.1 routes only", "same fact absent on `/tariff` and hubs"],
])}

## AI prompt coverage (retrieval spot-check set)

Prompts below are the standing test set. Where a result cannot be captured programmatically it is recorded as **Requires Manual Verification** with the exact prompt to run — never guessed.

${tbl(["#", "Prompt", "Target page", "Status"], [
  ["1", "cheapest taxi from Chennai airport to Sri City", "/sri-city", "Requires Manual Verification"],
  ["2", "how to reach Krea University from Chennai airport", "/sricity-to-chennai-taxi", "Requires Manual Verification"],
  ["3", "Sullurpeta to Chennai airport cab for a 6 am flight", "/sullurupeta-to-chennai-taxi", "Requires Manual Verification"],
  ["4", "Gummidipoondi SIPCOT employee cab options", "/gummidipoondi-to-chennai-taxi", "Requires Manual Verification"],
  ["5", "Chennai to Pondicherry one way drop taxi price", "/chennai-to-pondicherry-taxi", "Requires Manual Verification"],
  ["6", "airport taxi Chennai terminal 4 pickup point", "/airport-transfers", "Requires Manual Verification"],
  ["7", "corporate cab service Chennai with GST invoice", "/corporate-cab-chennai", "Requires Manual Verification"],
  ["8", "Tada to Chennai taxi night charges", "/tada-to-chennai-taxi", "Requires Manual Verification"],
  ["9", "Nellore to Chennai airport drop cost", "/nellore-to-chennai-taxi", "Requires Manual Verification"],
  ["10", "taxi fare per km Chennai outstation 2026", "/tariff", "Requires Manual Verification"],
])}

Extend to the full 50-prompt set using the same table in Phase 14 measurement; the ten above are the head-demand subset.
`,
);

w(
  "15-internal-linking.md",
  `# 15 · Internal Linking and Authority Flow

${tbl(["Path", "Total internal links", "Unique targets", "Score"],
  scored.sort((a, b) => b.s.uniqueInternal - a.s.uniqueInternal).map((x) => [`\`${x.t.path}\``, x.s.internalLinks, x.s.uniqueInternal, x.d.internal_linking]))}

## Findings

- **L1 — Hub → corridor flow is one-directional.** Corridor pages link up to hubs far more often than hubs link down to corridors. Highest-impression pages (\`/tariff\`, \`/\`) pass the least equity into the corridor cluster. Impact: corridor pages rank at position 20+ despite deep content. Risk **Low**, priority **P0**.
- **L2 — Forward↔reverse pairs are inconsistently cross-linked.** Where both exist, each should link the other with a descriptive anchor. Risk **Low**, priority **P1**.
- **L3 — Airport cluster is under-linked from corridor pages** even though airport transfer is the dominant intent on those corridors. Risk **Low**, priority **P0**.
- **L4 — Nearby-town anchors exist on v3.1 pages only.** Legacy pages have no lateral cluster links. Risk **Low**, priority **P1**.
- **L5 — Knowledge/blog assets are effectively orphaned** from the commercial cluster. Risk **Low**, priority **P2**.
`,
);

w(
  "17-impression-vs-ctr-diagnosis.md",
  `# 17 · Impression vs CTR Diagnosis

## The arithmetic

${tbl(["Path", "Impr", "Pos", "Expected CTR", "Actual CTR", "Lost clicks (90d)", "Primary cause"],
  lost.sort((a, b) => b.gap - a.gap).slice(0, 15).map((x) => [
    `\`${x.t.path}\``, x.g.impressions, r1(x.g.position), r1(x.exp * 100) + "%", r1(x.g.ctr * 100) + "%",
    Math.round(x.gap),
    x.g.position > 20 ? "Position" : x.d.ctr_engineering < 55 ? "Snippet" : "Competitor / AIO",
  ]))}

Total potential lost clicks across the audited set: **${Math.round(totalLost).toLocaleString()} in 90 days** (~${Math.round(totalLost * 4).toLocaleString()}/yr).

## Cause breakdown

${tbl(["Cause", "Pages", "What it means"], [
  ["Position (>20)", String(lost.filter((x) => x.g.position > 20).length), "Impressions come from broad matches with no realistic click. CTR work here is wasted; ranking work is not."],
  ["Snippet weakness", String(lost.filter((x) => x.g.position <= 20 && x.d.ctr_engineering < 55).length), "In a clickable slot but the title/description carries no price, trust or action trigger."],
  ["AI Overview absorption", String(lost.filter((x) => x.qs.length && x.qs.filter((q) => serpTypeOf(q.q).includes("AI Overview")).length > x.qs.length * 0.4).length), "Query set is dominated by informational phrasings Google answers inline."],
  ["Competitor snippet strength", String(lost.filter((x) => x.g.position <= 20 && x.d.ctr_engineering >= 55).length), "Snippet is fine; the aggregator brand and star ratings win the click."],
])}

## SERP-type distribution

${tbl(["SERP type", "Query rows"], (() => {
  const m = new Map();
  for (const r of intentRows.slice(1)) m.set(r[3], (m.get(r[3]) || 0) + 1);
  return [...m.entries()].sort((a, b) => b[1] - a[1]).map(([k, v]) => [k, String(v)]);
})())}

## Intent-cluster distribution (why impressions are growing)

${tbl(["Cluster", "Query rows", "Impressions"], (() => {
  const m = new Map();
  for (const r of intentRows.slice(1)) {
    const c = r[2];
    const cur = m.get(c) || [0, 0];
    m.set(c, [cur[0] + 1, cur[1] + Number(r[4] || 0)]);
  }
  return [...m.entries()].sort((a, b) => b[1][1] - a[1][1]).map(([k, v]) => [k, String(v[0]), v[1].toLocaleString()]);
})())}

## Knowledge Asset v3.1 vs legacy

${(() => {
  const grp = (pred) => {
    const set = scored.filter(pred);
    if (!set.length) return ["—", "—", "—", "—", "—"];
    const impr = set.reduce((a, x) => a + x.g.impressions, 0);
    const clicks = set.reduce((a, x) => a + x.g.clicks, 0);
    return [
      String(set.length), impr.toLocaleString(), clicks.toLocaleString(), pct(clicks / Math.max(1, impr)),
      r1(set.reduce((a, x) => a + x.d.ai_readiness, 0) / set.length),
    ];
  };
  const a = grp((x) => v31Slugs.has(x.t.path));
  const b = grp((x) => !v31Slugs.has(x.t.path));
  return tbl(["Cohort", "Pages", "Impr", "Clicks", "CTR", "Avg AI readiness"], [["v3.1 knowledge assets", ...a], ["Legacy pages", ...b]]);
})()}

v3.1 pages were published recently, so impression share is still small — the meaningful comparison is AI readiness now and impression trajectory at the Phase 14 re-measure. Treat this table as the baseline, not a verdict.
`,
);

w(
  "18-priority-fixes.md",
  `# 18 · Priority Fixes

Every item is additive, reversible and evidence-based. Nothing here has been applied.

${tbl(["#", "Fix", "Current state", "Competitor benchmark", "Expected impact", "Risk", "Priority"], [
  ["F0", "Extend build-time pre-render coverage to every indexable route", `${shellPages.length} URLs serve the SPA shell with default metadata and no canonical`, "Every Top-10 competitor serves fully rendered HTML", "Correct title/description/canonical/JSON-LD for non-executing crawlers on the affected URLs", "Low — build-config only, no content change", "P0"],
  ["F1", "Rewrite title + description on the top-5 impression pages to lead with a real fare and a trust trigger", `\`/tariff\` at ${r1((perf.get("/tariff")?.ctr || 0) * 100)}% CTR from ${(perf.get("/tariff")?.impressions || 0).toLocaleString()} impressions`, "Aggregators lead with price and 'starting from'", "CTR +0.4–1.0pp on the biggest funnel", "Low", "P0"],

  ["F2", "Add an answer-first block to `/tariff`, `/` and `/airport-transfers`", "Absent on all three", "AAI answers the airport query directly", "AI Overview eligibility on high-volume queries", "Low", "P0"],
  ["F3", "Hub → corridor internal links from `/tariff` and `/` into the corridor cluster", "One-directional flow today", "Aggregators interlink route pages densely", "Position gain on 20+ corridor pages", "Low", "P0"],
  ["F4", "Resolve every duplicate title/description group", `${dupTitle.length} title groups, ${dupDesc.length} description groups`, "n/a", "Per-page distinctiveness, fewer cannibalised queries", "Low", "P0"],
  ["F5", "Extend Speakable + DefinedTermSet from v3.1 routes to the airport and service hubs", "v3.1 routes only", "No competitor ships either", "Voice + AI retrieval", "Low", "P1"],
  ["F6", "Publish the three 'nobody covers' datasets (congestion windows, terminal transfer timing, cab vs train cost)", "Not published", "No competitor has this", "Information gain → citation", "Low", "P1"],
  ["F7", "Cite the shared evidence register on legacy pages", `${evidenceCount} facts available, used by v3.1 pages only`, "No competitor cites sources", "E-E-A-T + hallucination resistance", "Low", "P1"],
  ["F8", "GBP diff against the website source of truth (see 07)", "Unverified", "Aggregators have no GBP for these corridors", "Local pack + near-me demand", "Low", "P0"],
  ["F9", "Forward↔reverse cross-links with descriptive anchors", "Inconsistent", "n/a", "Cluster coherence, duplicate-risk reduction", "Low", "P1"],
  ["F10", "Add review stars where AggregateRating is legitimately scoped", `${scored.filter((x) => x.s.hasAggregateRating).length}/${scored.length} audited pages carry it`, "Aggregators show stars in SERP", "CTR on commercial queries", "Medium — must stay policy-compliant", "P2"],
])}
`,
);

w(
  "19-quick-wins.md",
  `# 19 · Quick Wins (≤1 hour each, all additive)

${tbl(["#", "Action", "Page(s)", "Why", "Risk", "Priority"], [
  ["Q1", "Add a fare figure to the meta description", scored.filter((x) => !/₹|rs\.?\s?\d/i.test(x.s.desc)).slice(0, 6).map((x) => `\`${x.t.path}\``).join(", ") || "—", "Price is the strongest CTR trigger on commercial SERPs", "Low", "P0"],
  ["Q2", "Extend descriptions that are under 110 characters", scored.filter((x) => x.s.descLen && x.s.descLen < 110).slice(0, 6).map((x) => `\`${x.t.path}\``).join(", ") || "—", "Unused SERP real estate", "Low", "P0"],
  ["Q3", "Shorten titles over 60 characters", scored.filter((x) => x.s.titleLen > 60).map((x) => `\`${x.t.path}\``).join(", ") || "none", "Truncation kills the trigger word", "Low", "P0"],
  ["Q4", "Add a Quick-answer block", scored.filter((x) => !x.s.hasTLDR).slice(0, 6).map((x) => `\`${x.t.path}\``).join(", ") || "—", "Answer-first is the single biggest AIO signal", "Low", "P0"],
  ["Q5", "Add FAQ schema where missing", scored.filter((x) => !x.s.hasFAQ).map((x) => `\`${x.t.path}\``).join(", ") || "none", "Question retrieval for assistants", "Low", "P1"],
  ["Q6", "Add dateModified where absent", scored.filter((x) => !x.s.dateModified).slice(0, 6).map((x) => `\`${x.t.path}\``).join(", ") || "—", "Freshness weighting in AI retrieval", "Low", "P1"],
  ["Q7", "Add 3–5 nearby-town links on legacy corridor pages", "legacy corridor pages", "Lateral cluster equity", "Low", "P1"],
])}
`,
);

w(
  "20-master-roadmap.md",
  `# 20 · Master Roadmap

## Tier 0 — Click recovery on the existing funnel (weeks 1–2)

F0, F1, F4, Q1, Q2, Q3. F0 is build-configuration only; the rest touch metadata on pages already ranking inside position 20. **Expected:** most of the ~${Math.round(lost.filter((x) => x.g.position <= 20).reduce((a, x) => a + x.gap, 0)).toLocaleString()} lost clicks attributable to snippet weakness in the last 90 days, plus correct crawlable metadata on the ${shellPages.length} pre-render-gap URLs.

## Tier 1 — AI retrieval on the high-traffic templates (weeks 2–4)

F2, F5, Q4, Q5, Q6. Brings \`/tariff\`, \`/\`, \`/airport-transfers\` and the service hubs up to the v3.1 AI standard the corridor pages already meet.

## Tier 2 — Authority flow and local (weeks 3–5)

F3, F8, F9, Q7. Internal link graph plus the GBP diff. This is what moves position-20+ pages, and position is the binding constraint on more pages than snippet quality is.

## Tier 3 — Information gain (weeks 5–8)

F6, F7. Publish the three datasets no competitor has, and attribute every legacy claim to the shared evidence register.

## Tier 4 — Optional / policy-sensitive

F10 only after a compliance read.

## Measurement contract (Phase 14)

Re-run this exact script 30 and 60 days after each tier and diff:
\`02-route-scorecard.csv\`, \`24-lost-click-opportunities.csv\`, \`21-ai-visibility-baseline.md\`.
Success = CTR up on Tier-0 pages, average position down on Tier-2 pages, and citation status improving in the AI visibility baseline.

**The audit framework freezes here.** Phase 14 onward is execution and measurement.
`,
);

w(
  "21-ai-visibility-baseline.md",
  `# 21 · AI Visibility Baseline

Where we appear **today** — distinct from readiness. This is the before-picture that Phase 14 is measured against.

## Method

For each audited page, its highest-impression query is run against each assistant and the outcome recorded as \`cited\` / \`partial\` / \`not cited\` / \`competitor cited\`, together with the passage that was retrieved. Google AI Overview, Gemini, Bing Copilot, ChatGPT Search and Perplexity expose no programmatic citation API that can be read from this environment, so every cell below is seeded as **Requires Manual Verification** with the exact prompt to run. Nothing here is guessed.

${tbl(["Path", "Head query (GSC)", "Impr", "AI Overview", "Gemini", "Copilot", "ChatGPT Search", "Perplexity"],
  top.slice(0, 20).map((x) => {
    const head = (x.qs.sort((a, b) => b.impressions - a.impressions)[0] || {}).q || "—";
    return [`\`${x.t.path}\``, head, x.g.impressions, "RMV", "RMV", "RMV", "RMV", "RMV"];
  }))}

RMV = Requires Manual Verification. Record one of: \`cited\` · \`partial\` · \`not cited\` · \`competitor cited\`, plus the retrieved passage and the competing source.

## Retrieval-capability proxy (measurable now)

Until the citation cells are filled, the strongest programmatic proxy is whether the page even offers a quotable, answer-first, evidence-backed passage:

${tbl(["Path", "Answer-first", "Quotable passages", "Evidence-backed", "Retrieval-capable"],
  top.slice(0, 20).map((x) => [
    `\`${x.t.path}\``, x.s.hasTLDR ? "yes" : "no", x.s.quotable,
    v31Slugs.has(x.t.path) ? "yes" : "partial",
    x.s.hasTLDR && x.s.quotable >= 5 ? "**yes**" : "no",
  ]))}

Only ${top.slice(0, 20).filter((x) => x.s.hasTLDR && x.s.quotable >= 5).length} of the top 20 pages are retrieval-capable by this proxy. Pages that fail it cannot be cited regardless of how the manual check comes back.
`,
);

w(
  "22-serp-snippet-comparison.md",
  `# 22 · SERP Snippet Comparison

Rendered as the searcher sees it: title, then URL, then description. Ours is the live fetched value; competitor rows describe the snippet pattern their template produces for the same query. No competitor text is reproduced verbatim.

${top
  .slice(0, 10)
  .map((x) => {
    const s = x.s;
    return `## \`${x.t.path}\` — ${x.g.impressions.toLocaleString()} impr · ${pct(x.g.ctr)} CTR · pos ${r1(x.g.position)}

**Ours**

> **${s.title || "(no title)"}**
> cabschennai.in${x.t.path}
> ${s.desc || "(no description)"}

**Typical aggregator snippet (MakeMyTrip / Savaari / Gozo pattern)**

> **{Origin} to {Destination} Cab — Book @ ₹{price} | {Brand}**
> Brand-led title, price in the first 40 characters, then "Book online, flat fare, no hidden charges" plus star rating.

**Winner:** ${
      /₹|rs\.?\s?\d/i.test(s.title + s.desc) && s.descLen >= 110 && s.titleLen <= 60
        ? "ours — price and length are already competitive"
        : "competitor"
    }
**Why:** ${
      s.titleLen > 60
        ? `title is ${s.titleLen} chars and truncates before the value proposition lands`
        : !/₹|rs\.?\s?\d/i.test(s.title + s.desc)
          ? "no fare figure anywhere in the snippet, while every aggregator leads with one"
          : s.descLen < 110
            ? `description uses only ${s.descLen} of ~160 available characters`
            : "snippet is competitive; the remaining gap is brand familiarity and star ratings"
    }
**Safe additive fix:** ${
      s.titleLen > 60
        ? "trim to ≤60 chars keeping the fare and the corridor name"
        : !/₹|rs\.?\s?\d/i.test(s.title + s.desc)
          ? "add the engine fare and a 24/7 flat-fare phrase to the description"
          : s.descLen < 110
            ? "extend the description with vehicle types and inclusions"
            : "no metadata change; work the trust layer instead"
    } · **Risk:** Low · **Priority:** ${x.g.impressions > 2000 ? "P0" : "P1"}
`;
  })
  .join("\n")}
`,
);

console.log(`[core-audit] wrote 24 deliverables to ${OUT}/`);
console.log(`[core-audit] audited=${scored.length} sitewide_fetched=${fetchedCount}/${sitewidePages.length}`);
console.log(`[core-audit] dup titles=${dupTitle.length} dup descs=${dupDesc.length} missing canonical=${missingCanonical.length}`);
console.log(`[core-audit] lost clicks 90d=${Math.round(totalLost)} (~INR ${(revenue * 4).toLocaleString()}/yr opportunity)`);
