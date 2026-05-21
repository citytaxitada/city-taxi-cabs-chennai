## Where we are

- Indexed: **24 → 32** in 3 days. Sitemap canonical fix is working.
- "Page with redirect" (2): `http://cabschennai.in/` and `http://www.cabschennai.in/`. These are **healthy HTTPS redirects** — Google reports them but they are NOT a problem. No code fix; in GSC just click **Validate Fix** once and ignore.
- "Crawled – currently not indexed" (40): split into 4 buckets below.

## The 40 "Crawled – not indexed" — root cause per bucket

### Bucket A — Junk query-template URLs Google invented (4 URLs)
```
/routes?search={search_term_string}
/?s={search_term}
/shop
/book
```
Source: stale internal links and an old `SearchAction` JSON-LD `urlTemplate` Google parsed literally. `App.tsx` has a comment claiming `/shop`, `/book`, `/reliable-cab-booking-*` are "301'd by .htaccess on Hostinger" — but per memory the site is on **Lovable hosting (no .htaccess)**, so these requests fall through to `NotFound` which serves 200 + `noindex`. Google honors the noindex (good), but keeps re-crawling forever (bad).

**Fix:**
- Grep for any `SearchAction` / `target` JSON-LD with `{search_term_string}` and either remove or change `urlTemplate` to a path that actually exists (`/routes` filtered client-side). Most likely culprits: `index.html`, `Index.tsx`, `Routes.tsx`.
- Update the `App.tsx` comment to reflect Lovable hosting (no .htaccess); leave the routes unregistered so NotFound + noindex stays in effect.
- Add `<link rel="canonical" href="https://cabschennai.in/">` to `NotFound.tsx` so Google consolidates the signal toward home.

### Bucket B — Legacy slugs replaced by current routes (5 URLs)
```
/reliable-cab-booking-service-in-chennai
/reliable-cab-booking-in-chennai
/book-reliable-cabs-in-chennai
/book-reliable-cab    (page exists at BookReliableCab.tsx but slug isn't registered)
/data-deletion        (registered, just thin)
```
`BookReliableCab.tsx` exists but is not wired into `App.tsx`. The other 3 slugs were retired. Same NotFound+noindex behaviour as bucket A.

**Fix:**
- Verify `/data-deletion` is registered and prerendered with full content. If thin, enrich.
- For the 3 retired slugs + `/book-reliable-cab`: keep them unregistered (current behaviour is correct — noindex via NotFound). No code change needed; they'll drop from GSC after re-validation.

### Bucket C — Real route/locality pages Google saw but rejected (28 URLs)
TN routes (`chennai-to-rameswaram-taxi`, `…-nellore`, `…-kanchipuram`, `…-vellore`, `…-sullurupeta`, `…-sricity`, `…-gummidipoondi`, `…-dindigul`, `…-erode`, `…-dharmapuri`, `…-cuddalore`, `…-chidambaram`, `…-arakkonam`, `…-auroville`, `…-tirupati-cab`), TN hubs (`/tamil-nadu`, `/tamil-nadu/madurai`, `…/kanchipuram`, `…/thanjavur`, `…/salem`, `…/vellore`), localities (`/chennai/adyar`, `/chennai/besant-nagar`), landing pages (`/locations`, `/services`, `/round-trip-taxi-chennai`, `/refund-policy`, `/faq`, `/blog`).

Pattern: 28 of these are dynamic template pages. Google fetched them, found the prerendered HTML too similar to siblings (same FAQ block, same trust strip, same fleet table, same hero copy with just a city swap) → **rejected as duplicate-ish thin content**, not technically broken.

**Fix:**
1. Run `scripts/audit-sitemap-canonicals.mjs` against this subset; flag any with body word count < 900 or canonical mismatch.
2. For pages < 900 words: enrich via **Bulk Content Generator v2** using district-context prompt (per `mem://technical/ai-generation-district-context`). Target 1100+ unique words per page, entity-based (per `mem://seo/content-uniqueness-standard`).
3. Strengthen internal links: each Bucket C URL needs ≥3 inbound links from currently-indexed pages. Extend `src/data/internalLinksMap.ts` with a `crawledNotIndexed` cluster surfaced by `RelatedRoutes`, `ServiceAreaDistricts`, `TamilNaduDistrictHubs`, and the Footer routes column.
4. Verify `vite-plugin-prerender.mjs` actually emits the per-route FAQ + content blocks for every URL in this bucket (after last week's prerender refactor, regression risk is real).

### Bucket D — Should not be in index at all (1 URL)
```
/auth   ← admin login
```
Already `Disallow: /auth` in `robots.txt`. Google still tried it once; now ignoring. No fix.

## Workstreams (single deploy)

1. **Kill SearchAction URL templates** that produce `{search_term_string}` / `{search_term}` URLs.
2. **Add canonical to home in `NotFound.tsx`** + correct the stale .htaccess comment in `App.tsx`.
3. **Enrich Bucket C pages** (28 URLs) via Bulk Content Generator v2 — district-context prompt, 1100+ unique words, run validation dashboard before publishing.
4. **Extend `internalLinksMap.ts`** with a `crawledNotIndexed` cluster; surface via `RelatedRoutes`, `ServiceAreaDistricts`, `TamilNaduDistrictHubs`, Footer.
5. **Verify prerender output** in `dist/` for 5 sample Bucket C URLs (1 route, 1 TN hub, 1 locality, 1 landing, `/faq`) — confirm FAQ + content + canonical are in the static HTML.
6. **Refresh `sitemap-index.xml` `lastmod`** via `scripts/refresh-sitemap-index.mjs`.
7. **Manual GSC**: after deploy, use URL Inspection → Request Indexing on the top 12 commercial Bucket C URLs (chennai-to-rameswaram-taxi, …-vellore, …-kanchipuram, …-nellore, …-tirupati-cab, /round-trip-taxi-chennai, /services, /locations, /tamil-nadu, /tamil-nadu/madurai, /chennai/adyar, /chennai/besant-nagar).

## Files to edit
- `src/App.tsx` (comment only)
- `src/pages/NotFound.tsx` (add canonical to home)
- `index.html`, `src/pages/Index.tsx`, `src/pages/Routes.tsx` (remove/fix SearchAction urlTemplate)
- `src/data/internalLinksMap.ts` (extend cluster)
- `src/components/routes/RelatedRoutes.tsx`, `src/components/routes/ServiceAreaDistricts.tsx`, `src/components/TamilNaduDistrictHubs.tsx`, `src/components/Footer.tsx` (surface new cluster — minimal, just feed the new map)
- Content regen runs through the existing admin tool, no manual file edits.

## Files to NOT touch
- The 32 currently-indexed URLs' content, titles, canonicals.
- `client.ts`, `types.ts`, `.env`, `supabase/config.toml`.
- `sitemap-priority.xml` URL list.
- Hreflang, schema shapes, brand identity.

## Expected outcome
- **Day 0–3**: 4 junk URLs stop being recrawled; 5 legacy slugs drop from GSC after validate; indexed count holds 32+.
- **Day 7–14**: Bucket C enrichment + internal-link boost lands; expect 32 → 45–50 indexed.
- **Day 14–30**: Manual indexing requests resolve; expect 50 → 60+ indexed of 88 total submitted URLs.

## What I need from you before build mode
Approve the plan. If you want, also confirm Bucket B retired slugs (`/reliable-cab-booking-service-in-chennai`, `…-in-chennai`, `book-reliable-cabs-in-chennai`) should stay retired — if you want them restored as live pages, I'll register them and add content instead of letting them noindex.
