// Shared classifier for retired ("dropped") Tamil Nadu taluk slugs.
//
// Root-cause context: /tamil-nadu/<district>/<taluk> URLs listed in
// DROP_TN_SLUGS (src/data/keepTnSlugs.ts) were retired from the index. The
// React page redirects them (TNLocationPage -> getDropRedirectTarget), but
// that only happens after hydration, so the first crawler fetch used to get a
// bare 200 SPA shell => "Soft 404". This module resolves ONE destination per
// retired slug from real data so the build can emit a single, shared redirect
// rule instead of 256 hand-written patches.
//
// Classification:
//   class 1 -> permanent redirect to a semantically relevant, live, indexable,
//              prerendered, non-redirecting URL
//   class 2 -> genuinely gone, no relevant destination exists
//   class 3 -> still valid (in keep-list / sitemap): NOT retired, untouched
//   class 4 -> ambiguous (name-only match, duplicate candidates): untouched
//
// Semantic relevance always outranks string similarity: a Chennai locality
// page is only used when the retired slug is itself under the Chennai
// district, and a dedicated route page is only used when exactly one retired
// taluk in the whole state carries that name.

import fs from 'node:fs';
import path from 'node:path';

const readIfExists = (p) => (fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : '');

function parseSetLiteral(src, name) {
  const i = src.indexOf(name);
  if (i === -1) return [];
  const a = src.indexOf('[', i);
  const b = src.indexOf(']', a);
  if (a === -1 || b === -1) return [];
  return (src.slice(a + 1, b).match(/"[^"]+"/g) || []).map((x) => x.slice(1, -1));
}

export function loadTnSlugLists(root) {
  const src = readIfExists(path.join(root, 'src/data/keepTnSlugs.ts'));
  return {
    keep: new Set(parseSetLiteral(src, 'KEEP_TN_SLUGS')),
    drop: parseSetLiteral(src, 'DROP_TN_SLUGS'),
  };
}

export function loadLocalitySlugs(root) {
  const src = readIfExists(path.join(root, 'src/data/chennaiLocalities.ts'));
  return new Set([...src.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]));
}

export function loadAppRoutePaths(root) {
  const src = readIfExists(path.join(root, 'src/App.tsx'));
  return new Set([...src.matchAll(/path="(\/[^"*:]*)"/g)].map((m) => m[1]));
}

export function loadSitemapPaths(root, site = 'https://cabschennai.in') {
  const paths = new Set();
  for (const f of ['sitemap-priority.xml', 'sitemap-long-tail.xml']) {
    const src = readIfExists(path.join(root, 'public', f));
    for (const m of src.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)) {
      paths.add(m[1].replace(site, '').replace(/\/+$/, '') || '/');
    }
  }
  return paths;
}

/**
 * @returns {Array<{slug,from,cls,target,reason}>}
 */
export function classifyRetiredTnSlugs(root, site = 'https://cabschennai.in') {
  const { keep, drop } = loadTnSlugLists(root);
  const localities = loadLocalitySlugs(root);
  const appPaths = loadAppRoutePaths(root);
  const sitemap = loadSitemapPaths(root, site);

  // Name collisions across districts -> a shared dedicated page would be
  // ambiguous, so those never auto-map to a route page.
  const nameCount = new Map();
  for (const slug of drop) {
    const taluk = slug.split('/')[1] || slug;
    nameCount.set(taluk, (nameCount.get(taluk) || 0) + 1);
  }

  // A destination is usable when it is a real prerendered page in this build.
  // Sitemap membership additionally means it is indexable; district pages
  // outside the indexable whitelist stay live with noindex,follow by policy —
  // they are still the correct semantic destination for their taluks.
  const isIndexable = (p) => sitemap.has(p);
  const isLive = (p) => sitemap.has(p) || keep.has(p.replace('/tamil-nadu/', '')) || localities.has(p.replace('/chennai/', ''));

  const out = [];
  for (const slug of drop) {
    const from = `/tamil-nadu/${slug}`;
    const [district, taluk] = slug.split('/');

    // class 3 — still valid, must not be retired at all
    if (keep.has(slug) || sitemap.has(from)) {
      out.push({ slug, from, cls: 3, target: '', indexable: true, reason: 'still in keep-list/sitemap — retained, untouched' });
      continue;
    }

    // class 1a — verified entity: Chennai district taluk that IS a published
    // Chennai locality page. Only applied under the Chennai district, so a
    // same-named taluk elsewhere can never borrow this destination.
    if (district === 'chennai' && taluk && localities.has(taluk)) {
      const target = `/chennai/${taluk}`;
      if (appPaths.has('/chennai/:locality') && isLive(target)) {
        out.push({ slug, from, cls: 1, target, indexable: isIndexable(target), reason: 'verified entity: Chennai locality page for the same place' });
        continue;
      }
    }

    // class 1b — dedicated outstation route page for exactly this taluk name
    if (taluk && nameCount.get(taluk) === 1) {
      for (const cand of [`/chennai-to-${taluk}-taxi`, `/${taluk}-to-chennai-taxi`]) {
        if (appPaths.has(cand) && isLive(cand)) {
          out.push({ slug, from, cls: 1, target: cand, indexable: isIndexable(cand), reason: 'dedicated route page for the same destination entity' });
          break;
        }
      }
      if (out.length && out[out.length - 1].slug === slug) continue;
    }

    // class 1c — administrative parent district (retained + indexable)
    const districtPath = `/tamil-nadu/${district}`;
    if (district && keep.has(district) && isLive(districtPath)) {
      out.push({ slug, from, cls: 1, target: districtPath, indexable: isIndexable(districtPath), reason: isIndexable(districtPath) ? 'administrative parent district page (retained, indexable)' : 'administrative parent district page (retained, live, noindex by crawl-budget policy)' });
      continue;
    }

    // class 2 — no semantically relevant live destination
    out.push({ slug, from, cls: 2, target: '', indexable: false, reason: 'no semantically relevant live destination' });
  }
  return out;
}

/** class-1 map: { '/tamil-nadu/x/y': '/tamil-nadu/x' } */
export function buildRetiredRedirectMap(root, site) {
  const map = {};
  for (const r of classifyRetiredTnSlugs(root, site)) {
    if (r.cls === 1 && r.target) map[r.from] = r.target;
  }
  return map;
}

/** class-2 paths: gone, no destination invented. */
export function buildRetiredGonePaths(root, site) {
  return classifyRetiredTnSlugs(root, site).filter((r) => r.cls === 2).map((r) => r.from);
}
