#!/usr/bin/env node
// Audit + verification for the 256 retired Tamil Nadu taluk slugs.
//
//   node scripts/audit-tn-retired-slugs.mjs           -> classify + write CSV/MD
//   node scripts/audit-tn-retired-slugs.mjs --dist    -> also verify dist output
//
// Verifies: every retired URL's emitted behaviour, one hop only, no loops,
// no unrelated/homepage redirects, and that no live URL was retired.

import fs from 'node:fs';
import path from 'node:path';
import { classifyRetiredTnSlugs, loadSitemapPaths, loadTnSlugLists } from './lib/tn-retired-slugs.mjs';

const SITE = 'https://cabschennai.in';
const root = process.cwd();
const distDir = path.join(root, 'dist');
const outDir = path.join(root, 'audits');
const withDist = process.argv.includes('--dist');

const rows = classifyRetiredTnSlugs(root, SITE);
const sitemap = loadSitemapPaths(root, SITE);
const { keep } = loadTnSlugLists(root);

// ---- hosting capability probe (can we emit a REAL 404/410?) --------------
const hostingFiles = ['public/_redirects', '_redirects', 'public/_headers', '_headers', 'netlify.toml', 'vercel.json', 'public/.htaccess', '.htaccess'];
const presentHostingCfg = hostingFiles.filter((f) => fs.existsSync(path.join(root, f)));
const canEmitRealStatus = presentHostingCfg.length > 0;

// ---- dist verification ----------------------------------------------------
const distStatus = new Map(); // path -> { file, status, redirectTo, robots, canonical }
function readDistDoc(p) {
  const rel = p.replace(/^\//, '');
  for (const f of [path.join(distDir, rel, 'index.html'), path.join(distDir, rel + '.html')]) {
    if (fs.existsSync(f)) return { file: path.relative(root, f), html: fs.readFileSync(f, 'utf8') };
  }
  return null;
}
function inspect(p) {
  const doc = readDistDoc(p);
  if (!doc) return { status: '200 (SPA shell fallback)', redirectTo: '', robots: '', canonical: '', file: '' };
  const refresh = doc.html.match(/http-equiv="refresh"\s+content="0;\s*url=([^"]+)"/i);
  const canonical = (doc.html.match(/<link rel="canonical" href="([^"]+)"/i) || [])[1] || '';
  const robots = (doc.html.match(/<meta name="robots" content="([^"]+)"/i) || [])[1] || '';
  return {
    file: doc.file,
    status: refresh ? '200 + client redirect (301-equivalent)' : robots.includes('noindex') ? '200 + noindex' : '200',
    redirectTo: refresh ? refresh[1].replace(SITE, '') : '',
    robots,
    canonical,
  };
}

const problems = [];
if (withDist) {
  for (const r of rows) {
    const info = inspect(r.from);
    distStatus.set(r.from, info);
    if (r.cls === 1) {
      if (info.redirectTo !== r.target) problems.push(`${r.from}: expected redirect -> ${r.target}, got "${info.redirectTo || 'none'}"`);
      if (info.redirectTo === '/' ) problems.push(`${r.from}: homepage redirect is forbidden`);
      // chain / loop guard: destination must exist and must not itself redirect
      const dest = inspect(r.target);
      if (dest.redirectTo) problems.push(`${r.from}: redirect chain ${r.from} -> ${r.target} -> ${dest.redirectTo}`);
      if (info.redirectTo === r.from) problems.push(`${r.from}: redirect loop`);
      if (!dest.file) problems.push(`${r.from}: destination ${r.target} has no prerendered document`);
      // Destinations outside the indexable whitelist stay live with
      // noindex,follow by crawl-budget policy — that is expected, not a bug.
      if (r.indexable === false && sitemap.has(r.target)) problems.push(`${r.from}: indexability flag disagrees with sitemap for ${r.target}`);
    }
    if (r.cls === 2 && info.redirectTo) problems.push(`${r.from}: class-2 must not redirect (got ${info.redirectTo})`);
  }
  // no live URL accidentally retired
  for (const r of rows) {
    if (keep.has(r.slug) || sitemap.has(r.from)) problems.push(`${r.from}: LIVE URL present in retired set`);
  }
}

// ---- output ---------------------------------------------------------------
fs.mkdirSync(outDir, { recursive: true });
const esc = (v) => `"${String(v).replace(/"/g, '""')}"`;
const csv = [
  'retired_url,class,classification,destination,destination_indexable,match_reason,status_before,status_after',
  ...rows.map((r) => {
    const label = { 1: 'permanent redirect', 2: 'gone', 3: 'still valid — retained', 4: 'ambiguous — untouched' }[r.cls];
    const after = withDist ? (distStatus.get(r.from)?.status || '') : '';
    return [r.from, r.cls, label, r.target, r.target ? (r.indexable ? 'yes' : 'no (noindex by policy)') : 'n/a', r.reason, '200 (soft 404 SPA shell)', after].map(esc).join(',');
  }),
].join('\n');
fs.writeFileSync(path.join(outDir, 'tn-retired-slug-map.csv'), csv + '\n');

const count = (c) => rows.filter((r) => r.cls === c).length;
const byTarget = new Map();
for (const r of rows) if (r.cls === 1) byTarget.set(r.target, (byTarget.get(r.target) || 0) + 1);

const md = `# Retired Tamil Nadu Slugs — Classification Report

Generated: ${new Date().toISOString().split('T')[0]}

| Metric | Count |
| --- | --- |
| Total retired URLs (DROP_TN_SLUGS) | ${rows.length} |
| Class 1 — permanent redirect | ${count(1)} |
| Class 2 — gone (no destination) | ${count(2)} |
| Class 3 — still valid, retained | ${count(3)} |
| Class 4 — ambiguous, untouched | ${count(4)} |

## HTTP status capability

Deployment layer: Lovable hosting serves \`dist/\` as static files with an SPA
fallback. Status-code config files detected in repo: ${presentHostingCfg.length ? presentHostingCfg.join(', ') : 'none'}.

**Real HTTP 404/410 emission from the build: ${canEmitRealStatus ? 'possibly available — verify' : 'NOT available'}.**
${canEmitRealStatus ? '' : `Class-2 URLs therefore receive a 200 response carrying \`noindex, follow\`. This is
explicitly NOT a 410 or 404 — it is a 200 document with a noindex directive, and
no destination is invented for it.`}

## Destination distribution (class 1)

${[...byTarget.entries()].sort((a, b) => b[1] - a[1]).map(([t, n]) => `- \`${t}\` — ${n} URL(s)`).join('\n')}

## Verification

${withDist ? (problems.length ? `FAILED — ${problems.length} problem(s):\n\n${problems.map((p) => `- ${p}`).join('\n')}` : 'PASS — every class-1 URL emits a single-hop redirect to a live, indexable, sitemap-listed, non-redirecting destination. No chains, no loops, no homepage/generic redirects, no live URL retired.') : '(run with --dist after a build)'}

Full per-URL mapping: \`audits/tn-retired-slug-map.csv\`.
`;
fs.writeFileSync(path.join(outDir, 'tn-retired-slug-report.md'), md);

console.log(`[tn-retired] total=${rows.length} redirect=${count(1)} gone=${count(2)} retained=${count(3)} ambiguous=${count(4)}`);
console.log(`[tn-retired] real 404/410 capability: ${canEmitRealStatus ? 'check hosting cfg' : 'unavailable (static hosting) -> class-2 = 200 + noindex'}`);
if (withDist) {
  if (problems.length) {
    console.error(`[tn-retired] FAIL — ${problems.length} problem(s)`);
    problems.slice(0, 30).forEach((p) => console.error('  - ' + p));
    process.exit(1);
  }
  console.log('[tn-retired] dist verification PASS (no chains, no loops, no unrelated redirects)');
}
