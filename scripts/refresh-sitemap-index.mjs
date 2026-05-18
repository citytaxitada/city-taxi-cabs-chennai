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

const sitemapBlockRe = /<sitemap>([\s\S]*?)<\/sitemap>/g;
xml = xml.replace(sitemapBlockRe, (block) => {
  const locMatch = block.match(/<loc>([^<]+)<\/loc>/);
  if (!locMatch) return block;
  const childUrl = locMatch[1];
  const childFile = path.join(PUBLIC_DIR, path.basename(new URL(childUrl).pathname));
  let newest = today;
  if (fs.existsSync(childFile)) {
    const child = fs.readFileSync(childFile, 'utf8');
    const dates = [...child.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)]
      .map((m) => m[1].slice(0, 10))
      .filter(Boolean)
      .sort();
    if (dates.length) newest = dates[dates.length - 1];
  }
  return block.replace(/<lastmod>[^<]*<\/lastmod>/, `<lastmod>${newest}</lastmod>`);
});

fs.writeFileSync(INDEX_PATH, xml);

// Keep the legacy /sitemap.xml byte-identical with sitemap-index.xml so the
// URL Google still has in its cache (and that GSC keeps surfacing as a
// "Referring page") never serves stale content.
fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), xml);

console.log(`[sitemap-index] rewrote with current lastmod values + mirrored to /sitemap.xml (today=${today})`);
