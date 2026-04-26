#!/usr/bin/env node
/**
 * Snapshot the live sitemap files from the generate-sitemap edge function
 * into public/ so they're served as static files (fast + cacheable).
 *
 * Writes:
 *   public/sitemap-index.xml
 *   public/sitemap-pages.xml
 *   public/sitemap-routes.xml
 *   public/sitemap-locations.xml
 *   public/sitemap.xml          (legacy combined — kept as alias)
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
    Authorization: `Bearer ${ANON_KEY}`,
    apikey: ANON_KEY,
  },
  body: '{}',
});

if (!res.ok) {
  console.error(`Edge function failed: ${res.status} ${res.statusText}`);
  console.error(await res.text());
  process.exit(1);
}

const { sitemap, urlCount, breakdown, files } = await res.json();
const publicDir = resolve(__dirname, '..', 'public');

const writes = {
  'sitemap.xml':            sitemap, // legacy combined
  'sitemap-index.xml':      files['sitemap-index.xml'],
  'sitemap-pages.xml':      files['sitemap-pages.xml'],
  'sitemap-routes.xml':     files['sitemap-routes.xml'],
  'sitemap-locations.xml':  files['sitemap-locations.xml'],
};

for (const [name, content] of Object.entries(writes)) {
  writeFileSync(resolve(publicDir, name), content, 'utf-8');
  console.log(`✓ Wrote public/${name}`);
}

console.log(`\nTotal URLs: ${urlCount}`);
console.log('Breakdown:', breakdown);
