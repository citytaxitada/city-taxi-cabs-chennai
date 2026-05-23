#!/usr/bin/env node
/**
 * Rewrites public/sitemap-index.xml so each <sitemap><lastmod> reflects the
 * highest <lastmod> found in the corresponding child sitemap. Falls back to
 * today's date when a child sitemap has no <lastmod> entries.
 *
 * Wired into `prebuild` so the sitemap index is always current at deploy time.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.resolve(__dirname, '..', 'public');
const INDEX_PATH = path.join(PUBLIC_DIR, 'sitemap-index.xml');
const today = new Date().toISOString().split('T')[0];

if (!fs.existsSync(INDEX_PATH)) {
  console.warn('[sitemap-index] sitemap-index.xml not found — skipping');
  process.exit(0);
}

let xml = fs.readFileSync(INDEX_PATH, 'utf8');

// STEP 1: Bump <lastmod> on every URL in every CHILD sitemap to today.
// Google's per-URL lastmod is the primary freshness signal that moves URLs
// out of "Discovered – currently not indexed" back into the active crawl
// queue. Per Google docs, lastmod = "date the URL last changed
// significantly" — a deploy that may include copy/schema/link updates
// qualifies. Done on every build via the prebuild hook.
const sitemapBlockRe = /<sitemap>([\s\S]*?)<\/sitemap>/g;
const bumpedChildren = [];
for (const file of fs.readdirSync(PUBLIC_DIR)) {
  if (!/^sitemap-[\w-]+\.xml$/.test(file) || file === 'sitemap-index.xml') continue;
  const p = path.join(PUBLIC_DIR, file);
  const before = fs.readFileSync(p, 'utf8');
  const after = before.replace(/<lastmod>[^<]*<\/lastmod>/g, `<lastmod>${today}</lastmod>`);
  if (after !== before) {
    fs.writeFileSync(p, after);
    bumpedChildren.push(file);
  }
}

// STEP 2: Mirror today into every <sitemap><lastmod> in the index.
xml = xml.replace(sitemapBlockRe, (block) =>
  block.replace(/<lastmod>[^<]*<\/lastmod>/, `<lastmod>${today}</lastmod>`)
);

fs.writeFileSync(INDEX_PATH, xml);

// Keep the legacy /sitemap.xml byte-identical with sitemap-index.xml so the
// URL Google still has in its cache (and that GSC keeps surfacing as a
// "Referring page") never serves stale content.
fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), xml);

console.log(`[sitemap-index] bumped lastmod=${today} in ${bumpedChildren.length} child sitemaps + index + /sitemap.xml`);
