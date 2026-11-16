/**
 * Authoritative routable-path inventory (Aug 2026 root-cause fix).
 *
 * WHY: the prerenderer used to derive its input set from the two child
 * sitemaps plus two data files (KEEP_TN_SLUGS + chennaiLocalities). Any
 * `<Route path="…">` declared in src/App.tsx that was not in those sources
 * produced NO dist/<path>/index.html and NO META_MANIFEST entry, so Lovable's
 * static SPA fallback served dist/index.html verbatim — homepage title,
 * homepage description, no page H1, no canonical, index,follow. That single
 * gap is the shared root cause of every duplicate-title / duplicate-meta /
 * missing-H1 cluster repaired so far.
 *
 * This module makes the React route table the source of truth for
 * ROUTE EXISTENCE, and keeps SEO INDEXABILITY a separate, explicit decision.
 * It never infers policy from the URL shape.
 *
 * Classifications:
 *   INDEXABLE  — present in a child sitemap; prerendered with real metadata.
 *   NOINDEX    — routable long-tail (TN districts/taluks, non-sitemap
 *                localities); prerendered with unique metadata + noindex.
 *   REDIRECT   — declared as <Navigate to="…"> in App.tsx; emits a redirect
 *                document carrying the destination's metadata.
 *   UTILITY    — system/utility surface (admin, auth, review widget, HTML
 *                sitemap, internal guides). No invented SEO content.
 *   PRIVATE    — authenticated/admin surface; never prerendered at all.
 *
 * Nothing here changes sitemap membership, canonical strategy, robots policy
 * or URL structure.
 */
import fs from 'node:fs';
import path from 'node:path';

/**
 * Explicit UTILITY/SYSTEM policy registry.
 *
 * These paths are intentionally NOT part of the SEO surface. They still get a
 * manifest entry + generated document so they never fall back to the homepage
 * shell, but the metadata mirrors what the React page itself already renders
 * (all of them pass `noIndex` to <SEOHead />) — no SEO content is invented to
 * satisfy the coverage guard.
 */
export const UTILITY_ROUTES = {
  '/review': {
    title: 'Leave a Google Review · City Cabs Chennai',
    description: 'Share your City Cabs Chennai trip experience on Google. Utility page for existing customers — not part of the indexable site.',
    h1: 'Leave a Google Review',
  },
  '/sitemap': {
    title: 'Site Map - City Cabs Chennai | Website Navigation',
    description: 'Navigate City Cabs Chennai easily. Find all pages including services, locations, routes, tariff and booking information in one place.',
    h1: 'Site Map',
  },
  '/data-deletion': {
    title: 'Data Deletion Policy - City Cabs Chennai',
    description: 'Request deletion of your personal data from City Cabs Chennai. Clear procedures for data removal, privacy protection, and GDPR compliance.',
    h1: 'Data Deletion Policy',
  },
  '/best-practices': {
    title: 'Best Practices - Cab Booking | City Cabs Chennai',
    description: 'Internal cab-booking best-practice notes for City Cabs Chennai. Marked noindex and excluded from the indexable site.',
    h1: 'Cab Booking Best Practices',
  },
};

/** Authenticated / operational surfaces — never prerendered, never indexed. */
export const PRIVATE_PREFIXES = ['/admin', '/auth', '/reports'];

/** Non-page route declarations (verification files, catch-all). */
const NON_PAGE = (p) => p === '*' || p.includes('.') || p.startsWith('http');

/**
 * Parse src/App.tsx for every literal <Route path="…"> declaration and every
 * <Navigate to="…"> redirect target.
 */
export function readRouteTable(projectRoot) {
  const src = fs.readFileSync(path.join(projectRoot, 'src', 'App.tsx'), 'utf8');
  const literal = new Set();
  const dynamic = new Set();
  const redirects = new Map();

  const routeRe = /<Route\s+path="([^"]+)"([^>]*)>?/g;
  let m;
  while ((m = routeRe.exec(src)) !== null) {
    const p = m[1];
    if (NON_PAGE(p)) continue;
    if (p.includes(':')) { dynamic.add(p); continue; }
    literal.add(p.startsWith('/') ? p : `/${p}`);
  }

  // <Route path="/x" element={<Navigate to="/y" replace />} /> — the element
  // is on the same source line in this codebase, so a line-scoped scan keeps
  // the from→to pairing unambiguous.
  for (const line of src.split('\n')) {
    const from = line.match(/<Route\s+path="([^"]+)"/);
    const to = line.match(/<Navigate\s+to="([^"]+)"/);
    if (from && to && !from[1].includes(':')) {
      redirects.set(from[1].startsWith('/') ? from[1] : `/${from[1]}`, to[1]);
    }
  }

  return { literal: [...literal], dynamic: [...dynamic], redirects };
}

export const isPrivatePath = (p) =>
  PRIVATE_PREFIXES.some((pre) => p === pre || p.startsWith(`${pre}/`));

/**
 * Classify every literal routable path.
 * @param {Set<string>} sitemapPaths paths present in a child sitemap
 * @param {Set<string>} noindexPaths long-tail routable paths deliberately excluded from the sitemap
 */
export function classifyRoutes(projectRoot, sitemapPaths, noindexPaths = new Set()) {
  const { literal, dynamic, redirects } = readRouteTable(projectRoot);
  const out = [];
  for (const p of literal) {
    let cls;
    if (isPrivatePath(p)) cls = 'PRIVATE';
    else if (redirects.has(p)) cls = 'REDIRECT';
    else if (UTILITY_ROUTES[p]) cls = 'UTILITY';
    else if (sitemapPaths.has(p)) cls = 'INDEXABLE';
    else if (noindexPaths.has(p)) cls = 'NOINDEX';
    else cls = 'UNCLASSIFIED';
    out.push({ path: p, cls, target: redirects.get(p) || null });
  }
  return { routes: out, dynamic, redirects };
}
