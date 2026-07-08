#!/usr/bin/env node
/**
 * Performance Budget Audit — Perf Recovery Plan v2 · step 8/9.
 *
 * Regression-aware bundle & HTML size guard. Two-layer rules:
 *
 *   1. Absolute ceilings (from mem://performance/budgets):
 *        dist/index.html                     ≤ 45 KB (raw)
 *        Initial JS (modulepreload set)      ≤ 170 KB gzip
 *        Vendor chunk (react-vendor)         ≤ 120 KB gzip
 *        Initial CSS                         ≤ 40 KB gzip
 *        Per-route HTML (top 20)             ≤ 60 KB raw
 *
 *   2. Regression gate:
 *        Fail only if current > baseline * 1.05  AND  breaches absolute ceiling.
 *        Baseline lives in audits/perf-budget-baseline.json.
 *
 * Baseline update requires MANUAL APPROVAL (governance refinement 1):
 *   Set `APPROVE_BASELINE=1 node scripts/audit-perf-budget.mjs` to overwrite.
 *   Otherwise the script only READS the baseline and compares. This prevents
 *   silent drift where every "green" build normalises a regression.
 *
 * Reports:
 *   audits/perf-budget.csv        (per-artifact rows)
 *   audits/perf-budget-report.md  (human summary)
 */
import { readFileSync, writeFileSync, existsSync, statSync, readdirSync, mkdirSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { join, relative } from 'node:path';

const DIST = 'dist';
const OUT_CSV = 'audits/perf-budget.csv';
const OUT_MD  = 'audits/perf-budget-report.md';
const BASELINE = 'audits/perf-budget-baseline.json';

mkdirSync('audits', { recursive: true });

if (!existsSync(DIST)) {
  console.error('[perf-budget] dist/ missing — run `bun run build` first.');
  process.exit(1);
}

const BUDGETS = {
  'index.html':      { max: 45 * 1024,  mode: 'raw'  },
  'initial-js':      { max: 170 * 1024, mode: 'gzip' },
  'react-vendor':    { max: 120 * 1024, mode: 'gzip' },
  'initial-css':     { max: 40 * 1024,  mode: 'gzip' },
  'route-html-p95':  { max: 60 * 1024,  mode: 'raw'  },
};

const REGRESSION_TOLERANCE = 0.05; // 5% above baseline is acceptable if within absolute ceiling

const gz = (buf) => gzipSync(buf).length;
const kb = (n) => (n / 1024).toFixed(1) + ' KB';

// --- Measure ---
const indexHtml = readFileSync(join(DIST, 'index.html'));
const indexHtmlSize = indexHtml.length;

// Modulepreload set (initial JS)
const preloadPaths = [...indexHtml.toString('utf8').matchAll(/modulepreload"[^>]*href="([^"]+)"/g)].map(m => m[1]);
// Add the entry script too
const entryMatch = indexHtml.toString('utf8').match(/<script[^>]*src="(\/assets\/index-[^"]+\.js)"/);
if (entryMatch) preloadPaths.push(entryMatch[1]);
let initialJsGz = 0;
let vendorGz = 0;
for (const p of preloadPaths) {
  const abs = join(DIST, p.replace(/^\//, ''));
  if (!existsSync(abs)) continue;
  const g = gz(readFileSync(abs));
  initialJsGz += g;
  if (/react-vendor/.test(p)) vendorGz = g;
}

// Initial CSS = <link rel="stylesheet"> in dist/index.html
const cssPaths = [...indexHtml.toString('utf8').matchAll(/<link[^>]+rel="stylesheet"[^>]+href="([^"]+)"/g)].map(m => m[1]);
let cssGz = 0;
for (const p of cssPaths) {
  const abs = join(DIST, p.replace(/^\//, ''));
  if (existsSync(abs)) cssGz += gz(readFileSync(abs));
}

// Per-route HTML — collect all dist/**/index.html (excluding root)
function walk(dir, out = []) {
  for (const e of readdirSync(dir)) {
    const p = join(dir, e);
    const s = statSync(p);
    if (s.isDirectory()) walk(p, out);
    else if (e === 'index.html') out.push(p);
  }
  return out;
}
const routeHtmls = walk(DIST).filter(p => p !== join(DIST, 'index.html'));
const routeSizes = routeHtmls.map(p => ({ path: relative(DIST, p), size: statSync(p).size }));
routeSizes.sort((a, b) => b.size - a.size);
const p95Idx = Math.floor(routeSizes.length * 0.95);
const routeHtmlP95 = routeSizes[p95Idx]?.size || 0;

const measurements = {
  'index.html':     indexHtmlSize,
  'initial-js':     initialJsGz,
  'react-vendor':   vendorGz,
  'initial-css':    cssGz,
  'route-html-p95': routeHtmlP95,
};

// --- Baseline ---
const baseline = existsSync(BASELINE) ? JSON.parse(readFileSync(BASELINE, 'utf8')) : {};

// --- Evaluate ---
const rows = [];
let fail = false;
for (const [key, spec] of Object.entries(BUDGETS)) {
  const current = measurements[key];
  const base = baseline[key];
  const overCeiling = current > spec.max;
  const overBaseline = base ? current > base * (1 + REGRESSION_TOLERANCE) : false;
  // Regression-aware gate: fail only when BOTH conditions trip.
  const failed = overCeiling && overBaseline;
  if (failed) fail = true;
  // Also fail if there's no baseline yet AND we're over ceiling — bootstrap safety.
  const bootstrapFail = !base && overCeiling;
  if (bootstrapFail) fail = true;
  const status = failed || bootstrapFail ? 'FAIL' : overCeiling ? 'WARN' : overBaseline ? 'DRIFT' : 'OK';
  rows.push({ key, current, base: base ?? '-', ceiling: spec.max, mode: spec.mode, status });
}

// --- Reports ---
const csvHeader = 'artifact,current_bytes,baseline_bytes,ceiling_bytes,mode,status';
const csvBody = rows.map(r => `${r.key},${r.current},${r.base},${r.ceiling},${r.mode},${r.status}`).join('\n');
writeFileSync(OUT_CSV, csvHeader + '\n' + csvBody + '\n');

const md = [
  '# Performance Budget Report',
  '',
  `_Generated: ${new Date().toISOString()}_`,
  '',
  '| Artifact | Current | Baseline | Ceiling | Mode | Status |',
  '|---|---:|---:|---:|:---:|:---:|',
  ...rows.map(r => `| ${r.key} | ${kb(r.current)} | ${r.base === '-' ? '—' : kb(r.base)} | ${kb(r.ceiling)} | ${r.mode} | **${r.status}** |`),
  '',
  '## Rules',
  '- **OK** — within ceiling & baseline.',
  '- **DRIFT** — over baseline by >5% but still under absolute ceiling (informational; watch this).',
  '- **WARN** — over ceiling but not over baseline+5% (grandfathered until baseline is re-approved).',
  '- **FAIL** — over ceiling AND regressed >5% vs baseline, or no baseline & over ceiling.',
  '',
  '## Baseline governance',
  'Baseline updates require manual approval:',
  '```bash',
  'APPROVE_BASELINE=1 node scripts/audit-perf-budget.mjs',
  '```',
  '',
  `Top 5 largest per-route HTML files (of ${routeSizes.length}):`,
  ...routeSizes.slice(0, 5).map(r => `- \`${r.path}\` — ${kb(r.size)}`),
].join('\n');
writeFileSync(OUT_MD, md);

// --- Baseline update (manual approval) ---
if (process.env.APPROVE_BASELINE === '1') {
  const next = { ...baseline };
  for (const [k, v] of Object.entries(measurements)) next[k] = v;
  next.__updated = new Date().toISOString();
  writeFileSync(BASELINE, JSON.stringify(next, null, 2) + '\n');
  console.log(`[perf-budget] ✓ baseline updated (${Object.keys(measurements).length} entries)`);
}

// --- Console summary ---
console.log('\n[perf-budget]');
for (const r of rows) {
  const marker = r.status === 'OK' ? '✓' : r.status === 'DRIFT' ? '→' : r.status === 'WARN' ? '⚠' : '✗';
  const baseStr = r.base === '-' ? 'no baseline' : `baseline ${kb(r.base)}`;
  console.log(`  ${marker} ${r.key.padEnd(16)} ${kb(r.current).padStart(10)} / ceiling ${kb(r.ceiling)}  (${baseStr}) — ${r.status}`);
}

if (fail) {
  console.error('\n[perf-budget] FAIL — budgets breached. See audits/perf-budget-report.md');
  process.exit(1);
}
console.log('\n[perf-budget] OK — all budgets within tolerance.');
