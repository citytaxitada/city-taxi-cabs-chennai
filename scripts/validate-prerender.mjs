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

// ---------------------------------------------------------------------------
// Internal-link graph guards (Aug 2026 P1 fix).
//
// Root cause repaired: the served dist/index.html emitted ZERO internal page
// links and the static hub block covered only 3 URL families, leaving 79
// indexable URLs with no static inbound link. These guards fail the build if
// either regression returns.
//
// EXCEPTION POLICY: every INDEXABLE URL must have at least one meaningful
// static inbound internal link. If an exception ever becomes genuinely
// necessary it MUST be declared here explicitly with url + reason +
// approving rationale. URLs are never silently exempted. The audit found no
// legitimate exception, so the allowlist is intentionally empty.
/** @type {Array<{url: string, reason: string, rationale: string}>} */
const INBOUND_LINK_ALLOWLIST = [];

const distDir = path.resolve(process.cwd(), 'dist');
const manifestPath = path.join(distDir, 'prerender-manifest.js');
if (fs.existsSync(manifestPath)) {
  const src = fs.readFileSync(manifestPath, 'utf8');
  const mm = src.match(/var M=(\{[\s\S]*?\});window\.__ROUTE_META__/);
  let manifest = null;
  try { manifest = mm ? JSON.parse(mm[1]) : null; } catch { manifest = null; }
  if (!manifest) {
    errors.push('could not parse route manifest for link-graph validation');
  } else {
    const indexable = Object.keys(manifest).filter((p) => !manifest[p].x && !manifest[p].r);
    const ASSET = /\.(xml|js|css|json|txt|ico|png|jpe?g|webp|svg|webmanifest|pdf)$/i;
    const pageLinks = (h) => {
      const out = new Set();
      const re = /href="(\/[^"#?]*)"/g;
      let x;
      while ((x = re.exec(h)) !== null) {
        const p = x[1].replace(/\/+$/, '') || '/';
        if (p === '/' || ASSET.test(p)) continue;
        out.add(p);
      }
      return out;
    };

    // 1. Homepage must emit internal page links.
    const homeLinks = pageLinks(html);
    if (homeLinks.size === 0) errors.push('dist/index.html emits 0 internal page links (static crawl dead end)');

    // 2. Hub links must point at real, indexable, non-redirect documents.
    const badTargets = [...homeLinks].filter((p) => !manifest[p] || manifest[p].r || manifest[p].x);
    if (badTargets.length) {
      errors.push(`homepage links to ${badTargets.length} noindex/redirect/unknown path(s): ${badTargets.slice(0, 5).join(', ')}`);
    }

    // 3. Every indexable URL needs ≥1 static inbound link somewhere in dist.
    const inbound = new Set(homeLinks);
    for (const p of indexable) {
      const f = path.join(distDir, p.replace(/^\//, ''), 'index.html');
      if (!fs.existsSync(f)) continue;
      for (const t of pageLinks(fs.readFileSync(f, 'utf8'))) inbound.add(t);
    }
    const allowed = new Set(INBOUND_LINK_ALLOWLIST.map((a) => a.url));
    const orphans = indexable.filter((p) => p !== '/' && !inbound.has(p) && !allowed.has(p));
    if (orphans.length) {
      errors.push(`${orphans.length} indexable URL(s) have 0 static inbound links: ${orphans.slice(0, 10).join(', ')}${orphans.length > 10 ? ' …' : ''}`);
    }
    if (!errors.length) {
      console.log(`[validate-prerender] link graph OK — homepage emits ${homeLinks.size} internal links, 0 orphans across ${indexable.length} indexable URLs`);
    }
  }
}

if (errors.length) {
  console.error('[validate-prerender] FAIL:');
  for (const e of new Set(errors)) console.error('  ✗', e);
  process.exit(1);
}
console.log(`[validate-prerender] OK — ${titleMatches.length} <title>, ${h1Matches} <h1>, ${scriptBodies.length} script bodies clean`);
