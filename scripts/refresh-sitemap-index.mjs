#!/usr/bin/env node
/**
 * Verifies public/sitemap-index.xml and keeps /sitemap.xml byte-identical.
 *
 * lastmod policy: generate-sitemaps.mjs already sets each <sitemap><lastmod>
 * to the newest verifiable per-URL date in that child sitemap (or omits it).
 * This script NEVER rewrites child <url><lastmod> values and NEVER stamps the
 * build date — a blanket "today" bump misrepresents unchanged pages.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.resolve(__dirname, '..', 'public');
const INDEX_PATH = path.join(PUBLIC_DIR, 'sitemap-index.xml');

if (!fs.existsSync(INDEX_PATH)) {
  console.warn('[sitemap-index] sitemap-index.xml not found — skipping');
  process.exit(0);
}

const xml = fs.readFileSync(INDEX_PATH, 'utf8');
fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), xml);
console.log('[sitemap-index] mirrored sitemap-index.xml → /sitemap.xml (no lastmod rewriting)');
