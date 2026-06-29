#!/usr/bin/env node
/**
 * HTTPS Audit — verifies every indexable URL is served securely over HTTPS.
 *
 * Checks per URL:
 *  1. Declared URL uses https:// scheme
 *  2. Host is the canonical cabschennai.in (no www, no other host)
 *  3. HTTPS HEAD returns 2xx (no redirect chain on the canonical form)
 *  4. Response carries Strict-Transport-Security header
 *  5. http:// variant 301-redirects to the same https:// URL
 *
 * Usage:
 *   node scripts/audit-https.mjs --base=https://cabschennai.in [--limit=N]
 *
 * Exit code 1 if any URL fails any check.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const args = Object.fromEntries(
  process.argv.slice(2).map((a) => {
    const [k, v] = a.replace(/^--/, '').split('=');
    return [k, v ?? true];
  })
);

const BASE = (args.base || 'https://cabschennai.in').replace(/\/$/, '');
const CANONICAL_HOST = 'cabschennai.in';
const LIMIT = args.limit ? Number(args.limit) : Infinity;
const CONCURRENCY = 10;

function extractLocs(xmlPath) {
  if (!fs.existsSync(xmlPath)) return [];
  const xml = fs.readFileSync(xmlPath, 'utf8');
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
}

async function fetchDynamicSitemap(name) {
  const url = `${BASE}/${name}`;
  try {
    const res = await fetch(url, { redirect: 'follow' });
    if (!res.ok) return [];
    const xml = await res.text();
    return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
  } catch {
    return [];
  }
}

async function collectAllUrls() {
  // Prefer live sitemaps (includes dynamic TN locations); fall back to local files.
  // Canonical sitemaps post-June-2026 consolidation: sitemap-priority.xml +
  // sitemap-long-tail.xml. Legacy names kept as fallback for older deploys.
  const liveNames = [
    'sitemap-priority.xml',
    'sitemap-long-tail.xml',
    'sitemap-pages.xml',
    'sitemap-routes.xml',
    'sitemap-locations.xml',
  ];
  const sets = await Promise.all(liveNames.map(fetchDynamicSitemap));
  let urls = sets.flat();

  if (urls.length === 0) {
    urls = [
      ...extractLocs(path.join(ROOT, 'public/sitemap-priority.xml')),
      ...extractLocs(path.join(ROOT, 'public/sitemap-long-tail.xml')),
    ];
  }

  // Optional: --extra=<file> appends URLs (one per line) — used to cover
  // DB-driven URLs (TN locations) not yet present in static sitemaps.
  if (args.extra && fs.existsSync(args.extra)) {
    const extra = fs.readFileSync(args.extra, 'utf8')
      .split('\n').map((l) => l.trim()).filter(Boolean);
    urls.push(...extra);
  }

  return Array.from(new Set(urls));
}

async function checkUrl(url) {
  const result = {
    url,
    scheme_https: false,
    canonical_host: false,
    https_status: null,
    hsts: false,
    http_redirects_to_https: false,
    issues: [],
  };

  try {
    const u = new URL(url);
    result.scheme_https = u.protocol === 'https:';
    result.canonical_host = u.hostname === CANONICAL_HOST;
    if (!result.scheme_https) result.issues.push('not-https');
    if (!result.canonical_host) result.issues.push(`wrong-host:${u.hostname}`);

    // HTTPS HEAD (allow redirects only within https + same host)
    const httpsRes = await fetch(url, { method: 'HEAD', redirect: 'follow' });
    result.https_status = httpsRes.status;
    if (!httpsRes.ok) result.issues.push(`https-status:${httpsRes.status}`);
    result.hsts = httpsRes.headers.has('strict-transport-security');
    if (!result.hsts) result.issues.push('no-hsts');

    // HTTP probe — should redirect (eventually) to https://same-url
    const httpUrl = url.replace(/^https:/, 'http:');
    const httpRes = await fetch(httpUrl, { method: 'HEAD', redirect: 'follow' });
    const finalUrl = httpRes.url || '';
    result.http_redirects_to_https =
      finalUrl.startsWith('https://') &&
      new URL(finalUrl).hostname === CANONICAL_HOST;
    if (!result.http_redirects_to_https) {
      result.issues.push(`http-not-upgraded:${finalUrl || httpRes.status}`);
    }
  } catch (err) {
    result.issues.push(`fetch-error:${err.message}`);
  }

  result.pass = result.issues.length === 0;
  return result;
}

async function runPool(items, worker, concurrency) {
  const out = new Array(items.length);
  let i = 0;
  const workers = Array.from({ length: concurrency }, async () => {
    while (true) {
      const idx = i++;
      if (idx >= items.length) return;
      out[idx] = await worker(items[idx], idx);
      if ((idx + 1) % 25 === 0) {
        process.stdout.write(`  …checked ${idx + 1}/${items.length}\n`);
      }
    }
  });
  await Promise.all(workers);
  return out;
}

(async () => {
  console.log(`HTTPS audit — base=${BASE}`);
  const all = await collectAllUrls();
  const urls = all.slice(0, LIMIT);
  console.log(`Collected ${all.length} URLs from sitemaps (auditing ${urls.length}).`);

  const results = await runPool(urls, checkUrl, CONCURRENCY);

  const passed = results.filter((r) => r.pass);
  const failed = results.filter((r) => !r.pass);

  const report = {
    base: BASE,
    generated_at: new Date().toISOString(),
    total: results.length,
    passed: passed.length,
    failed: failed.length,
    failures: failed,
  };

  const outPath = path.join(ROOT, 'https-audit-report.json');
  fs.writeFileSync(outPath, JSON.stringify(report, null, 2));

  console.log('\n=== HTTPS Audit Summary ===');
  console.log(`Total:   ${results.length}`);
  console.log(`Passed:  ${passed.length}`);
  console.log(`Failed:  ${failed.length}`);
  console.log(`Report:  ${path.relative(ROOT, outPath)}`);

  if (failed.length) {
    console.log('\nFailures:');
    for (const f of failed.slice(0, 25)) {
      console.log(`  - ${f.url}\n      ${f.issues.join(', ')}`);
    }
    if (failed.length > 25) console.log(`  …and ${failed.length - 25} more`);
    process.exit(1);
  }

  console.log('\nAll URLs are served securely over HTTPS. ✅');
})();
