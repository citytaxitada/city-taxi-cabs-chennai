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

function scanRegistry() {
  const path = "src/data/contentFreshness.ts";
  if (!existsSync(path)) return { fresh: [], due: [] };
  const txt = readFileSync(path, "utf8");
  const today = new Date();
  const re = /\{\s*id:\s*"([^"]+)"[^}]*?lastReviewed:\s*"?(?:today|(\d{4}-\d{2}-\d{2}))"?[^}]*?nextReviewDue:\s*(?:plusDays\([^,]+,\s*(\d+)\)|"(\d{4}-\d{2}-\d{2})")/g;
  const rows = [];
  let m;
  // Extract the literal `today` constant to resolve records using `today` sentinel.
  const todayMatch = txt.match(/const\s+today\s*=\s*"(\d{4}-\d{2}-\d{2})"/);
  const todayIso = todayMatch ? todayMatch[1] : today.toISOString().slice(0, 10);
  while ((m = re.exec(txt))) {
    const id = m[1];
    const lastReviewed = m[2] || todayIso;
    let nextDue;
    if (m[3]) {
      const base = new Date(todayIso + "T00:00:00Z");
      base.setUTCDate(base.getUTCDate() + Number(m[3]));
      nextDue = base.toISOString().slice(0, 10);
    } else {
      nextDue = m[4];
    }
    const age = daysBetween(new Date(lastReviewed), today);
    const dueIn = daysBetween(today, new Date(nextDue));
    rows.push({ id, lastReviewed, ageDays: age, nextReviewDue: nextDue, dueInDays: dueIn, status: dueIn < 0 ? "Overdue" : dueIn <= 14 ? "Due Soon" : "OK" });
  }
  return rows;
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

  // Phase 3 Authority Engineering — content-freshness registry report.
  const registry = scanRegistry();
  const regRows = [["id", "lastReviewed", "ageDays", "nextReviewDue", "dueInDays", "status"]];
  for (const r of registry) regRows.push([r.id, r.lastReviewed, String(r.ageDays), r.nextReviewDue, String(r.dueInDays), r.status]);
  writeFileSync(
    "audits/content-freshness-report.csv",
    regRows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n"),
  );
  const overdue = registry.filter((r) => r.status === "Overdue").length;
  const dueSoon = registry.filter((r) => r.status === "Due Soon").length;
  console.log(`[freshness] ${data.length} entries · ${stale} need review → ${OUT}`);
  console.log(`[freshness-registry] ${registry.length} tracked · ${overdue} overdue · ${dueSoon} due within 14 days → audits/content-freshness-report.csv`);
}

main();
