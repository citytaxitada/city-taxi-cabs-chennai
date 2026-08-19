#!/usr/bin/env node
/**
 * Chennai Airport P0/P1 regression audit.
 *
 * Guards the corrections made in the "Chennai Airport P0/P1 Factual Correction
 * Sprint" against reintroduction. Scans src/, public/, index.html and — when a
 * build exists — the generated dist/ HTML.
 *
 * Usage: node scripts/audit-airport-regression.mjs
 * Exits 1 when any check fails.
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const SCAN_DIRS = ['src', 'public'];
const EXTRA_FILES = ['index.html'];
const SKIP_DIRS = new Set(['node_modules', 'dist', '.git', 'audits']);
const SKIP_FILES = new Set([
  path.join('scripts', 'audit-airport-regression.mjs'),
]);

/** Files that legitimately document the corrections themselves. */
const ALLOWLIST = [/^src[\\/]data[\\/]airportFacts\.ts$/];

const CHECKS = [
  {
    id: 'A/B',
    name: 'Terminal allocation consistency (T1/T4 domestic, T2 international)',
    patterns: [
      /Terminal\s*1\s*\((?:the\s*)?international/i,
      /Terminal\s*4\s*\((?:the\s*)?international/i,
      /Terminal\s*2\s*\((?:the\s*)?domestic/i,
      /T1\s*\(international\)/i,
      /T4\s*\(international\)/i,
      /T2\s*\(domestic\)/i,
      /T4\s+international/i,
      /Terminal\s*4\s+for\s+international/i,
      /Terminal\s*3|T3\s*\(/i,
    ],
  },
  {
    id: 'C',
    name: 'No unsupported ₹185 airport entry fee',
    patterns: [/(airport[^.]{0,60}₹\s?185)|(₹\s?185[^.]{0,60}(airport|entry))/i],
  },
  {
    id: 'D',
    name: 'No obsolete airport pickup instructions (flag pole / bays / arrival-gate as the general point)',
    patterns: [
      /flag\s*pole/i,
      /national\s+flag/i,
      /Bay\s*\d+\s*for\s*cab/i,
      /(arrivals?\s*(exit|gate|hall))[^.]{0,40}(name\s*(board|placard)|driver\s*wait)/i,
      /driver\s+waits?\s+at\s+(the\s+)?arrivals?/i,
      /opposite\s+T1/i,
      /kiss-and-fly/i,
    ],
  },
  {
    id: 'E',
    name: 'No broad automatic / real-time flight tracking claims',
    patterns: [
      /real[-\s]?time\s+flight\s+track/i,
      /live\s+flight\s+track/i,
      /track\s+(all\s+)?(your\s+)?flights?\s+in\s+real/i,
      /flight\s+status\s+in\s+real[-\s]?time/i,
      /auto-?adjusts?\s+(to|for)/i,
      /re-?positions?\s+the\s+driver\s+automatically/i,
      /monitors?\s+your\s+flight\s+number\s+in\s+real/i,
      /every\s+airport\s+(booking|pickup)\s+includes\s+real/i,
    ],
  },
  {
    id: 'F',
    name: 'No unrestricted on-demand 24/7 airport availability claims',
    patterns: [
      /standby\s+fleet/i,
      /dispatched\s+(in|within)\s+10[–-]15\s+minutes/i,
      /airport\s+taxi\s+available\s+anytime/i,
      /guaranteed\s+immediate\s+(vehicle|cab)/i,
    ],
  },
  {
    id: 'G',
    name: 'No first-party Review / AggregateRating schema',
    patterns: [/"@type"\s*:\s*"AggregateRating"/, /"@type"\s*:\s*"Review"/, /^\s*aggregateRating\s*:/],
  },
  {
    id: 'I',
    // Scoped to company-scale volume claims. Unrelated verified facts (city
    // population, insurance cover amounts) are intentionally not flagged.
    name: 'No reintroduced 1.8 lakh / 1.2 crore / 5 lakh company-volume claims',
    patterns: [
      /(1\.8\s*lakh|1\.2\s*crore|5\s*lakh)\+?\s*(rides|trips|bookings|customers|passengers|km)/i,
      /(dispatched|completed|served)\s+(1\.8\s*lakh|1\.2\s*crore|5\s*lakh)/i,
      /2,?450\s+reviews/i,
    ],
  },

];

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP_DIRS.has(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (/\.(ts|tsx|js|mjs|txt|html|json|md)$/.test(e.name)) out.push(p);
  }
  return out;
}

const files = [];
for (const d of SCAN_DIRS) {
  const abs = path.join(ROOT, d);
  if (fs.existsSync(abs)) walk(abs, files);
}
for (const f of EXTRA_FILES) {
  const abs = path.join(ROOT, f);
  if (fs.existsSync(abs)) files.push(abs);
}
const distDir = path.join(ROOT, 'dist');
const distFiles = fs.existsSync(distDir)
  ? walk(distDir, []).filter((f) => f.endsWith('.html'))
  : [];

const targets = [...files, ...distFiles];
const failures = [];

for (const check of CHECKS) {
  for (const abs of targets) {
    const rel = path.relative(ROOT, abs);
    if (SKIP_FILES.has(rel)) continue;
    if (ALLOWLIST.some((re) => re.test(rel))) continue;
    if (rel.includes('tailwind.config')) continue;
    const content = fs.readFileSync(abs, 'utf8');
    const lines = content.split('\n');
    for (const re of check.patterns) {
      lines.forEach((line, i) => {
        if (re.test(line)) {
          failures.push({ check: check.id, name: check.name, file: rel, line: i + 1, text: line.trim().slice(0, 160) });
        }
      });
    }
  }
}

console.log('Chennai Airport P0/P1 regression audit');
console.log(`Scanned ${files.length} source files and ${distFiles.length} generated HTML files.\n`);

const byCheck = new Map();
for (const f of failures) byCheck.set(f.check, [...(byCheck.get(f.check) || []), f]);

for (const check of CHECKS) {
  const hits = byCheck.get(check.id) || [];
  console.log(`${hits.length === 0 ? 'PASS' : 'FAIL'}  [${check.id}] ${check.name}${hits.length ? ` — ${hits.length} hit(s)` : ''}`);
  for (const h of hits.slice(0, 25)) console.log(`        ${h.file}:${h.line}  ${h.text}`);
  if (hits.length > 25) console.log(`        … ${hits.length - 25} more`);
}

if (failures.length) {
  console.log(`\n${failures.length} regression hit(s) found.`);
  process.exit(1);
}
console.log('\nAll airport regression checks passed.');
