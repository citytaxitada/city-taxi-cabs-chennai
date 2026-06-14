#!/usr/bin/env node
/**
 * Sitemap quality gate — runs in `prebuild` so bad entries never reach prod.
 *
 * Enforces (June 2026 single-source policy):
 *   1. Every <loc> uses scheme=https and host=cabschennai.in (no www, no http).
 *   2. No URL appears in more than one child sitemap.
 *   3. Every child sitemap referenced in sitemap-index.xml exists on disk.
 *   4. /sitemap.xml MUST exist as a byte-identical mirror of /sitemap-index.xml
 *      (Google had the legacy URL cached for months — serving the same
 *      sitemapindex at both URLs is what keeps the cohort consistent).
 *
 * Network reachability checks (HTTP 200, no redirects) are intentionally NOT
 * performed here so offline / CI builds stay fast. Use
 * `node scripts/audit-seo-uniqueness.mjs` for the live network audit.
 *
 * Exit code: 0 = pass, 1 = fail.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.resolve(__dirname, '..', 'public');
const CANONICAL_HOST = 'cabschennai.in';

const errors = [];
const warnings = [];

function readXml(file) {
  const p = path.join(PUBLIC_DIR, file);
  if (!fs.existsSync(p)) return null;
  return fs.readFileSync(p, 'utf8');
}

function extractLocs(xml) {
  const out = [];
  const re = /<loc>([^<]+)<\/loc>/g;
  let m;
  while ((m = re.exec(xml)) !== null) out.push(m[1].trim());
  return out;
}

// 0) Legacy /sitemap.xml is REQUIRED and must be a byte-identical mirror of
// sitemap-index.xml. Background: Google had the old monolithic /sitemap.xml
// indexed and kept it as a "Referring page" for several localities in GSC
// even after we removed it. Serving the same <sitemapindex> at both URLs
// makes the legacy URL safe instead of conflicting.
{
  const legacyPath = path.join(PUBLIC_DIR, 'sitemap.xml');
  const indexPath = path.join(PUBLIC_DIR, 'sitemap-index.xml');
  if (!fs.existsSync(legacyPath)) {
    errors.push('public/sitemap.xml is missing — must mirror sitemap-index.xml (regenerate via scripts/generate-sitemaps.mjs).');
  } else if (fs.existsSync(indexPath)) {
    const a = fs.readFileSync(legacyPath, 'utf8');
    const b = fs.readFileSync(indexPath, 'utf8');
    if (a !== b) {
      errors.push('public/sitemap.xml is out of sync with sitemap-index.xml — re-run scripts/generate-sitemaps.mjs.');
    }
  }
}

// 1) Sitemap index must exist and reference real files.
const indexXml = readXml('sitemap-index.xml');
if (!indexXml) {
  errors.push('public/sitemap-index.xml is missing.');
} else {
  const childrenFromIndex = extractLocs(indexXml);
  for (const url of childrenFromIndex) {
    let parsed;
    try { parsed = new URL(url); } catch { errors.push(`Bad URL in sitemap-index: ${url}`); continue; }
    if (parsed.protocol !== 'https:') errors.push(`Index references non-https sitemap: ${url}`);
    if (parsed.hostname !== CANONICAL_HOST) errors.push(`Index references wrong host: ${url}`);
    const file = parsed.pathname.replace(/^\//, '');
    if (!fs.existsSync(path.join(PUBLIC_DIR, file))) errors.push(`Index references missing file: public/${file}`);
  }
}

// 2) Validate each child sitemap.
const childSitemaps = ['sitemap-priority.xml', 'sitemap-long-tail.xml'];
const seen = new Map(); // url -> sitemap-name (for duplicate detection across files)

for (const file of childSitemaps) {
  const xml = readXml(file);
  if (!xml) { errors.push(`Missing sitemap: public/${file}`); continue; }

  const locs = extractLocs(xml);
  if (locs.length === 0) errors.push(`${file} has zero <loc> entries.`);

  const seenInFile = new Set();
  for (const url of locs) {
    let parsed;
    try { parsed = new URL(url); } catch { errors.push(`${file}: malformed URL ${url}`); continue; }

    if (parsed.protocol !== 'https:') errors.push(`${file}: non-https URL ${url}`);
    if (parsed.hostname !== CANONICAL_HOST) {
      errors.push(`${file}: wrong host (${parsed.hostname}) — must be ${CANONICAL_HOST}`);
    }
    if (parsed.search) warnings.push(`${file}: URL has query string (${url}) — usually undesirable.`);
    if (parsed.pathname.length > 1 && parsed.pathname.endsWith('/')) {
      errors.push(`${file}: trailing slash on ${url} — htaccess will 301, wasting crawl budget.`);
    }

    const key = `${parsed.hostname}${parsed.pathname}`;
    if (seenInFile.has(key)) errors.push(`${file}: duplicate URL inside file: ${url}`);
    seenInFile.add(key);

    if (seen.has(key) && seen.get(key) !== file) {
      errors.push(`Duplicate URL across sitemaps: ${url} appears in both ${seen.get(key)} and ${file}`);
    }
    seen.set(key, file);
  }
}

// Report
console.log(`[validate-sitemap] checked ${seen.size} URLs across ${childSitemaps.length} sitemaps`);
if (warnings.length) {
  console.warn(`\n[validate-sitemap] ${warnings.length} warning(s):`);
  for (const w of warnings) console.warn(`  ! ${w}`);
}
if (errors.length) {
  console.error(`\n[validate-sitemap] ${errors.length} error(s):`);
  for (const e of errors) console.error(`  ✗ ${e}`);
  process.exit(1);
}
console.log('[validate-sitemap] OK — no broken sitemap entries.');
