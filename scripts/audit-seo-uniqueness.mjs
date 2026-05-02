#!/usr/bin/env node
// Crawl every URL listed in the public sitemaps and verify each page returns
// a UNIQUE title, canonical, and meta description in its RAW HTML (no JS exec).
// This is the safety net for the duplicate-canonical regression that just
// collapsed every URL into the homepage in Google Search Console.
//
// Usage:
//   node scripts/audit-seo-uniqueness.mjs
//   node scripts/audit-seo-uniqueness.mjs --base=https://id-preview--xxx.lovable.app
//   node scripts/audit-seo-uniqueness.mjs --concurrency=8 --limit=50
//
// Exits non-zero on any failure so this can be wired into CI later.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(ROOT, 'public');
const DEFAULT_BASE = 'https://cabschennai.in';
const UA = 'CityCabsSEOAudit/1.0 (+https://cabschennai.in)';

const args = Object.fromEntries(
  process.argv.slice(2).map((a) => {
    const [k, v] = a.replace(/^--/, '').split('=');
    return [k, v ?? true];
  })
);
const BASE = (args.base || DEFAULT_BASE).replace(/\/$/, '');
const CONCURRENCY = Math.max(1, parseInt(args.concurrency || '5', 10));
const LIMIT = args.limit ? parseInt(args.limit, 10) : Infinity;
const TIMEOUT_MS = 15_000;

function readSitemapUrls(file) {
  const p = path.join(PUBLIC_DIR, file);
  if (!fs.existsSync(p)) return [];
  const xml = fs.readFileSync(p, 'utf8');
  const out = [];
  const re = /<loc>([^<]+)<\/loc>/g;
  let m;
  while ((m = re.exec(xml)) !== null) out.push(m[1].trim());
  return out;
}

function pickTag(html, re) {
  const m = html.match(re);
  return m ? m[1].trim() : null;
}

function extract(html) {
  return {
    title: pickTag(html, /<title>([\s\S]*?)<\/title>/i),
    canonical: pickTag(html, /<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i),
    description: pickTag(html, /<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i),
    ogTitle: pickTag(html, /<meta[^>]+property=["']og:title["'][^>]+content=["']([^"']*)["']/i),
    ogUrl: pickTag(html, /<meta[^>]+property=["']og:url["'][^>]+content=["']([^"']*)["']/i),
    h1: pickTag(html, /<h1[^>]*>([\s\S]*?)<\/h1>/i),
    jsonLdCount: (html.match(/<script[^>]+type=["']application\/ld\+json["']/gi) || []).length,
  };
}

async function fetchOne(url) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      headers: { 'User-Agent': UA, Accept: 'text/html,*/*' },
      redirect: 'manual',
      signal: ctrl.signal,
    });
    const status = res.status;
    let html = '';
    if (status >= 200 && status < 300) html = await res.text();
    return { url, status, html };
  } catch (e) {
    return { url, status: 0, error: e?.message || String(e), html: '' };
  } finally {
    clearTimeout(timer);
  }
}

async function pool(items, size, worker) {
  const out = new Array(items.length);
  let i = 0;
  await Promise.all(
    Array.from({ length: Math.min(size, items.length) }, async () => {
      while (true) {
        const idx = i++;
        if (idx >= items.length) return;
        out[idx] = await worker(items[idx], idx);
      }
    })
  );
  return out;
}

function normaliseUrl(u) {
  try {
    const url = new URL(u);
    return url.origin + url.pathname.replace(/\/$/, '') + (url.search || '');
  } catch {
    return u;
  }
}

async function main() {
  const sitemapUrls = [
    ...readSitemapUrls('sitemap-pages.xml'),
    ...readSitemapUrls('sitemap-routes.xml'),
    ...readSitemapUrls('sitemap-locations.xml'),
  ];
  const unique = [...new Set(sitemapUrls)];
  // Map sitemap origin to user-supplied base (so we can audit a preview URL).
  const targets = unique
    .map((u) => {
      try {
        const url = new URL(u);
        return BASE + url.pathname + (url.search || '');
      } catch {
        return null;
      }
    })
    .filter(Boolean)
    .slice(0, LIMIT);

  console.log(`[audit] base=${BASE} urls=${targets.length} concurrency=${CONCURRENCY}`);
  const start = Date.now();

  const results = await pool(targets, CONCURRENCY, async (u) => {
    const r = await fetchOne(u);
    if (!r.html) return { ...r, parsed: null };
    return { ...r, parsed: extract(r.html), html: undefined };
  });

  // Build per-URL findings
  const titleMap = new Map();
  const canonicalMap = new Map();
  const descMap = new Map();
  for (const r of results) {
    if (!r.parsed) continue;
    const { title, canonical, description } = r.parsed;
    if (title) titleMap.set(title, (titleMap.get(title) || 0) + 1);
    if (canonical) canonicalMap.set(normaliseUrl(canonical), (canonicalMap.get(normaliseUrl(canonical)) || 0) + 1);
    if (description) descMap.set(description, (descMap.get(description) || 0) + 1);
  }

  const rows = results.map((r) => {
    const failures = [];
    if (r.status !== 200) failures.push(`HTTP ${r.status}${r.error ? ` (${r.error})` : ''}`);
    if (r.parsed) {
      const { title, canonical, description } = r.parsed;
      if (!title) failures.push('missing <title>');
      if (!canonical) failures.push('missing canonical');
      if (!description) failures.push('missing meta description');
      if (canonical) {
        const want = normaliseUrl(r.url.replace(BASE, 'https://cabschennai.in'));
        const got = normaliseUrl(canonical);
        if (want !== got) failures.push(`canonical mismatch (want=${want} got=${got})`);
        if (canonicalMap.get(got) > 1) failures.push(`duplicate canonical (${canonicalMap.get(got)}x)`);
      }
      if (title && titleMap.get(title) > 1) failures.push(`duplicate title (${titleMap.get(title)}x)`);
      if (description && descMap.get(description) > 1) failures.push(`duplicate description (${descMap.get(description)}x)`);
    } else if (r.status === 200) {
      failures.push('empty body');
    }
    return { url: r.url, status: r.status, ...r.parsed, failures };
  });

  const failed = rows.filter((r) => r.failures.length > 0);
  const ok = rows.length - failed.length;
  const tookMs = Date.now() - start;

  // ---- Console summary
  console.log(`\n[audit] PASS ${ok}/${rows.length}  FAIL ${failed.length}  (${(tookMs / 1000).toFixed(1)}s)`);
  const dupCanon = [...canonicalMap.entries()].filter(([, n]) => n > 1).sort((a, b) => b[1] - a[1]);
  const dupTitle = [...titleMap.entries()].filter(([, n]) => n > 1).sort((a, b) => b[1] - a[1]);
  if (dupCanon.length) {
    console.log('\n[audit] Duplicate canonicals:');
    for (const [c, n] of dupCanon.slice(0, 10)) console.log(`  ${n}x  ${c}`);
  }
  if (dupTitle.length) {
    console.log('\n[audit] Duplicate titles:');
    for (const [t, n] of dupTitle.slice(0, 10)) console.log(`  ${n}x  ${t.slice(0, 80)}`);
  }
  if (failed.length) {
    console.log('\n[audit] First 20 failing URLs:');
    for (const r of failed.slice(0, 20)) console.log(`  - ${r.url}\n      ${r.failures.join('; ')}`);
  }

  // ---- JSON report
  const json = {
    base: BASE,
    runAt: new Date().toISOString(),
    counts: {
      total: rows.length,
      passed: ok,
      failed: failed.length,
      duplicateCanonicalGroups: dupCanon.length,
      duplicateTitleGroups: dupTitle.length,
    },
    duplicateCanonicals: dupCanon.map(([url, count]) => ({ url, count })),
    duplicateTitles: dupTitle.map(([title, count]) => ({ title, count })),
    rows,
  };
  fs.writeFileSync(path.join(ROOT, 'seo-audit-report.json'), JSON.stringify(json, null, 2));

  // ---- Markdown report
  const md = [];
  md.push(`# SEO Uniqueness Audit — ${new Date().toISOString().slice(0, 19)}Z`);
  md.push('');
  md.push(`**Base:** ${BASE}`);
  md.push(`**Total URLs:** ${rows.length}  •  **Passed:** ${ok}  •  **Failed:** ${failed.length}`);
  md.push('');
  if (failed.length) {
    md.push('## Failures');
    md.push('| URL | Status | Issues |');
    md.push('|---|---|---|');
    for (const r of failed) md.push(`| ${r.url} | ${r.status} | ${r.failures.join('<br>')} |`);
    md.push('');
  } else {
    md.push('All URLs returned unique title, canonical, and meta description in raw HTML.');
    md.push('');
  }
  if (dupCanon.length) {
    md.push('## Duplicate Canonicals');
    for (const [c, n] of dupCanon) md.push(`- **${n}×** \`${c}\``);
    md.push('');
  }
  if (dupTitle.length) {
    md.push('## Duplicate Titles');
    for (const [t, n] of dupTitle) md.push(`- **${n}×** ${t}`);
    md.push('');
  }
  fs.writeFileSync(path.join(ROOT, 'seo-audit-report.md'), md.join('\n'));

  console.log(`\n[audit] wrote seo-audit-report.json + seo-audit-report.md`);
  process.exit(failed.length ? 1 : 0);
}

main().catch((e) => {
  console.error('[audit] fatal:', e);
  process.exit(2);
});
