
# Why indexing stalled since 15 May 2026 — diagnosis + fix plan

## What the GSC export actually says

The Coverage export tells a very clear story. Indexed count over time:

```
Feb 21 → 35 indexed,  53 not-indexed   (88 known)
Apr 13 → 32 indexed,  61 not-indexed   (93 known)   ← stable
Apr 14 → 32 indexed,  83 not-indexed   (+22 URLs)   ← first big sitemap expansion
Apr 25 → 29 indexed, 191 not-indexed   (+108 URLs)  ← second big expansion (bulk routes/localities)
May 02 → 16 indexed, 204 not-indexed              ← Google starts dropping pages
May 09 → 13 indexed, 125 not-indexed              ← Google shrinks its known set
May 12 → 24 indexed, 114 not-indexed              ← partial recovery
May 15 → 24 indexed, 114 not-indexed   ← FROZEN HERE, no movement since
```

And the "Critical issues" sheet breaks the 114 not-indexed into:

| Bucket                                          | Pages | Who controls it    |
|-------------------------------------------------|------:|--------------------|
| Discovered – currently not indexed              |    65 | Google (crawl budget) |
| Crawled – currently not indexed                 |    40 | Us (content quality)  |
| Soft 404                                        |     4 | Us (thin/empty pages) |
| Duplicate without user-selected canonical       |     2 | Us (canonical tags)   |
| Page with redirect                              |     2 | Us (sitemap hygiene)  |
| Alternate page with proper canonical            |     1 | Fine, ignore           |

The site:cabschennai.in screenshots confirm Google currently surfaces ~29 pages — matches the export. www.cabschennai.in is in there as a separate result (last crawled May 9), which is one of the "duplicate / redirect" rows.

## Root cause (in one paragraph)

Sitemap URL count tripled in 11 days (88 → 220) but the site's authority did not, so Google capped crawl budget and parked **65 URLs in "Discovered – not indexed"** (never fetched) and **40 in "Crawled – not indexed"** (fetched once, judged not worth indexing — almost certainly the bulk-generated TN/locality/route templates that look similar to each other). On top of that we have a handful of **technical leaks**: 4 soft-404s, 2 redirect URLs sitting in the sitemap, and 2 duplicates without a canonical (the www vs non-www variant is one of them, surfaced in screenshot 2 as "May 9, 2026 https://www.cabschennai.in/"). Google paused re-evaluation after 15 May because the previous wave of validation requests is still "Started" — until those validations pass, the index count will not move.

## Fix plan — five workstreams, no touching of the 24 indexed URLs

### 1. Sitemap hygiene (kills "Page with redirect" + "Duplicate without canonical")
- Probe every URL currently in `sitemap-pages.xml`, `sitemap-routes.xml`, `sitemap-locations.xml` for HTTP status, final URL after redirects, and `<link rel=canonical>` value. Build a small audit script (`scripts/audit-sitemap-canonicals.mjs`) that writes a CSV report.
- Drop from sitemaps any URL that 301-redirects (these are the 2 "Page with redirect" rows). Likely candidates: a trailing-slash variant, a legacy `/tamil-nadu/<district>` that now redirects, or the www origin.
- Force-resolve the 2 "Duplicate without user-selected canonical": ensure both variants emit `<link rel="canonical" href="https://cabschennai.in/...">` pointing to the non-www, no-trailing-slash version. Confirm `index.html` + `SEOHead.tsx` + the prerender plugin all agree.
- Re-run `scripts/refresh-sitemap-index.mjs` so `lastmod` flips to today; Google needs a fresh signal to recrawl.

### 2. Kill the 4 Soft 404s (content-thin pages)
- Identify the 4 URLs from the GSC "Soft 404" report (user exports the per-URL list — single export, 30 seconds in GSC).
- For each: check the prerendered HTML in `dist/` after build. If body word count < 700 OR the page is a near-empty SPA shell, either:
  - enrich content via `BulkContentGenerator` (already gated by the validation dashboard memory rule), or
  - remove from sitemap if the page genuinely should not rank.
- Most likely victims: a couple of new TN locality stubs and 1–2 routes whose `routeContent.ts` entry is short.

### 3. Reduce the 40 "Crawled – not indexed" (uniqueness fix)
- Run `scripts/audit-seo-uniqueness.mjs` and the in-app **Content Uniqueness Scanner** against all locality + route pages.
- For every page scoring below the published threshold, regenerate via Bulk Content Generator v2 (district-context prompt per memory). Target: 100% unique entity-based content per the existing standard.
- Do NOT regenerate the 24 indexed URLs — Google has already accepted them; rewriting risks demotion.

### 4. Recover the 65 "Discovered – not indexed" (crawl budget)
This is purely an authority / discoverability problem, not a code bug. Levers, in priority order:
1. **Tier the sitemap.** Keep one "priority" sitemap with the ~25 highest-value URLs (already in `sitemap-pages.xml`) and a separate "long-tail" sitemap for routes + localities. Google indexes priority sitemaps faster.
2. **Strengthen internal links** from Home, `/services`, `/routes`, `/locations`, and the district hubs to every Discovered-not-indexed URL. Add them to `internalLinksMap.ts` and surface them in `RelatedRoutes`, `ServiceAreaDistricts`, and `PopularRoutes`. A URL with zero internal links from indexed pages will stay "Discovered" forever.
3. **IndexNow bump** via the existing `submit-indexnow` edge function, but only after steps 1–3 land — submitting now just re-queues the same rejected URLs.
4. **Manual "Request indexing"** in GSC URL Inspection for the top 10 commercial pages (one-time, manual, no code).

### 5. Unblock the stuck validation runs
- In GSC → Pages → for each Critical Issues row currently showing `Validation: Started`, do not click anything new. They are still running. Clicking "Validate Fix" again resets the clock.
- After workstreams 1–3 ship and the new build deploys, then click **Validate Fix** once per row. Expect 7–14 days to clear.

## Technical details

Files to add (no edits to the 24 indexed pages):

- `scripts/audit-sitemap-canonicals.mjs` — fetches every sitemap URL, follows redirects, parses `<link rel=canonical>`, writes `sitemap-audit-report.csv` (URL, status, finalUrl, canonical, redirected, mismatch).
- `scripts/audit-soft-404.mjs` — fetches the prerendered HTML of each sitemap URL, counts visible body words (strip script/style), flags any < 700.
- New tiered sitemap split inside `scripts/generate-sitemaps.mjs`:
  - `sitemap-priority.xml` — homepage + 24 currently indexed URLs + the 14 service/landing pages.
  - `sitemap-long-tail.xml` — everything else.
  - Both referenced from `sitemap-index.xml`.
- `src/data/internalLinksMap.ts` — extend `discoveredNotIndexed` cluster so each long-tail URL gets at least 3 internal links from indexed pages.

Files to inspect (read-only, may need a one-line canonical fix):
- `index.html` — verify `<link rel="canonical">` is `https://cabschennai.in/` (no www).
- `src/components/SEOHead.tsx` — verify it always emits non-www canonical and that hreflang stays in sync.
- `scripts/vite-plugin-prerender.mjs` — ensure the prerendered HTML for every long-tail route actually contains the FAQ + content blocks (not just the SPA shell).
- `supabase/functions/resubmit-sitemap/index.ts` — after the tiered split lands, point its GSC submit at the new `sitemap-index.xml`.

What we will NOT touch:
- The 24 indexed URLs' content, slugs, titles, descriptions, or canonicals.
- `client.ts`, `types.ts`, `.env`, `supabase/config.toml` project block.
- Cloudflare, DNS, or anything outside the repo.

## Expected outcome (with timing)

- Day 0 (deploy): sitemap drops 2 redirected URLs, fixes 2 canonical duplicates, kills 4 soft-404s, regenerates ~30 thin pages, ships tiered sitemap + internal-link boost.
- Day 1–3: Google recrawls the priority sitemap. Indexed count typically rises 24 → 30–35 (recovers what was dropped on May 2).
- Day 7–14: Validation runs clear; Crawled-not-indexed shrinks from 40 → ~10 as uniqueness improves.
- Day 14–30: Discovered-not-indexed shrinks from 65 → ~20 as internal links propagate authority.

## What I need from you before build mode

1. Export the per-URL list for these 3 GSC reports (one-click in GSC, attach as CSV or screenshots):
   - **Soft 404** (4 URLs)
   - **Page with redirect** (2 URLs)
   - **Duplicate without user-selected canonical** (2 URLs)
   - **Crawled – currently not indexed** (40 URLs) — optional but speeds up workstream 3
2. Confirm I should ship all 5 workstreams in one pass (recommended), or if you want to land workstreams 1 + 2 + 5 first (1-day deploy) and 3 + 4 in a second pass.

Once you switch to build mode and attach the 3 short URL lists, I implement everything above without re-prompting.
