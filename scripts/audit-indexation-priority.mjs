#!/usr/bin/env node
/**
 * Patch 6 — Indexation Priority Audit (waste-budget cleanup)
 *
 * Classifies every URL in our sitemaps into three tiers:
 *
 *   A — MUST INDEX   : commercial/money pages + high-impression GSC URLs
 *   B — NICE TO HAVE : long-tail localities, district hubs, blog posts
 *   C — LOW PRIORITY : legal pages, alias/legacy URLs, very deep long-tail
 *
 * Reads all `public/sitemap-*.xml` files (skipping the index itself) and
 * writes:
 *
 *   audits/indexation-priority.csv     — tier table for analysis
 *   audits/indexation-priority.md      — human-readable summary
 *
 * Run:  node scripts/audit-indexation-priority.mjs
 *
 * NOTE: Read-only. Does NOT modify any sitemap. Use the report to decide
 * which URLs to promote to sitemap-priority.xml, leave in sitemap-long-tail.xml,
 * or remove entirely.
 */

import { readFileSync, readdirSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { resolve, join } from 'node:path';

const ROOT = resolve(process.cwd());
const PUBLIC_DIR = join(ROOT, 'public');
const AUDIT_DIR  = join(ROOT, 'audits');
if (!existsSync(AUDIT_DIR)) mkdirSync(AUDIT_DIR, { recursive: true });

// --- Tier rules ---------------------------------------------------------

// A-tier: explicit allow-list (money pages + high-CTR landing pages)
const A_TIER_EXACT = new Set([
  '/', '/tariff', '/airport-transfers', '/cab-booking-chennai',
  '/outstation-taxi-chennai', '/one-way-cab-chennai', '/round-trip-taxi-chennai',
  '/drop-taxi-chennai', '/chennai-airport-drop-taxi', '/night-taxi-chennai',
  '/luxury-car-rental-chennai', '/tempo-traveller-chennai',
  '/corporate-cab-chennai', '/wedding-car-hire-chennai',
  '/routes', '/locations', '/services', '/tamil-nadu', '/contact',
  '/sri-city', '/sri-city-corporate-cab', '/sullurupeta',
]);

const A_TIER_PREFIX = [
  // Major static route pages
  '/chennai-to-bangalore-taxi', '/chennai-to-pondicherry-taxi',
  '/chennai-to-tirupati-taxi',
  // Pondicherry hub cluster
  '/chennai-to-pondicherry-one-way-taxi',
  '/chennai-to-pondicherry-round-trip-taxi',
  '/chennai-to-pondicherry-tour-package',
  '/chennai-airport-to-pondicherry-taxi',
  '/pondicherry-to-chennai-taxi',
  // Patch 2 fare cluster
  '/fare-from-chennai-to-',
  // Patch 3 Sri City hub
  '/chennai-airport-to-sri-city', '/sri-city-airport-transfer',
  '/sri-city-employee-transport', '/sri-city-vendor-transport',
  '/sri-city-factory-visit-taxi', '/sri-city-executive-cab',
];

// C-tier: legal / alias / low-intent URLs
const C_TIER_EXACT = new Set([
  '/privacy-policy', '/terms-conditions', '/cancellation-policy',
  '/refund-policy', '/delivery-policy', '/data-deletion', '/best-practices',
  '/sitemap', '/auth', '/shop',
  '/book-reliable-cabs-in-chennai',
  '/reliable-cab-booking-service-in-chennai',
]);

const C_TIER_PREFIX = [
  '/blog',         // individual blogs are B-tier; the blog index is B
];

function classify(path) {
  if (A_TIER_EXACT.has(path)) return 'A';
  if (A_TIER_PREFIX.some(p => path.startsWith(p))) return 'A';

  if (C_TIER_EXACT.has(path)) return 'C';

  // Locality + TN hub pages = B (nice-to-have long tail)
  if (path.startsWith('/chennai/')) return 'B';
  if (path.startsWith('/tamil-nadu/')) return 'B';
  if (path.startsWith('/blog/')) return 'B';

  // Reverse routes and dynamic /chennai-to-*-taxi pages = B
  if (path.startsWith('/chennai-to-') && path.endsWith('-taxi')) return 'B';
  if (path.endsWith('-to-chennai-taxi')) return 'B';

  // About / FAQ / travel-guide / hotel-comparison / sitemap-style
  if (['/about', '/faq', '/travel-guide', '/hotel-comparison'].includes(path)) return 'B';

  // Unknown → default B (review manually)
  return 'B';
}

const REASONS = {
  A: 'Must index — commercial money page or high-CTR landing',
  B: 'Nice to have — long-tail topical or supporting content',
  C: 'Low priority — legal, alias, or thin URL (consider removal)',
};

// --- Sitemap parsing ----------------------------------------------------

const SITEMAP_FILES = readdirSync(PUBLIC_DIR)
  .filter(f => f.startsWith('sitemap-') && f.endsWith('.xml') && f !== 'sitemap-index.xml');

const urls = new Map(); // path -> { sitemap, priority }

for (const file of SITEMAP_FILES) {
  const xml = readFileSync(join(PUBLIC_DIR, file), 'utf8');
  const blocks = xml.match(/<url>[\s\S]*?<\/url>/g) || [];
  for (const block of blocks) {
    const loc      = block.match(/<loc>(.*?)<\/loc>/)?.[1];
    const priority = block.match(/<priority>(.*?)<\/priority>/)?.[1] || '';
    if (!loc) continue;
    const path = loc.replace(/^https?:\/\/[^/]+/, '').replace(/\/$/, '') || '/';
    if (!urls.has(path)) urls.set(path, { sitemap: file, priority });
  }
}

// --- Classify ----------------------------------------------------------

const rows = [...urls.entries()]
  .map(([path, meta]) => ({
    path,
    sitemap: meta.sitemap,
    priority: meta.priority,
    tier: classify(path),
  }))
  .sort((a, b) => a.tier.localeCompare(b.tier) || a.path.localeCompare(b.path));

const counts = rows.reduce(
  (acc, r) => ((acc[r.tier]++, acc)),
  { A: 0, B: 0, C: 0 },
);

// --- Emit CSV ----------------------------------------------------------

const csv = ['tier,path,sitemap,priority,recommendation'];
for (const r of rows) {
  const rec =
    r.tier === 'A' && r.sitemap !== 'sitemap-priority.xml'
      ? 'PROMOTE to sitemap-priority.xml'
      : r.tier === 'C' && r.sitemap !== 'sitemap-pages.xml'
      ? 'KEEP in sitemap-pages.xml at priority 0.3 (legal) or REMOVE if non-legal alias'
      : 'keep as-is';
  csv.push(`${r.tier},${r.path},${r.sitemap},${r.priority},"${rec}"`);
}
writeFileSync(join(AUDIT_DIR, 'indexation-priority.csv'), csv.join('\n'));

// --- Emit Markdown summary --------------------------------------------

const md = [];
md.push('# Indexation Priority Audit (Patch 6)');
md.push('');
md.push(`Generated: ${new Date().toISOString()}`);
md.push(`Total URLs across sitemaps: **${rows.length}**`);
md.push('');
md.push('| Tier | Count | Description |');
md.push('|------|-------|-------------|');
md.push(`| A (Must index)   | ${counts.A} | ${REASONS.A} |`);
md.push(`| B (Nice to have) | ${counts.B} | ${REASONS.B} |`);
md.push(`| C (Low priority) | ${counts.C} | ${REASONS.C} |`);
md.push('');
md.push('## Action items');
md.push('');

const aMisplaced = rows.filter(r => r.tier === 'A' && r.sitemap !== 'sitemap-priority.xml');
const cMisplaced = rows.filter(r => r.tier === 'C' && r.sitemap !== 'sitemap-pages.xml');

if (aMisplaced.length) {
  md.push(`### 🔼 Promote ${aMisplaced.length} A-tier URLs to sitemap-priority.xml`);
  md.push('');
  for (const r of aMisplaced) md.push(`- \`${r.path}\` (currently in \`${r.sitemap}\`)`);
  md.push('');
}

if (cMisplaced.length) {
  md.push(`### 🔽 Move ${cMisplaced.length} C-tier URLs to sitemap-pages.xml or remove`);
  md.push('');
  for (const r of cMisplaced) md.push(`- \`${r.path}\` (currently in \`${r.sitemap}\`)`);
  md.push('');
}

md.push('## Full breakdown');
md.push('');
md.push('See `audits/indexation-priority.csv` for the per-URL table.');
md.push('');
md.push('## How to act on this report');
md.push('');
md.push('1. **A-tier URLs** must live in `sitemap-priority.xml` (crawled first).');
md.push('2. **B-tier URLs** belong in `sitemap-long-tail.xml` or category sitemaps.');
md.push('3. **C-tier URLs** stay in `sitemap-pages.xml` at priority 0.3 (legal) or get removed (legacy aliases).');
md.push('4. After re-balancing, run `npm run sitemap` (or the existing sitemap-generate script) and re-submit `sitemap-index.xml` in Google Search Console.');
md.push('');

writeFileSync(join(AUDIT_DIR, 'indexation-priority.md'), md.join('\n'));

console.log(`✅ Indexation audit complete`);
console.log(`   Total URLs: ${rows.length}`);
console.log(`   A: ${counts.A}  B: ${counts.B}  C: ${counts.C}`);
console.log(`   A-tier needing promotion: ${aMisplaced.length}`);
console.log(`   C-tier needing demotion:  ${cMisplaced.length}`);
console.log(`   Wrote: audits/indexation-priority.csv`);
console.log(`   Wrote: audits/indexation-priority.md`);
