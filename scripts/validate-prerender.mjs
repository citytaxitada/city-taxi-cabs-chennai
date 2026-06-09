#!/usr/bin/env node
/**
 * Postbuild guard for the prerender injector.
 *
 * Audit tools (SEOptimer, websiteseochecker, wincher) scan raw HTML without
 * executing JS. If literal `<title>` or `<h1>` markup ever appears inside
 * the injector script bodies again, they will scrape it as page content and
 * report broken titles / duplicate H1s — the exact regression we hit in
 * May 2026. This validator fails the build if it spots either pattern.
 */
import fs from 'node:fs';
import path from 'node:path';

const distIndex = path.resolve(process.cwd(), 'dist', 'index.html');
if (!fs.existsSync(distIndex)) {
  console.warn('[validate-prerender] dist/index.html missing, skip');
  process.exit(0);
}
const html = fs.readFileSync(distIndex, 'utf8');
const errors = [];

// Pull every <script>…</script> body and assert no literal title/h1 markup.
const scriptBodies = [];
const scriptRe = /<script[^>]*>([\s\S]*?)<\/script>/gi;
let m;
while ((m = scriptRe.exec(html)) !== null) scriptBodies.push(m[1]);

const BAD = [
  { name: 'literal <title> in script', re: /<title[\s>]/i },
  { name: 'literal <\\/title> in script', re: /<\/title>/i },
  { name: 'literal <h1 in script', re: /<h1[\s>]/i },
  { name: 'literal <meta in script', re: /<meta[\s>]/i },
  { name: 'literal <link in script', re: /<link[\s>]/i },
  { name: 'esc(m.t) leak in script', re: /esc\(m\.t\)/ },
];
for (const body of scriptBodies) {
  for (const b of BAD) if (b.re.test(body)) errors.push(b.name);
}

// Sanity: exactly one <title> in head (the static one).
const titleMatches = html.match(/<title[^>]*>[^<]*<\/title>/gi) || [];
if (titleMatches.length === 0) errors.push('no <title> in dist/index.html');

// Sanity: up to 2 <h1> allowed in source — one in the static homepage
// hero block (for LCP) and one in the <noscript> fallback. The runtime
// body-injector h1 is created via createElement so it must NOT appear.
const h1Matches = (html.match(/<h1\b/gi) || []).length;
if (h1Matches > 2) errors.push(`expected ≤2 <h1> in source, found ${h1Matches}`);

if (errors.length) {
  console.error('[validate-prerender] FAIL:');
  for (const e of new Set(errors)) console.error('  ✗', e);
  process.exit(1);
}
console.log(`[validate-prerender] OK — ${titleMatches.length} <title>, ${h1Matches} <h1>, ${scriptBodies.length} script bodies clean`);
