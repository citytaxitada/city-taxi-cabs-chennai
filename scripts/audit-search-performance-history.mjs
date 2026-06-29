#!/usr/bin/env node
/**
 * Search Performance History — Phase 1 SEO/AEO v3 (Section A).
 *
 * Append-only daily snapshot. Each run adds one row to
 * audits/search-performance-history.csv with:
 *   - date (ISO)
 *   - indexed_count (from sitemap)
 *   - impressions (manual; pass via env GSC_IMPRESSIONS)
 *   - clicks (manual; pass via env GSC_CLICKS)
 *   - ctr (computed)
 *   - avg_position (manual; pass via env GSC_AVG_POSITION)
 *   - ai_citations (manual; pass via env AI_CITATIONS)
 *
 * The CSV is the long-running KPI dashboard. Manual fields are blank when
 * not provided — paste them in from GSC weekly.
 */
import { readFileSync, existsSync, appendFileSync, writeFileSync, mkdirSync } from "node:fs";

const OUT = "audits/search-performance-history.csv";
const HEADER = "date,indexed_count,impressions,clicks,ctr_pct,avg_position,ai_citations\n";

function countSitemapUrls() {
  if (!existsSync("public/sitemap.xml")) return 0;
  const xml = readFileSync("public/sitemap.xml", "utf8");
  return (xml.match(/<loc>/g) || []).length;
}

function main() {
  mkdirSync("audits", { recursive: true });
  if (!existsSync(OUT)) writeFileSync(OUT, HEADER);
  const date = new Date().toISOString().slice(0, 10);
  const indexed = countSitemapUrls();
  const impressions = process.env.GSC_IMPRESSIONS || "";
  const clicks = process.env.GSC_CLICKS || "";
  const ctr = impressions && clicks ? ((+clicks / +impressions) * 100).toFixed(2) : "";
  const pos = process.env.GSC_AVG_POSITION || "";
  const ai = process.env.AI_CITATIONS || "";
  const row = `${date},${indexed},${impressions},${clicks},${ctr},${pos},${ai}\n`;
  appendFileSync(OUT, row);
  console.log(`[perf-history] appended ${date} (indexed=${indexed}, impressions=${impressions || "-"}) → ${OUT}`);
}

main();
