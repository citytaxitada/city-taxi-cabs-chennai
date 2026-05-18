## GSC Sitemap & Indexing Audit — Findings

I crawled the live site and compared it against the codebase. There are **five concrete defects** causing what you're seeing in Search Console.

### 1. A stale `/sitemap.xml` is still live in production (highest impact)

- `public/sitemap.xml` does **not** exist in the repo (the validator script even forbids it).
- But `https://cabschennai.in/sitemap.xml` still returns **HTTP 200** with the old deprecated stub.
- GSC confirms the damage: the screenshot for `/chennai/madipakkam` shows **"Referring page: https://cabschennai.in/sitemap.xml"** — Google is still treating the legacy file as a source of truth and ping-ponging it against `sitemap-index.xml`.
- Until this file is removed from the deployed bundle (or a 410/redirect is served), GSC keeps two competing sitemaps and throttles crawl on both.

### 2. Ten Chennai localities are missing from `sitemap-locations.xml`

The code defines **30 localities** in `src/data/chennaiLocalities.ts`, but the sitemap only lists **22**. Missing slugs (all live, all prerendered, all returning 200):

```
ashok-nagar, chromepet, ennore, kilpauk, kk-nagar,
madipakkam, pallavaram, pallikaranai, royapuram, tondiarpet
```

This perfectly matches your screenshots:
- `/chennai/madipakkam` → discovered only via the dead `sitemap.xml`
- `/chennai/pallavaram` → "URL unknown to Google" / no referring sitemap
- `/chennai/mogappair` → "URL unknown to Google" even though it IS in the sitemap — because the old `sitemap.xml` (which doesn't list it) is fighting the new one

### 3. Sitemap is hand-curated and drifts from the data layer

The list lives in XML and is updated manually, while locality + TN-district arrays live in TS files. Every time a new locality is added in code (Sullurupeta, the missing 10, etc.), the sitemap silently falls out of sync. This is the root cause of #2 and will keep re-occurring.

### 4. No lastmod / priority diversity

Every URL in `sitemap-locations.xml` carries `lastmod=2026-05-06` and `priority=0.9`. Google uses these as crawl-scheduling signals; identical values across 37 URLs means **no signal**, which contributes to "Discovered – currently not indexed".

### 5. Thin internal link graph to locality hubs

GSC's "Referring page" column reveals odd discovery paths:
- `/chennai/medavakkam` ← `/chennai/tambaram` (only)
- `/chennai/nungambakkam` ← `/tamil-nadu/theni` (only)
- `/chennai/omr` ← `/hotel-comparison` (only)

A locality hub should have many strong internal links from the homepage, the Locations index, and sibling localities. Right now most are reachable only by a single weak path, which Google reads as low-priority.

---

## Plan

### A. Kill the legacy `/sitemap.xml` (one-line infrastructure fix)

- Add `public/sitemap.xml` back to the repo but as a permanent **410-Gone-style stub** that contains **only** a self-comment plus a single `<loc>` pointing at `sitemap-index.xml`, OR
- Preferred: ship `public/sitemap.xml` containing the exact same `<sitemapindex>` content as `sitemap-index.xml`. Lovable hosting will then serve the same payload at both URLs, eliminating the conflict. Republish required.
- Update `scripts/validate-sitemap.mjs` to allow this single mirrored file (currently it errors if `sitemap.xml` exists).
- Action for you: after publish, **delete the `/sitemap.xml` property from GSC → Sitemaps**, keep only `sitemap-index.xml`.

### B. Auto-generate the sitemaps from the data layer

- New `scripts/generate-sitemaps.mjs` wired into `prebuild` (runs before `refresh-sitemap-index.mjs` and `validate-sitemap.mjs`).
- It will:
  - Import `chennaiLocalities`, `tnIndexableDistricts`, `allRoutes`, and the static-page list.
  - Emit `sitemap-pages.xml`, `sitemap-routes.xml`, `sitemap-locations.xml` deterministically.
  - Assign **tiered priorities** (homepage 1.0 → top-10 localities 0.9 → rest 0.7 → TN districts 0.6).
  - Stamp **per-URL `lastmod`** derived from the route-content `dateModified` (when present) or the file's git mtime, so dates actually vary.
- Net effect: the 10 missing localities appear automatically, and adding any new locality in code never drifts the sitemap again.

### C. Strengthen the locality link graph

- Add a "Browse All Chennai Localities" section to `src/pages/Locations.tsx` (or extend the existing block) that renders **all 30 localities** as a compact link grid, grouped by zone — guarantees every locality has at least one strong internal link from a Tier-2 hub page.
- Add a "Nearby Localities" widget at the bottom of `LocalityPage.tsx` that links to 4 zone-siblings, so localities cross-link each other.
- Add the 10 currently-missing localities to the homepage `TamilNaduDistrictHubs`-style component if such a Chennai-localities chip strip exists, or create a minimal one.

### D. Submit & verify

- After publish, ping `submit-google-indexing` and `submit-indexnow` edge functions for the 10 newly-added locality URLs.
- In GSC: remove the old `sitemap.xml` entry, re-submit only `sitemap-index.xml`, then "Request indexing" on the 3-4 most-affected URLs (madipakkam, pallavaram, mogappair, omr).

---

## Technical Details

**Files to add**
- `scripts/generate-sitemaps.mjs` — single source of truth generator.
- `public/sitemap.xml` — mirror of `sitemap-index.xml` content (resolves the 410 problem without depending on host-level redirects, which Lovable hosting doesn't support per the `<spa-routing-and-redirects>` rules).

**Files to edit**
- `package.json` → `prebuild` runs `generate-sitemaps.mjs` before `refresh-sitemap-index.mjs` and `validate-sitemap.mjs`.
- `scripts/validate-sitemap.mjs` → drop the "must not exist" rule on `sitemap.xml`; instead assert it byte-matches `sitemap-index.xml`.
- `src/pages/Locations.tsx` → add full 30-locality zone-grouped grid.
- `src/pages/LocalityPage.tsx` → append "Nearby Localities" cross-link strip.

**Files NOT touched**
- `sitemap-pages.xml`, `sitemap-routes.xml`, `sitemap-locations.xml` — these become **generated artifacts**; the generator overwrites them at build time.
- `robots.txt` — already correct (only references `sitemap-index.xml`).
- `SEOHead.tsx`, prerender plugin — already correct.

**Won't fix here (separate concerns)**
- The 4 unauthenticated edge functions surfaced by the security scanner — unrelated to this audit; raise separately if you want them addressed in the same loop.

Approve and I'll implement A → B → C → D in that order.