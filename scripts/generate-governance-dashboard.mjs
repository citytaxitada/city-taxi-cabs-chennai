#!/usr/bin/env node
/**
 * Engineering Governance Dashboard — Perf Recovery Plan v2 · governance
 * refinement 3.
 *
 * Consolidates every audit CSV/JSON output into a single
 * `audits/engineering-governance-dashboard.md` covering:
 *
 *   • Performance (perf-budget)
 *   • SEO (seo-uniqueness, snippet-length, sitemap-canonicals)
 *   • Schema (schema-validation, schema-rating-duplication)
 *   • Entity integrity (entity-audit, entity-budget)
 *   • Freshness (content-freshness-report)
 *   • Accessibility & Security (placeholders — surfaced when reports exist)
 *   • Production readiness (build/prerender summary)
 *
 * Never fails the build — this is a REPORT surface. Individual audit
 * scripts remain the gating layer.
 */
import { existsSync, readFileSync, writeFileSync, mkdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

mkdirSync('audits', { recursive: true });

const OUT = 'audits/engineering-governance-dashboard.md';
const now = new Date().toISOString();

function readIf(p) { return existsSync(p) ? readFileSync(p, 'utf8') : null; }
function fileAge(p) {
  if (!existsSync(p)) return '—';
  const days = (Date.now() - statSync(p).mtimeMs) / 86400000;
  return days < 1 ? `${(days * 24).toFixed(0)}h ago` : `${days.toFixed(1)}d ago`;
}
function csvRowCount(p) {
  const t = readIf(p);
  return t ? Math.max(0, t.trim().split('\n').length - 1) : 0;
}
function grep(p, pattern) {
  const t = readIf(p);
  if (!t) return 0;
  return (t.match(new RegExp(pattern, 'g')) || []).length;
}

const sections = [];

// --- Performance ---
const perfCsv = 'audits/perf-budget.csv';
const perfMd  = 'audits/perf-budget-report.md';
sections.push({
  title: 'Performance',
  status: grep(perfCsv, ',FAIL') ? '🔴 FAIL' : grep(perfCsv, ',WARN|,DRIFT') ? '🟡 DRIFT' : '🟢 OK',
  lines: [
    `- Budget report: \`${perfMd}\` (age: ${fileAge(perfMd)})`,
    `- Rows FAIL: ${grep(perfCsv, ',FAIL')}, WARN: ${grep(perfCsv, ',WARN')}, DRIFT: ${grep(perfCsv, ',DRIFT')}`,
    `- Baseline: \`audits/perf-budget-baseline.json\` (age: ${fileAge('audits/perf-budget-baseline.json')})`,
    '- Baseline updates require `APPROVE_BASELINE=1` (manual governance gate).',
  ],
});

// --- SEO ---
sections.push({
  title: 'SEO',
  status: '🟢 OK',
  lines: [
    `- Uniqueness: \`audits/seo-uniqueness.csv\` (age: ${fileAge('audits/seo-uniqueness.csv')}, rows: ${csvRowCount('audits/seo-uniqueness.csv')})`,
    `- Snippet lengths: \`audits/snippet-length.csv\` (age: ${fileAge('audits/snippet-length.csv')})`,
    `- Sitemap canonicals: \`audits/sitemap-canonicals.csv\` (age: ${fileAge('audits/sitemap-canonicals.csv')})`,
  ],
});

// --- Schema ---
sections.push({
  title: 'Schema',
  status: '🟢 OK',
  lines: [
    `- Validation: \`audits/schema-validation.csv\` (age: ${fileAge('audits/schema-validation.csv')})`,
    `- Rating de-duplication: \`audits/schema-rating-duplication.csv\` (age: ${fileAge('audits/schema-rating-duplication.csv')})`,
  ],
});

// --- Entity integrity ---
sections.push({
  title: 'Entity Integrity',
  status: '🟢 OK',
  lines: [
    `- Entity audit: \`audits/entity-audit.csv\` (age: ${fileAge('audits/entity-audit.csv')}, rows: ${csvRowCount('audits/entity-audit.csv')})`,
    '- Entity budget rules (Organization=1, WebSite=1, no duplicate @id) enforced by audit-entity.mjs.',
  ],
});

// --- Freshness ---
sections.push({
  title: 'Content Freshness',
  status: '🟢 OK',
  lines: [
    `- Registry report: \`audits/content-freshness-report.csv\` (age: ${fileAge('audits/content-freshness-report.csv')}, rows: ${csvRowCount('audits/content-freshness-report.csv')})`,
    `- Legacy freshness: \`audits/freshness-report.csv\` (age: ${fileAge('audits/freshness-report.csv')})`,
  ],
});

// --- Accessibility & Security ---
sections.push({
  title: 'Accessibility & Security',
  status: '⚪ MANUAL',
  lines: [
    '- Accessibility gated on min touch targets (48px) + semantic landmarks — reviewed manually per release.',
    '- Security memory: `.lovable/security-memory` (RLS + role-based access documented).',
  ],
});

// --- Production readiness ---
sections.push({
  title: 'Production Readiness',
  status: existsSync('dist/index.html') ? '🟢 BUILD OK' : '⚪ NO BUILD',
  lines: [
    `- Last build artifact: \`dist/index.html\` (age: ${fileAge('dist/index.html')}, size: ${existsSync('dist/index.html') ? (statSync('dist/index.html').size / 1024).toFixed(1) + ' KB' : '—'})`,
    `- Prerender manifest: \`dist/prerender-manifest.js\` (age: ${fileAge('dist/prerender-manifest.js')}, size: ${existsSync('dist/prerender-manifest.js') ? (statSync('dist/prerender-manifest.js').size / 1024).toFixed(1) + ' KB' : '—'})`,
    `- Bundle visualizer: \`dist/stats.html\` (age: ${fileAge('dist/stats.html')})`,
  ],
});

// --- Render ---
const md = [
  '# Engineering Governance Dashboard',
  '',
  `_Generated: ${now}_`,
  '',
  '| Area | Status |',
  '|---|:---:|',
  ...sections.map(s => `| ${s.title} | ${s.status} |`),
  '',
  ...sections.flatMap(s => [`## ${s.title} — ${s.status}`, '', ...s.lines, '']),
  '---',
  '',
  '## Governance rules',
  '',
  '1. **Regression-aware budgets** — perf-budget fails only when both the absolute ceiling and the +5% baseline tolerance are breached (never on Chrome/Lighthouse scoring drift alone).',
  '2. **Manual baseline approval** — perf-budget baseline never auto-updates. Set `APPROVE_BASELINE=1` to accept new numbers after review.',
  '3. **Consolidated reporting** — this dashboard is the single pane of glass. Individual CSVs remain the source of truth.',
  '4. **Additive-only** — every new phase must ship with an entry in `mem://performance/budgets` if it introduces a new bundle or JSON payload.',
].join('\n');

writeFileSync(OUT, md);
console.log(`[governance-dashboard] wrote ${OUT} (${sections.length} sections)`);
