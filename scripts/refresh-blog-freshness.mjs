#!/usr/bin/env node
/**
 * Blog freshness — DISABLED auto-advancing.
 *
 * Previously this bumped every blog dateModified older than 90 days to the
 * build date. That published modification dates for articles whose content
 * had not changed, which misleads search engines and AI crawlers.
 *
 * dateModified must now be edited by hand, only when an article's content
 * changes substantively. This script only reports stale dates.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FILE = path.resolve(__dirname, '..', 'src/data/blogPosts.ts');
const src = fs.readFileSync(FILE, 'utf8');
const dates = [...src.matchAll(/dateModified:\s*['"](\d{4}-\d{2}-\d{2})['"]/g)].map((m) => m[1]);
console.log(`[refresh-blog-freshness] report-only: ${dates.length} dateModified values, none rewritten`);
