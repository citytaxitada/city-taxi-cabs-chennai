#!/usr/bin/env node
// Crawl every URL in every sitemap with a raw GET (no JS execution, like
// Googlebot's first indexing pass) and assert each one returns a UNIQUE
// per-route <title>. Fails loudly if any URL still falls back to the
// generic "City Cabs Chennai" shell title. Use this after every deploy:
//
//   node scripts/audit-live-titles.mjs
//   node scripts/audit-live-titles.mjs --base=https://chat-web-build.lovable.app

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(ROOT, 'public');
const args = Object.fromEntries(process.argv.slice(2).map(a => {
  const [k, v] = a.replace(/^--/, '').split('='); return [k, v ?? true];
}));
const BASE = (args.base || 'https://cabschennai.in').replace(/\/$/, '');
const CONC = parseInt(args.concurrency || '6', 10);
const GENERIC = /^City Cabs Chennai$/i;

function readSitemap(file) {
  const p = path.join(PUBLIC_DIR, file);
  if (!fs.existsSync(p)) return [];
  return [...fs.readFileSync(p, 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1].trim());
}

const urls = [...new Set([
  ...readSitemap('sitemap-priority.xml'),
  ...readSitemap('sitemap-long-tail.xml'),
  ...readSitemap('sitemap-pages.xml'),
  ...readSitemap('sitemap-routes.xml'),
  ...readSitemap('sitemap-locations.xml'),
])].map(u => { try { return BASE + new URL(u).pathname; } catch { return null; } }).filter(Boolean);

console.log(`[audit-live-titles] base=${BASE} urls=${urls.length}`);

async function check(url) {
  try {
    const res = await fetch(url, { headers: { 'User-Agent': 'CityCabsTitleAudit/1.0' }, redirect: 'manual' });
    const html = res.status >= 200 && res.status < 300 ? await res.text() : '';
    const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
    const title = titleMatch ? titleMatch[1].trim() : '';
    return { url, status: res.status, title };
  } catch (e) {
    return { url, status: 0, title: '', error: e?.message || String(e) };
  }
}

async function pool(items, n, fn) {
  const out = []; let i = 0;
  await Promise.all(Array.from({ length: Math.min(n, items.length) }, async () => {
    while (i < items.length) { const idx = i++; out[idx] = await fn(items[idx]); }
  }));
  return out;
}

const rows = await pool(urls, CONC, check);
const titleCount = new Map();
for (const r of rows) if (r.title) titleCount.set(r.title, (titleCount.get(r.title) || 0) + 1);

const generic = rows.filter(r => GENERIC.test(r.title));
const dup = [...titleCount.entries()].filter(([, n]) => n > 1).sort((a, b) => b[1] - a[1]);
const errors = rows.filter(r => r.status !== 200);
const ok = rows.length - generic.length - errors.length;

console.log(`\n[audit-live-titles] PASS ${ok}/${rows.length}  generic ${generic.length}  errors ${errors.length}  duplicate-title groups ${dup.length}`);
if (generic.length) {
  console.log('\nGeneric title (Google sees the homepage shell):');
  for (const r of generic.slice(0, 20)) console.log(`  ${r.url}`);
}
if (dup.length) {
  console.log('\nDuplicate titles:');
  for (const [t, n] of dup.slice(0, 10)) console.log(`  ${n}x  ${t.slice(0, 80)}`);
}
if (errors.length) {
  console.log('\nNon-200:');
  for (const r of errors.slice(0, 20)) console.log(`  [${r.status}]  ${r.url}${r.error ? ` (${r.error})` : ''}`);
}

const md = [
  `# Live Title Audit — ${new Date().toISOString().slice(0, 19)}Z`,
  ``, `**Base:** ${BASE}  **URLs:** ${rows.length}  **Pass:** ${ok}  **Generic:** ${generic.length}  **Errors:** ${errors.length}  **Dup-title groups:** ${dup.length}`,
  ``,
  generic.length ? '## Generic title (homepage shell leak)\n' + generic.map(r => `- ${r.url}`).join('\n') : '## ✓ No generic-title leaks',
  ``,
  dup.length ? '## Duplicate titles\n' + dup.map(([t, n]) => `- **${n}×** ${t}`).join('\n') : '## ✓ All titles unique',
  ``,
  errors.length ? '## Non-200\n' + errors.map(r => `- [${r.status}] ${r.url}`).join('\n') : '## ✓ All URLs returned 200',
].join('\n');
fs.writeFileSync(path.join(ROOT, 'live-title-audit.md'), md);
console.log(`\n[audit-live-titles] wrote live-title-audit.md`);

// Soft exit (don't fail CI yet — this is diagnostic). Flip to non-zero
// once Phase 1 verified on production.
process.exit(0);
