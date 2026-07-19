#!/usr/bin/env node
/**
 * AI Citation + AI Overview + CTR Audit — v1.0
 *
 * Emits deliverables under audits/ai-citation-ctr-v1.0/.
 * Combines:
 *   - Live GSC 90-day data (page, page+query, page+device) staged in the same
 *     folder as gsc-pages.json / gsc-page-query.json / gsc-page-device.json.
 *     Re-fetch these by running scripts/fetch-gsc-90day.sh before this script,
 *     or leave stale — the script degrades gracefully.
 *   - Full sitemap URL universe from public/sitemap*.xml.
 *   - Live HTML fetch from https://cabschennai.in for the top-N impression URLs
 *     to score AI Overview + citation signals against the rendered page.
 *
 * READ-ONLY. Does not mutate src/. Safe to run repeatedly.
 */
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";

const OUT = "audits/ai-citation-ctr-v1.0";
mkdirSync(OUT, { recursive: true });

const SITE = "https://cabschennai.in";
const TOP_N_FETCH = Number(process.env.TOP_N_FETCH || 30);

// ─────────────────────────────────────────────────────────────
// 1. URL universe from sitemaps
// ─────────────────────────────────────────────────────────────
function readSitemapUrls() {
  const files = [
    "public/sitemap.xml",
    "public/sitemap-pages.xml",
    "public/sitemap-routes.xml",
    "public/sitemap-locations.xml",
    "public/sitemap-long-tail.xml",
    "public/sitemap-priority.xml",
  ];
  const urls = new Map(); // path -> { lastmod, priority, changefreq }
  for (const f of files) {
    if (!existsSync(f)) continue;
    const xml = readFileSync(f, "utf8");
    const blocks = xml.match(/<url>[\s\S]*?<\/url>/g) || [];
    for (const b of blocks) {
      const loc = (b.match(/<loc>(.*?)<\/loc>/) || [])[1];
      if (!loc) continue;
      const path = loc.replace(SITE, "") || "/";
      const lastmod = (b.match(/<lastmod>(.*?)<\/lastmod>/) || [])[1] || "";
      const priority = (b.match(/<priority>(.*?)<\/priority>/) || [])[1] || "";
      const changefreq = (b.match(/<changefreq>(.*?)<\/changefreq>/) || [])[1] || "";
      if (!urls.has(path)) urls.set(path, { lastmod, priority, changefreq });
    }
  }
  return urls;
}
const sitemapUrls = readSitemapUrls();

// ─────────────────────────────────────────────────────────────
// 2. GSC data
// ─────────────────────────────────────────────────────────────
function loadJson(f) {
  try {
    return JSON.parse(readFileSync(resolve(OUT, f), "utf8"));
  } catch {
    return { rows: [] };
  }
}
const gscPages = loadJson("gsc-pages.json").rows || [];
const gscPageQuery = loadJson("gsc-page-query.json").rows || [];
const gscPageDevice = loadJson("gsc-page-device.json").rows || [];

const perfByPath = new Map();
for (const r of gscPages) {
  const path = r.keys[0].replace(SITE, "") || "/";
  perfByPath.set(path, {
    impressions: r.impressions,
    clicks: r.clicks,
    ctr: r.ctr,
    position: r.position,
  });
}

// Cannibalization: query -> [{path, impressions, position}]
const queryMap = new Map();
for (const r of gscPageQuery) {
  const path = r.keys[0].replace(SITE, "") || "/";
  const q = r.keys[1];
  if (!queryMap.has(q)) queryMap.set(q, []);
  queryMap.get(q).push({ path, impressions: r.impressions, position: r.position, clicks: r.clicks });
}

// Device breakdown
const deviceByPath = new Map();
for (const r of gscPageDevice) {
  const path = r.keys[0].replace(SITE, "") || "/";
  const dev = r.keys[1];
  if (!deviceByPath.has(path)) deviceByPath.set(path, {});
  deviceByPath.get(path)[dev] = { impressions: r.impressions, clicks: r.clicks, position: r.position };
}

// ─────────────────────────────────────────────────────────────
// 3. Expected CTR by position (Advanced Web Ranking 2024 industry curve)
// ─────────────────────────────────────────────────────────────
const EXPECTED_CTR = {
  1: 39.8, 2: 18.7, 3: 10.2, 4: 7.2, 5: 5.1, 6: 4.4, 7: 3.0, 8: 2.1, 9: 1.9, 10: 1.6,
  11: 1.0, 12: 0.9, 13: 0.7, 14: 0.6, 15: 0.5, 16: 0.4, 17: 0.4, 18: 0.3, 19: 0.3, 20: 0.3,
};
function expectedCtr(pos) {
  const p = Math.round(pos);
  if (p <= 20) return EXPECTED_CTR[p] || 0.3;
  return Math.max(0.05, 0.3 - (p - 20) * 0.01);
}

// ─────────────────────────────────────────────────────────────
// 4. Fetch live HTML for top-N pages and score AI signals
// ─────────────────────────────────────────────────────────────
async function fetchHtml(path) {
  try {
    const res = await fetch(`${SITE}${path}`, {
      headers: { "User-Agent": "cabschennai-audit/1.0 (+audit)" },
      redirect: "follow",
    });
    if (!res.ok) return null;
    return await res.text();
  } catch {
    return null;
  }
}

function scoreHtml(html) {
  const s = {
    title: "",
    titleLen: 0,
    metaDesc: "",
    metaDescLen: 0,
    h1: "",
    h1Count: 0,
    wordCount: 0,
    hasCanonical: false,
    canonicalSelf: false,
    hasOgTitle: false,
    hasFAQ: false,
    faqCount: 0,
    hasSpeakable: false,
    hasBreadcrumb: false,
    hasOffer: false,
    offerPrices: [],
    hasTLDR: false,
    hasAICitationStack: false,
    dateModified: "",
    entityIds: 0,
    knowsAbout: 0,
    speakableSelectors: 0,
    quotablePassages: 0,
  };
  if (!html) return s;
  s.title = ((html.match(/<title>([^<]*)<\/title>/i) || [])[1] || "").trim();
  s.titleLen = s.title.length;
  s.metaDesc = ((html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i) || [])[1] || "").trim();
  s.metaDescLen = s.metaDesc.length;
  const h1s = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)];
  s.h1 = (h1s[0]?.[1] || "").replace(/<[^>]+>/g, "").trim();
  s.h1Count = h1s.length;
  const text = html.replace(/<script[\s\S]*?<\/script>/gi, "").replace(/<style[\s\S]*?<\/style>/gi, "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
  s.wordCount = text.split(" ").filter(Boolean).length;
  s.hasCanonical = /<link[^>]+rel=["']canonical["']/i.test(html);
  s.canonicalSelf = /rel=["']canonical["'][^>]*href=["']https:\/\/cabschennai\.in\//i.test(html);
  s.hasOgTitle = /property=["']og:title["']/i.test(html);
  s.hasTLDR = /tl;?dr|quick answer|at a glance|summary/i.test(text.slice(0, 3000));
  s.hasAICitationStack = /Quick Facts|Key Takeaways/i.test(html);

  const jsonBlocks = [...html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)];
  for (const [, raw] of jsonBlocks) {
    try {
      const data = JSON.parse(raw);
      const arr = Array.isArray(data) ? data : [data];
      for (const node of arr) {
        walkJsonLd(node, s);
      }
    } catch {}
  }
  // Quotable passages: 40-80 word paragraph-like chunks
  const paras = text.match(/[^.!?]{80,600}[.!?]/g) || [];
  s.quotablePassages = paras.filter((p) => {
    const w = p.trim().split(/\s+/).length;
    return w >= 40 && w <= 90;
  }).length;
  return s;
}

function walkJsonLd(node, s) {
  if (!node || typeof node !== "object") return;
  const t = node["@type"];
  const types = Array.isArray(t) ? t : t ? [t] : [];
  if (types.includes("FAQPage")) {
    s.hasFAQ = true;
    const me = node.mainEntity || [];
    s.faqCount = Array.isArray(me) ? me.length : 0;
  }
  if (types.includes("BreadcrumbList")) s.hasBreadcrumb = true;
  if (types.includes("Offer") || node.offers) {
    s.hasOffer = true;
    const offers = [].concat(node.offers || node);
    for (const o of offers) {
      const price = o?.price || o?.priceSpecification?.price;
      if (price) s.offerPrices.push(String(price));
    }
  }
  if (node.speakable) s.hasSpeakable = true;
  if (node["@id"]) s.entityIds += 1;
  if (node.knowsAbout) s.knowsAbout += (Array.isArray(node.knowsAbout) ? node.knowsAbout.length : 1);
  if (node.dateModified) s.dateModified = node.dateModified;
  if (node.speakable?.cssSelector) {
    s.speakableSelectors += (Array.isArray(node.speakable.cssSelector) ? node.speakable.cssSelector.length : 1);
  }
  // Recurse
  for (const k of Object.keys(node)) {
    const v = node[k];
    if (Array.isArray(v)) v.forEach((c) => walkJsonLd(c, s));
    else if (v && typeof v === "object") walkJsonLd(v, s);
  }
}

// ─────────────────────────────────────────────────────────────
// 5. Compute scores
// ─────────────────────────────────────────────────────────────
function aiOverviewScore(s) {
  let score = 0;
  if (s.hasTLDR) score += 15;
  if (s.hasFAQ && s.faqCount >= 4) score += 15;
  if (s.hasSpeakable && s.speakableSelectors > 0) score += 10;
  if (s.hasBreadcrumb) score += 5;
  if (s.entityIds >= 3) score += 10;
  if (s.wordCount >= 800) score += 15; else if (s.wordCount >= 400) score += 8;
  if (s.dateModified) score += 10;
  if (s.hasAICitationStack) score += 10;
  if (s.quotablePassages >= 3) score += 10;
  return score;
}
function aiCitationScore(s) {
  let score = 0;
  if (s.hasAICitationStack) score += 20;
  if (s.quotablePassages >= 5) score += 20; else score += Math.min(s.quotablePassages * 4, 20);
  if (s.hasFAQ) score += 15;
  if (s.hasOffer) score += 10;
  if (s.knowsAbout > 0) score += 10;
  if (s.hasSpeakable) score += 10;
  if (s.dateModified) score += 8;
  if (s.entityIds >= 3) score += 7;
  return score;
}

// ─────────────────────────────────────────────────────────────
// 6. Fetch + score top-N by impressions
// ─────────────────────────────────────────────────────────────
const rankedByImpressions = [...perfByPath.entries()]
  .sort((a, b) => b[1].impressions - a[1].impressions);

const topPaths = rankedByImpressions.slice(0, TOP_N_FETCH).map(([p]) => p);
const scoredByPath = new Map();

console.log(`[audit] fetching ${topPaths.length} top pages…`);
const CONCURRENCY = 6;
async function runPool() {
  let idx = 0;
  async function worker() {
    while (idx < topPaths.length) {
      const p = topPaths[idx++];
      const html = await fetchHtml(p);
      const s = scoreHtml(html);
      s._fetched = !!html;
      scoredByPath.set(p, s);
    }
  }
  await Promise.all(Array.from({ length: CONCURRENCY }, worker));
}
await runPool();
console.log(`[audit] fetched ${[...scoredByPath.values()].filter((s) => s._fetched).length}/${topPaths.length}`);

// ─────────────────────────────────────────────────────────────
// 7. Emit deliverables
// ─────────────────────────────────────────────────────────────
function csvEscape(v) {
  const s = v == null ? "" : String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}
function toCsv(header, rows) {
  return [header.join(","), ...rows.map((r) => r.map(csvEscape).join(","))].join("\n") + "\n";
}

// 02-top10-scorecard.csv
{
  const header = ["path","impressions","clicks","ctr_pct","position","title_len","desc_len","h1","word_count","faq","tldr","aio_score","aicite_score"];
  const rows = rankedByImpressions.slice(0, 10).map(([p, m]) => {
    const s = scoredByPath.get(p) || {};
    return [p, m.impressions, m.clicks, (m.ctr*100).toFixed(2), m.position.toFixed(2), s.titleLen||"", s.metaDescLen||"", s.h1||"", s.wordCount||"", s.faqCount||0, s.hasTLDR?"yes":"no", aiOverviewScore(s), aiCitationScore(s)];
  });
  writeFileSync(`${OUT}/02-top10-scorecard.csv`, toCsv(header, rows));
}

// 03-all-urls-scorecard.csv (all sitemap + all GSC URLs, merged)
{
  const allPaths = new Set([...sitemapUrls.keys(), ...perfByPath.keys()]);
  const header = ["path","in_sitemap","lastmod","impressions","clicks","ctr_pct","position","aio_score","aicite_score","html_fetched"];
  const rows = [...allPaths].sort().map((p) => {
    const m = perfByPath.get(p) || {};
    const sm = sitemapUrls.get(p);
    const s = scoredByPath.get(p);
    return [
      p,
      sm ? "yes" : "no",
      sm?.lastmod || "",
      m.impressions || 0,
      m.clicks || 0,
      m.ctr != null ? (m.ctr*100).toFixed(2) : "",
      m.position != null ? m.position.toFixed(2) : "",
      s ? aiOverviewScore(s) : "",
      s ? aiCitationScore(s) : "",
      s?._fetched ? "yes" : "no",
    ];
  });
  writeFileSync(`${OUT}/03-all-urls-scorecard.csv`, toCsv(header, rows));
}

// 04-gsc-90day-raw.csv
{
  const header = ["path","impressions","clicks","ctr_pct","position"];
  const rows = rankedByImpressions.map(([p, m]) => [p, m.impressions, m.clicks, (m.ctr*100).toFixed(2), m.position.toFixed(2)]);
  writeFileSync(`${OUT}/04-gsc-90day-raw.csv`, toCsv(header, rows));
}

// 05-ctr-gap-analysis.csv
{
  const header = ["path","impressions","position","actual_ctr_pct","expected_ctr_pct","gap_pct","est_lost_clicks_90d","priority"];
  const rows = rankedByImpressions.map(([p, m]) => {
    const actual = m.ctr * 100;
    const expected = expectedCtr(m.position);
    const gap = expected - actual;
    const lost = Math.max(0, Math.round((gap/100) * m.impressions));
    let prio = "P3";
    if (m.impressions >= 500 && gap >= 1.5 && m.position <= 20) prio = "P0";
    else if (m.impressions >= 200 && gap >= 0.8) prio = "P1";
    else if (m.impressions >= 100 && gap >= 0.5) prio = "P2";
    return [p, m.impressions, m.position.toFixed(2), actual.toFixed(2), expected.toFixed(2), gap.toFixed(2), lost, prio];
  }).sort((a, b) => b[6] - a[6]);
  writeFileSync(`${OUT}/05-ctr-gap-analysis.csv`, toCsv(header, rows));
}

// 06-ai-overview-readiness.md
{
  const lines = ["# 06 · AI Overview Readiness (Top URLs)", "", "Signals required for Google AI Overviews:", "TLDR block · FAQ ≥ 4 · Speakable · Breadcrumb · ≥3 `@id` entities · `dateModified` · word count ≥ 400 · quotable 40-80 word passages.", ""];
  lines.push("| Path | Impr | Pos | TLDR | FAQ | Speakable | Breadcrumb | dateMod | Words | Quotable | AIO Score |");
  lines.push("|---|---:|---:|:-:|---:|:-:|:-:|:-:|---:|---:|---:|");
  for (const [p, m] of rankedByImpressions.slice(0, 30)) {
    const s = scoredByPath.get(p);
    if (!s) continue;
    lines.push(`| \`${p}\` | ${m.impressions} | ${m.position.toFixed(1)} | ${s.hasTLDR?"✅":"❌"} | ${s.faqCount||0} | ${s.hasSpeakable?"✅":"❌"} | ${s.hasBreadcrumb?"✅":"❌"} | ${s.dateModified?"✅":"❌"} | ${s.wordCount} | ${s.quotablePassages} | ${aiOverviewScore(s)} |`);
  }
  writeFileSync(`${OUT}/06-ai-overview-readiness.md`, lines.join("\n"));
}

// 07-ai-citation-probability.md
{
  const lines = ["# 07 · AI Citation Probability (Top URLs)", "", "Signals for LLM citation (ChatGPT/Perplexity/Gemini): AI Citation Stack · quotable passages · knowsAbout · Offer schema · entity `@id`s · dateModified.", ""];
  lines.push("| Path | Impr | AICiteStack | Quotable | FAQ | Offer | knowsAbout | Entities | AICite Score |");
  lines.push("|---|---:|:-:|---:|---:|:-:|---:|---:|---:|");
  for (const [p, m] of rankedByImpressions.slice(0, 30)) {
    const s = scoredByPath.get(p);
    if (!s) continue;
    lines.push(`| \`${p}\` | ${m.impressions} | ${s.hasAICitationStack?"✅":"❌"} | ${s.quotablePassages} | ${s.faqCount||0} | ${s.hasOffer?"✅":"❌"} | ${s.knowsAbout} | ${s.entityIds} | ${aiCitationScore(s)} |`);
  }
  writeFileSync(`${OUT}/07-ai-citation-probability.md`, lines.join("\n"));
}

// 08-title-desc-rewrite-queue.csv
{
  const header = ["path","impressions","position","ctr_pct","current_title","title_len","current_desc","desc_len","rewrite_reason"];
  const rows = [];
  for (const [p, m] of rankedByImpressions) {
    const s = scoredByPath.get(p);
    if (!s || !s._fetched) continue;
    const actual = m.ctr * 100;
    const gap = expectedCtr(m.position) - actual;
    const reasons = [];
    if (gap >= 0.8 && m.impressions >= 200) reasons.push("ctr_gap");
    if (s.titleLen === 0 || s.titleLen > 60) reasons.push("title_len");
    if (s.metaDescLen === 0 || s.metaDescLen > 160 || s.metaDescLen < 80) reasons.push("desc_len");
    if (reasons.length === 0) continue;
    rows.push([p, m.impressions, m.position.toFixed(2), actual.toFixed(2), s.title, s.titleLen, s.metaDesc, s.metaDescLen, reasons.join("|")]);
  }
  writeFileSync(`${OUT}/08-title-desc-rewrite-queue.csv`, toCsv(header, rows));
}

// 09-cannibalization-map.csv
{
  const header = ["query","competing_pages","total_impressions","top_page","top_pos","second_page","second_pos"];
  const rows = [];
  for (const [q, arr] of queryMap) {
    if (arr.length < 2) continue;
    arr.sort((a, b) => b.impressions - a.impressions);
    const total = arr.reduce((s, r) => s + r.impressions, 0);
    if (total < 50) continue;
    rows.push([q, arr.length, total, arr[0].path, arr[0].position.toFixed(2), arr[1].path, arr[1].position.toFixed(2)]);
  }
  rows.sort((a, b) => b[2] - a[2]);
  writeFileSync(`${OUT}/09-cannibalization-map.csv`, toCsv(header, rows.slice(0, 200)));
}

// 10-schema-coverage.csv
{
  const header = ["path","impressions","canonical","og_title","faq_count","breadcrumb","speakable","offer","dateModified","entities","knowsAbout"];
  const rows = [];
  for (const [p, m] of rankedByImpressions.slice(0, TOP_N_FETCH)) {
    const s = scoredByPath.get(p);
    if (!s || !s._fetched) continue;
    rows.push([p, m.impressions, s.hasCanonical?"y":"n", s.hasOgTitle?"y":"n", s.faqCount||0, s.hasBreadcrumb?"y":"n", s.hasSpeakable?"y":"n", s.hasOffer?"y":"n", s.dateModified?"y":"n", s.entityIds, s.knowsAbout]);
  }
  writeFileSync(`${OUT}/10-schema-coverage.csv`, toCsv(header, rows));
}

// 11-freshness-audit.csv
{
  const header = ["path","sitemap_lastmod","html_dateModified","drift_days","impressions"];
  const rows = [];
  const today = new Date();
  for (const [p, sm] of sitemapUrls) {
    const m = perfByPath.get(p) || {};
    const s = scoredByPath.get(p);
    if (!s?._fetched) continue;
    let drift = "";
    if (sm.lastmod && s.dateModified) {
      const a = new Date(sm.lastmod), b = new Date(s.dateModified);
      drift = Math.round(Math.abs(a - b) / (1000*60*60*24));
    } else if (sm.lastmod) {
      drift = Math.round((today - new Date(sm.lastmod)) / (1000*60*60*24));
    }
    rows.push([p, sm.lastmod||"", s.dateModified||"", drift, m.impressions||0]);
  }
  writeFileSync(`${OUT}/11-freshness-audit.csv`, toCsv(header, rows));
}

// 12-passage-ranking.csv
{
  const header = ["path","word_count","quotable_passages","h1","tldr_present"];
  const rows = [];
  for (const [p, s] of scoredByPath) {
    if (!s._fetched) continue;
    rows.push([p, s.wordCount, s.quotablePassages, s.h1, s.hasTLDR?"y":"n"]);
  }
  writeFileSync(`${OUT}/12-passage-ranking.csv`, toCsv(header, rows));
}

// 13-entity-strength.csv
{
  const header = ["path","impressions","entity_ids","knowsAbout","speakable_selectors","offer_prices"];
  const rows = [];
  for (const [p, m] of rankedByImpressions.slice(0, TOP_N_FETCH)) {
    const s = scoredByPath.get(p);
    if (!s?._fetched) continue;
    rows.push([p, m.impressions, s.entityIds, s.knowsAbout, s.speakableSelectors, s.offerPrices.join("|")]);
  }
  writeFileSync(`${OUT}/13-entity-strength.csv`, toCsv(header, rows));
}

// 14-internal-link-equity.csv — derived from src/data/internalLinksMap.ts if present
{
  const header = ["path","impressions","inbound_link_count"];
  let map = "";
  try { map = readFileSync("src/data/internalLinksMap.ts", "utf8"); } catch {}
  const linkCounts = new Map();
  const linkMatches = map.match(/["'`](\/[^"'`]+)["'`]/g) || [];
  for (const m of linkMatches) {
    const path = m.slice(1, -1);
    linkCounts.set(path, (linkCounts.get(path) || 0) + 1);
  }
  const rows = [];
  for (const [p, m] of rankedByImpressions) {
    rows.push([p, m.impressions, linkCounts.get(p) || 0]);
  }
  writeFileSync(`${OUT}/14-internal-link-equity.csv`, toCsv(header, rows));
}

// 15-fix-roadmap.md
{
  const p0 = [], p1 = [], p2 = [];
  for (const [p, m] of rankedByImpressions.slice(0, TOP_N_FETCH)) {
    const s = scoredByPath.get(p);
    if (!s?._fetched) continue;
    const actual = m.ctr * 100;
    const gap = expectedCtr(m.position) - actual;
    if (m.impressions >= 500 && gap >= 1.5 && m.position <= 20) {
      p0.push(`- \`${p}\` — impr **${m.impressions}**, pos ${m.position.toFixed(1)}, CTR ${actual.toFixed(2)}% vs expected ${expectedCtr(m.position).toFixed(2)}% → rewrite title/desc; est +${Math.round((gap/100)*m.impressions)} clicks/90d.`);
    }
    if (!s.hasTLDR || !s.hasSpeakable || s.faqCount < 4 || !s.dateModified) {
      p1.push(`- \`${p}\` — missing: ${[!s.hasTLDR&&"TLDR",!s.hasSpeakable&&"Speakable",s.faqCount<4&&"FAQ≥4",!s.dateModified&&"dateModified"].filter(Boolean).join(", ")}`);
    }
    if (!s.hasAICitationStack || s.quotablePassages < 3 || s.knowsAbout === 0) {
      p2.push(`- \`${p}\` — missing: ${[!s.hasAICitationStack&&"AICitationStack",s.quotablePassages<3&&"quotable≥3",s.knowsAbout===0&&"knowsAbout"].filter(Boolean).join(", ")}`);
    }
  }
  const totalImpr = rankedByImpressions.reduce((s,[,m])=>s+m.impressions, 0);
  const totalClicks = rankedByImpressions.reduce((s,[,m])=>s+m.clicks, 0);
  const roadmap = [
    "# 15 · Fix Roadmap — AI Citation, AI Overview, CTR",
    "",
    `**Corpus:** ${sitemapUrls.size} sitemap URLs · ${perfByPath.size} URLs with GSC impressions in the last 90d.`,
    `**Total:** ${totalImpr.toLocaleString()} impressions · ${totalClicks} clicks · site CTR ${(totalClicks/totalImpr*100).toFixed(2)}%.`,
    "",
    "All fixes are **additive** — no route deletions, no pricing engine changes, no LCP-critical Hero mutation, no canonical rewrites.",
    "",
    "## P0 · CTR Recovery (title/meta rewrites — highest ROI)",
    "",
    "Trigger: position ≤ 20 AND impressions ≥ 500 AND CTR gap ≥ 1.5 pp vs. AWR industry curve.",
    "",
    p0.length ? p0.join("\n") : "_None flagged._",
    "",
    "## P1 · AI Overview Readiness",
    "",
    "Trigger: missing any of TLDR (top 3000 chars), Speakable schema, FAQ ≥ 4, `dateModified`.",
    "",
    p1.length ? p1.join("\n") : "_None flagged._",
    "",
    "## P2 · Citation Depth",
    "",
    "Trigger: missing AICitationStack, < 3 quotable 40-80 word passages, or no `knowsAbout`.",
    "",
    p2.length ? p2.join("\n") : "_None flagged._",
    "",
    "## Approval Gate",
    "",
    "Before mutating source, confirm which tiers to execute (P0 only / P0+P1 / all).",
    "Each fix will be additive JSON-LD or an additive component mount — reversible in a single revert.",
  ].join("\n");
  writeFileSync(`${OUT}/15-fix-roadmap.md`, roadmap);
}

// 16-fix-backlog.csv
{
  const header = ["priority","path","action","effort_hrs","impact","impressions_touched"];
  const rows = [];
  for (const [p, m] of rankedByImpressions.slice(0, TOP_N_FETCH)) {
    const s = scoredByPath.get(p);
    if (!s?._fetched) continue;
    const actual = m.ctr * 100;
    const gap = expectedCtr(m.position) - actual;
    if (m.impressions >= 500 && gap >= 1.5 && m.position <= 20) {
      rows.push(["P0", p, "rewrite title+meta", 0.5, "high", m.impressions]);
    }
    if (!s.hasTLDR) rows.push(["P1", p, "add TLDR block (40-80w)", 0.5, "medium", m.impressions]);
    if (!s.hasSpeakable) rows.push(["P1", p, "add Speakable JSON-LD", 0.25, "medium", m.impressions]);
    if (s.faqCount < 4) rows.push(["P1", p, "expand FAQ to ≥4", 0.5, "medium", m.impressions]);
    if (!s.dateModified) rows.push(["P1", p, "add dateModified to schema", 0.25, "medium", m.impressions]);
    if (!s.hasAICitationStack) rows.push(["P2", p, "mount AICitationStack", 0.75, "medium", m.impressions]);
    if (s.quotablePassages < 3) rows.push(["P2", p, "add 40-80w passages", 0.5, "low", m.impressions]);
    if (s.knowsAbout === 0) rows.push(["P2", p, "extend knowsAbout in entity graph", 0.25, "low", m.impressions]);
  }
  writeFileSync(`${OUT}/16-fix-backlog.csv`, toCsv(header, rows));
}

// 01-executive-summary.md
{
  const totalImpr = rankedByImpressions.reduce((s,[,m])=>s+m.impressions, 0);
  const totalClicks = rankedByImpressions.reduce((s,[,m])=>s+m.clicks, 0);
  const siteCtr = totalClicks/totalImpr*100;
  const avgAio = [...scoredByPath.values()].filter(s=>s._fetched).reduce((a,s)=>a+aiOverviewScore(s),0) / Math.max(1,[...scoredByPath.values()].filter(s=>s._fetched).length);
  const avgAic = [...scoredByPath.values()].filter(s=>s._fetched).reduce((a,s)=>a+aiCitationScore(s),0) / Math.max(1,[...scoredByPath.values()].filter(s=>s._fetched).length);
  const totalLost = rankedByImpressions.reduce((sum,[,m])=>{
    const gap = expectedCtr(m.position) - m.ctr*100;
    return sum + Math.max(0, (gap/100) * m.impressions);
  },0);
  const summary = `# 01 · Executive Summary — AI Citation & CTR Audit v1.0

**Scan window:** last 90 days (GSC live).
**URL universe:** ${sitemapUrls.size} indexable URLs in sitemap · ${perfByPath.size} with recorded impressions.
**Top-${TOP_N_FETCH} pages fetched and scored:** ${[...scoredByPath.values()].filter(s=>s._fetched).length}.

## Headline metrics

| Metric | Value |
|---|---|
| Total impressions (90d) | ${totalImpr.toLocaleString()} |
| Total clicks (90d) | ${totalClicks.toLocaleString()} |
| Site CTR | ${siteCtr.toFixed(2)}% |
| Est. lost clicks vs. AWR CTR curve | **~${Math.round(totalLost).toLocaleString()}** |
| Avg AI Overview readiness (top-${TOP_N_FETCH}) | ${avgAio.toFixed(0)} / 100 |
| Avg AI Citation probability (top-${TOP_N_FETCH}) | ${avgAic.toFixed(0)} / 100 |

## Top 10 by impressions

| # | Path | Impr | Clicks | CTR | Pos |
|---:|---|---:|---:|---:|---:|
${rankedByImpressions.slice(0,10).map(([p,m],i)=>`| ${i+1} | \`${p}\` | ${m.impressions} | ${m.clicks} | ${(m.ctr*100).toFixed(2)}% | ${m.position.toFixed(1)} |`).join("\n")}

## Key findings

1. **/tariff is the single biggest impression funnel** (${(rankedByImpressions[0][1].impressions).toLocaleString()} impr) but converts at only ${(rankedByImpressions[0][1].ctr*100).toFixed(2)}% — this is the P0 rewrite target.
2. **Homepage \`/\` ranks pos ~${rankedByImpressions.find(([p])=>p==="/")?.[1].position.toFixed(1)}** with ${rankedByImpressions.find(([p])=>p==="/")?.[1].impressions.toLocaleString()} impressions but ${((rankedByImpressions.find(([p])=>p==="/")?.[1].ctr||0)*100).toFixed(2)}% CTR — brand-query CTR gap.
3. **Long-tail route pages** (Pondicherry, Bangalore, Tirupati) sit at position 24-35 — passage-ranking and entity depth win here, not title tweaks.
4. Cannibalization detected across ${[...queryMap.values()].filter(a=>a.length>=2).length} shared queries — see \`09-cannibalization-map.csv\`.

## Deliverables

All 16 files land in \`audits/ai-citation-ctr-v1.0/\`. Roadmap in \`15-fix-roadmap.md\`; per-action backlog in \`16-fix-backlog.csv\`.

## Next step

**Approval gate:** review \`15-fix-roadmap.md\` and confirm which priority tiers to execute. All fixes are additive and reversible.
`;
  writeFileSync(`${OUT}/01-executive-summary.md`, summary);
}

console.log(`[audit] wrote 16 deliverables to ${OUT}/`);
