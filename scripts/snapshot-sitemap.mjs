#!/usr/bin/env node
/**
 * Snapshot the live sitemap from the generate-sitemap edge function
 * into public/sitemap.xml so it's served as a static file (fast + cacheable).
 *
 * Run automatically before each deploy (add to your deploy hook), or manually:
 *   node scripts/snapshot-sitemap.mjs
 */
import { writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const PROJECT_REF = 'ihgybpoknhzdaqcbaytl';
const ENDPOINT = `https://${PROJECT_REF}.supabase.co/functions/v1/generate-sitemap`;
const ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImloZ3licG9rbmh6ZGFxY2JheXRsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjMzOTgwNTAsImV4cCI6MjA3ODk3NDA1MH0.x0SQrleX7dKx7P0GkWNnSCUGEsqStOEQC7Expc5XfWM';

const res = await fetch(ENDPOINT, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${ANON_KEY}`,
    'apikey': ANON_KEY,
  },
  body: '{}',
});

if (!res.ok) {
  console.error(`Edge function failed: ${res.status} ${res.statusText}`);
  console.error(await res.text());
  process.exit(1);
}

const { sitemap, urlCount, breakdown } = await res.json();
const outPath = resolve(__dirname, '..', 'public', 'sitemap.xml');
writeFileSync(outPath, sitemap, 'utf-8');

console.log(`✓ Wrote ${outPath}`);
console.log(`  Total URLs: ${urlCount}`);
console.log(`  Breakdown:`, breakdown);
