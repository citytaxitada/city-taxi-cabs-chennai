#!/usr/bin/env node
/**
 * Fetch every URL from public/sitemap-*.xml and record:
 *  - final HTTP status + redirect chain
 *  - <link rel="canonical">
 *  - mixed-content http:// references (img/script/link/iframe src/href) in the body
 *
 * Output: audits/https-coverage-report.csv + .md
 *
 * Buckets:
 *   Covered        — 200 + canonical matches URL (no redirect)
 *   Redirected     — 3xx-chain landing on a different final URL
 *   Not Covered    — 4xx/5xx/timeout
 *   Mixed Content  — 200 but contains http:// asset references
 */
import fs from "node:fs";
import path from "node:path";

const SITEMAPS_DIR = "public";
const OUT_DIR = "audits";
const CONCURRENCY = 8;
const TIMEOUT_MS = 15000;

function readUrlsFromSitemap(file) {
  const xml = fs.readFileSync(file, "utf8");
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
}

function collectUrls() {
  const set = new Set();
  for (const f of fs.readdirSync(SITEMAPS_DIR)) {
    if (!/^sitemap.*\.xml$/.test(f)) continue;
    if (f === "sitemap-index.xml") continue;
    for (const u of readUrlsFromSitemap(path.join(SITEMAPS_DIR, f))) {
      if (u.startsWith("http")) set.add(u);
    }
  }
  return [...set];
}

async function fetchWithTimeout(url) {
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), TIMEOUT_MS);
  try {
    const r = await fetch(url, {
      redirect: "follow",
      signal: ctl.signal,
      headers: { "User-Agent": "CabsChennai-HttpsAudit/1.0" },
    });
    const body = await r.text();
    return { status: r.status, finalUrl: r.url, body };
  } finally {
    clearTimeout(t);
  }
}

function extractCanonical(html) {
  const m = html.match(/<link[^>]+rel=["']canonical["'][^>]*>/i);
  if (!m) return null;
  const href = m[0].match(/href=["']([^"']+)["']/i);
  return href ? href[1] : null;
}

function findMixedContent(html) {
  // any http:// URL in src= or href= that isn't schema.org / wikipedia / other allowed
  const matches = [...html.matchAll(/(?:src|href)=["'](http:\/\/[^"']+)["']/gi)];
  const allow = /(schema\.org|wikipedia\.org|wikidata\.org|w3\.org|maps\.google\.com|webmasters\.googleblog\.com)/;
  return matches.map((m) => m[1]).filter((u) => !allow.test(u));
}

async function audit(url) {
  try {
    const { status, finalUrl, body } = await fetchWithTimeout(url);
    const canonical = extractCanonical(body);
    const mixed = status === 200 ? findMixedContent(body) : [];
    const redirected = finalUrl !== url;
    let bucket = "Covered";
    if (status >= 400) bucket = "Not Covered";
    else if (redirected) bucket = "Redirected";
    else if (mixed.length) bucket = "Mixed Content";
    else if (canonical && canonical !== url) bucket = "Canonical Mismatch";
    return { url, status, finalUrl, canonical, mixedCount: mixed.length, mixedSample: mixed.slice(0, 3).join("|"), bucket };
  } catch (e) {
    return { url, status: 0, finalUrl: "", canonical: "", mixedCount: 0, mixedSample: "", bucket: "Not Covered", error: String(e?.message || e) };
  }
}

async function runPool(items, worker, n) {
  const out = new Array(items.length);
  let i = 0;
  const runners = Array.from({ length: n }, async () => {
    while (i < items.length) {
      const idx = i++;
      out[idx] = await worker(items[idx]);
    }
  });
  await Promise.all(runners);
  return out;
}

const urls = collectUrls();
console.log(`[https-coverage] auditing ${urls.length} sitemap URLs (concurrency=${CONCURRENCY})…`);

const t0 = Date.now();
const results = await runPool(urls, audit, CONCURRENCY);
const secs = ((Date.now() - t0) / 1000).toFixed(1);

if (!fs.existsSync(OUT_DIR)) fs.mkdirSync(OUT_DIR, { recursive: true });

const csv = [
  "url,status,bucket,finalUrl,canonical,mixedCount,mixedSample,error",
  ...results.map((r) =>
    [r.url, r.status, r.bucket, r.finalUrl, r.canonical ?? "", r.mixedCount, r.mixedSample ?? "", r.error ?? ""]
      .map((v) => `"${String(v).replace(/"/g, '""')}"`).join(","),
  ),
].join("\n");
fs.writeFileSync(path.join(OUT_DIR, "https-coverage-report.csv"), csv);

const buckets = results.reduce((a, r) => ((a[r.bucket] = (a[r.bucket] || 0) + 1), a), {});
const md = [
  `# HTTPS Coverage Audit`,
  `Generated: ${new Date().toISOString()}`,
  `Total URLs: ${results.length} • Elapsed: ${secs}s`,
  ``,
  `## Buckets`,
  ...Object.entries(buckets).map(([k, v]) => `- **${k}**: ${v}`),
  ``,
  `## Not Covered`,
  ...results.filter((r) => r.bucket === "Not Covered").map((r) => `- ${r.status || "ERR"} • ${r.url} ${r.error ? `(${r.error})` : ""}`),
  ``,
  `## Redirected`,
  ...results.filter((r) => r.bucket === "Redirected").map((r) => `- ${r.url} → ${r.finalUrl}`),
  ``,
  `## Mixed Content`,
  ...results.filter((r) => r.bucket === "Mixed Content").map((r) => `- ${r.url} • ${r.mixedCount} refs • ${r.mixedSample}`),
  ``,
  `## Canonical Mismatch`,
  ...results.filter((r) => r.bucket === "Canonical Mismatch").map((r) => `- ${r.url} → canonical=${r.canonical}`),
].join("\n");
fs.writeFileSync(path.join(OUT_DIR, "https-coverage-report.md"), md);

console.log(`[https-coverage] done`, buckets);
console.log(`[https-coverage] wrote audits/https-coverage-report.{csv,md}`);
