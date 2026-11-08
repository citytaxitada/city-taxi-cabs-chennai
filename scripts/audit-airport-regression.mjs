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
const negativeSkips = [];

/**
 * Negative-assertion context: the line DISCLAIMS a claim rather than making it.
 *  - entries inside a `notClaimed: [ ... ]` array (MCP policy tools)
 *  - "No … is claimed / is offered" disclaimers
 *  - test-fixture lines that assert absence (`.not.toContain`, obsolete lists)
 * Everything else — including production page copy — is still scanned.
 */
const NEGATION_LINE = /\bNo\b[^.]*\b(is|are)\s+(claimed|offered)\b/;
const TEST_NEGATIVE_LINE = /(\.not\.to|obsolete|forbidden|banned)/i;
const isTestFile = (rel) => /(^|[\\/])__tests__[\\/]|\.test\.(ts|tsx|mjs|js)$/.test(rel);

export function scanContent(rel, content, checks = CHECKS) {
  const hits = [];
  const skipped = [];
  const lines = content.split('\n');
  let inNotClaimed = false;
  lines.forEach((line, i) => {
    if (/notClaimed\s*:\s*\[/.test(line)) inNotClaimed = true;
    const negative =
      inNotClaimed || NEGATION_LINE.test(line) || (isTestFile(rel) && TEST_NEGATIVE_LINE.test(line));
    for (const check of checks) {
      for (const re of check.patterns) {
        if (re.test(line)) {
          const rec = { check: check.id, name: check.name, file: rel, line: i + 1, text: line.trim().slice(0, 160) };
          (negative ? skipped : hits).push(rec);
          break;
        }
      }
    }
    if (inNotClaimed && /\]/.test(line)) inNotClaimed = false;
  });
  return { hits, skipped };
}

// Self-test: genuine contradictions must still fail; disclaimers must not.
{
  const fixtures = [
    ['src/pages/Fake.tsx', 'Our driver waits at the arrival gate with a name board.', true],
    ['src/pages/Fake.tsx', 'We offer real-time flight tracking on every booking.', true],
    ['src/pages/Fake.tsx', 'A standby fleet is parked at MAA.', true],
    ['src/lib/mcp/tools/x.ts', 'notClaimed: [\n  "standby fleet",\n]', false],
    ['src/lib/mcp/tools/x.ts', '"No guaranteed immediate dispatch or standby fleet is offered."', false],
    ['src/lib/__tests__/x.test.ts', 'for (const obsolete of ["flag pole"]) {', false],
    ['src/lib/__tests__/x.test.ts', 'const copy = "meet at the flag pole";', true],
  ];
  for (const [rel, text, shouldFail] of fixtures) {
    const { hits } = scanContent(rel, text);
    if ((hits.length > 0) !== shouldFail) {
      console.error(`Self-test failed for ${rel}: "${text}" expected ${shouldFail ? 'a hit' : 'no hit'}`);
      process.exit(2);
    }
  }
}

for (const abs of targets) {
  const rel = path.relative(ROOT, abs);
  if (SKIP_FILES.has(rel)) continue;
  if (ALLOWLIST.some((re) => re.test(rel))) continue;
  if (rel.includes('tailwind.config')) continue;
  const { hits, skipped } = scanContent(rel, fs.readFileSync(abs, 'utf8'));
  failures.push(...hits);
  negativeSkips.push(...skipped);
}

console.log('Chennai Airport P0/P1 regression audit');
console.log(`Scanned ${files.length} source files and ${distFiles.length} generated HTML files.`);
console.log(`Self-test passed. ${negativeSkips.length} negative-assertion line(s) (disclaimers / test fixtures) not counted.\n`);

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
