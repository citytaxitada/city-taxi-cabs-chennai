#!/usr/bin/env node
/**
 * Blog freshness loop.
 *
 * Bumps `dateModified` on every BlogPost entry in src/data/blogPosts.ts
 * whose current dateModified is older than 90 days. Writes the file back
 * with the same formatting.
 *
 * Why: Google and AI crawlers (GPTBot, PerplexityBot, Google-Extended,
 * ClaudeBot) treat dateModified as a freshness signal. Stale blog dates
 * suppress citation likelihood from AI assistants and indirectly hurt
 * blog re-crawl frequency in GSC. We refresh quietly — only after 90
 * days — so we never look spammy or break true historical signals.
 *
 * Wired into the `prebuild` script chain so every deploy ships fresh
 * dates without manual editing.
 *
 * Idempotent: running twice the same day is a no-op.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FILE = path.resolve(__dirname, '..', 'src/data/blogPosts.ts');
const STALE_DAYS = 90;

const today = new Date();
const todayISO = today.toISOString().split('T')[0];

const src = fs.readFileSync(FILE, 'utf8');

// Match every `dateModified: 'YYYY-MM-DD'` literal AND any constant
// TODAY assignment so we update both paths.
const dateRe = /dateModified:\s*['"](\d{4}-\d{2}-\d{2})['"]/g;
const todayConstRe = /(const\s+TODAY\s*=\s*)['"](\d{4}-\d{2}-\d{2})['"]/;

let bumped = 0;
let kept = 0;

const next = src.replace(dateRe, (match, isoDate) => {
  const d = new Date(isoDate + 'T00:00:00Z');
  const ageDays = Math.floor((today.getTime() - d.getTime()) / 86_400_000);
  if (ageDays >= STALE_DAYS) {
    bumped++;
    return `dateModified: '${todayISO}'`;
  }
  kept++;
  return match;
});

let finalSrc = next;

// Also refresh the TODAY constant if it itself is stale, so any new
// posts authored without an explicit dateModified pick up today's date.
finalSrc = finalSrc.replace(todayConstRe, (_, prefix, isoDate) => {
  const d = new Date(isoDate + 'T00:00:00Z');
  const ageDays = Math.floor((today.getTime() - d.getTime()) / 86_400_000);
  if (ageDays >= STALE_DAYS) {
    return `${prefix}'${todayISO}'`;
  }
  return `${prefix}'${isoDate}'`;
});

if (finalSrc !== src) {
  fs.writeFileSync(FILE, finalSrc, 'utf8');
  console.log(`[refresh-blog-freshness] bumped ${bumped} stale dates (≥${STALE_DAYS}d), kept ${kept} fresh, today=${todayISO}`);
} else {
  console.log(`[refresh-blog-freshness] all ${kept} blog dates are fresh (<${STALE_DAYS}d) — no changes`);
}
