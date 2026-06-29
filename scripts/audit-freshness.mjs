#!/usr/bin/env node
/**
 * Freshness Audit — Phase 1 SEO/AEO v3 (Section A).
 *
 * Scans curated data files for `lastReviewed` fields and flags entries older
 * than 180 days as "Needs Review". Also reports sitemap lastmod ages.
 *
 * Output: audits/freshness-report.csv
 */
import { readFileSync, mkdirSync, existsSync, writeFileSync } from "node:fs";

const OUT = "audits/freshness-report.csv";
const STALE_DAYS = 180;

function daysBetween(a, b) {
  return Math.floor((b.getTime() - a.getTime()) / 86400000);
}

function scanFile(path, label) {
  if (!existsSync(path)) return [];
  const txt = readFileSync(path, "utf8");
  const re = /lastReviewed:\s*["']?(\d{4}-\d{2}-\d{2})/g;
  const today = new Date();
  const findings = [];
  let m;
  while ((m = re.exec(txt))) {
    const date = m[1];
    const age = daysBetween(new Date(date), today);
    findings.push({ source: label, date, ageDays: age, status: age > STALE_DAYS ? "Needs Review" : "Fresh" });
  }
  return findings;
}

function scanSitemap() {
  const path = "public/sitemap.xml";
  if (!existsSync(path)) return [];
  const xml = readFileSync(path, "utf8");
  const re = /<loc>([^<]+)<\/loc>\s*<lastmod>(\d{4}-\d{2}-\d{2})/g;
  const today = new Date();
  const out = [];
  let m;
  while ((m = re.exec(xml))) {
    const url = m[1];
    const date = m[2];
    const age = daysBetween(new Date(date), today);
    out.push({ source: url, date, ageDays: age, status: age > STALE_DAYS ? "Needs Review" : "Fresh" });
  }
  return out;
}

function main() {
  mkdirSync("audits", { recursive: true });
  const rows = [["source", "lastReviewed", "ageDays", "status"]];
  const data = [
    ...scanFile("src/data/destinationKnowledge.ts", "destinationKnowledge"),
    ...scanFile("src/data/localityKnowledge.ts", "localityKnowledge"),
    ...scanFile("src/data/districtKnowledge.ts", "districtKnowledge"),
    ...scanFile("src/data/routeComparisons.ts", "routeComparisons"),
    ...scanFile("src/data/eeatFacts.ts", "eeatFacts"),
    ...scanSitemap(),
  ];
  for (const d of data) rows.push([d.source, d.date, String(d.ageDays), d.status]);
  writeFileSync(OUT, rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n"));
  const stale = data.filter((d) => d.status === "Needs Review").length;
  console.log(`[freshness] ${data.length} entries · ${stale} need review → ${OUT}`);
}

main();
