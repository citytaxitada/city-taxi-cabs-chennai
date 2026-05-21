#!/usr/bin/env node
/**
 * Live-probes every URL in sitemap-index.xml's children and reports:
 *   - HTTP status (and final URL after redirects)
 *   - <link rel="canonical"> value found in the HTML
 *   - Mismatch flags (redirected, www-vs-non-www, canonical disagreement)
 *   - Body word count (proxy for "Soft 404" risk; flagged when < 700)
 *
 * Writes a CSV report to ./sitemap-audit-report.csv and prints a summary.
 * Use the CSV to feed the GSC fix workflow:
 *   - "Redirected" rows  → remove from sitemap source
 *   - "Canonical mismatch" rows  → fix SEOHead / prerender
 *   - "Thin body" rows   → soft-404 candidates → enrich content
 *
 * Run:  node scripts/audit-sitemap-canonicals.mjs
 *   or: node scripts/audit-sitemap-canonicals.mjs --concurrency=8 --timeout=15000
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.resolve(__dirname, '..', 'public');
const REPORT_PATH = path.resolve(__dirname, '..', 'sitemap-audit-report.csv');
const SITE = 'https://cabschennai.in';

const args = Object.fromEntries(
  process.argv.slice(2).map((a) => {
    const [k, v] = a.replace(/^--/, '').split('=');
    return [k, v ?? true];
  }),
);
const CONCURRENCY = Number(args.concurrency ?? 6);
const TIMEOUT_MS = Number(args.timeout ?? 15000);
const THIN_BODY_WORDS = 700;

const collectUrls = () => {
  const files = ['sitemap-priority.xml', 'sitemap-long-tail.xml', 'sitemap-pages.xml', 'sitemap-routes.xml', 'sitemap-locations.xml'];
  const set = new Set();
  for (const f of files) {
    const p = path.join(PUBLIC_DIR, f);
    if (!fs.existsSync(p)) continue;
    for (const m of fs.readFileSync(p, 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)) set.add(m[1].trim());
  }
  return [...set];
};

const fetchWithTimeout = async (url, opts = {}) => {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    return await fetch(url, { redirect: 'follow', signal: ctrl.signal, headers: { 'User-Agent': 'cabschennai-audit/1.0 (+https://cabschennai.in)' }, ...opts });
  } finally {
    clearTimeout(t);
  }
};

const wordCount = (html) => {
  // Strip script/style/noscript blocks then all tags
  const text = html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (!text) return 0;
  return text.split(' ').filter(Boolean).length;
};

const auditOne = async (url) => {
  const row = { url, status: '', finalUrl: '', canonical: '', redirected: '', canonicalMismatch: '', wwwIssue: '', wordCount: '', notes: '' };
  try {
    const res = await fetchWithTimeout(url);
    row.status = String(res.status);
    row.finalUrl = res.url;
    row.redirected = res.url !== url ? 'YES' : '';
    if (res.url.includes('www.cabschennai.in') !== url.includes('www.cabschennai.in')) row.wwwIssue = 'WWW-mismatch';
    if (!res.ok) {
      row.notes = `HTTP ${res.status}`;
      return row;
    }
    const html = await res.text();
    const canon = html.match(/<link[^>]+rel=["']canonical["'][^>]*>/i);
    if (canon) {
      const href = canon[0].match(/href=["']([^"']+)["']/i);
      if (href) row.canonical = href[1];
    }
    if (row.canonical && row.canonical !== url && row.canonical !== res.url) row.canonicalMismatch = 'YES';
    const wc = wordCount(html);
    row.wordCount = String(wc);
    if (wc < THIN_BODY_WORDS) row.notes = `Thin body (<${THIN_BODY_WORDS}w) — soft-404 risk`;
  } catch (e) {
    row.notes = `Fetch error: ${e.message}`;
  }
  return row;
};

const runPool = async (items, fn, concurrency) => {
  const out = new Array(items.length);
  let i = 0;
  const workers = Array.from({ length: concurrency }, async () => {
    while (true) {
      const idx = i++;
      if (idx >= items.length) return;
      out[idx] = await fn(items[idx]);
      process.stdout.write(`\r[audit] ${Math.min(i, items.length)}/${items.length}`);
    }
  });
  await Promise.all(workers);
  process.stdout.write('\n');
  return out;
};

const toCsv = (rows) => {
  const headers = ['url', 'status', 'finalUrl', 'canonical', 'redirected', 'canonicalMismatch', 'wwwIssue', 'wordCount', 'notes'];
  const esc = (v) => {
    const s = String(v ?? '');
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  return [headers.join(','), ...rows.map((r) => headers.map((h) => esc(r[h])).join(','))].join('\n') + '\n';
};

const urls = collectUrls();
console.log(`[audit] probing ${urls.length} URLs (concurrency=${CONCURRENCY}, timeout=${TIMEOUT_MS}ms)…`);
const rows = await runPool(urls, auditOne, CONCURRENCY);
fs.writeFileSync(REPORT_PATH, toCsv(rows));

// Summary
const redirected = rows.filter((r) => r.redirected === 'YES');
const canonMis = rows.filter((r) => r.canonicalMismatch === 'YES');
const wwwIssue = rows.filter((r) => r.wwwIssue);
const thin = rows.filter((r) => r.wordCount && Number(r.wordCount) < THIN_BODY_WORDS && r.status === '200');
const errors = rows.filter((r) => r.status && r.status[0] !== '2');

console.log('\n=== AUDIT SUMMARY ===');
console.log(`Total URLs:               ${rows.length}`);
console.log(`Redirected:               ${redirected.length}  ← drop these from sitemap`);
console.log(`Canonical mismatch:       ${canonMis.length}  ← fix SEOHead canonical`);
console.log(`WWW vs non-www issues:    ${wwwIssue.length}`);
console.log(`Thin body (<${THIN_BODY_WORDS}w):       ${thin.length}  ← soft-404 candidates`);
console.log(`Non-2xx status:           ${errors.length}`);
console.log(`\nFull report → ${path.relative(process.cwd(), REPORT_PATH)}`);

if (redirected.length) console.log('\nRedirected URLs:\n' + redirected.map((r) => `  ${r.url}  →  ${r.finalUrl}`).join('\n'));
if (canonMis.length) console.log('\nCanonical mismatches:\n' + canonMis.map((r) => `  ${r.url}  (canonical=${r.canonical})`).join('\n'));
if (thin.length) console.log('\nThin pages (sample 10):\n' + thin.slice(0, 10).map((r) => `  ${r.url}  (${r.wordCount}w)`).join('\n'));
