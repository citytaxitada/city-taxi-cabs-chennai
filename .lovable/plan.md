# SEO Consolidation: Cut Noise, Dominate Chennai Routes

## Honest review of the audit

The audit is **mostly right, partially overstated**:

- Current sitemap totals **~205 indexable URLs** (not 300+): 31 pages + 48 routes + 30 Chennai localities + 96 Tamil Nadu URLs.
- The real problem is correct: **TN pages (96) outnumber routes (48) 2:1**, diluting topical authority around the actual money keyword: *Chennai outstation taxi*.
- Priority spread (0.7–0.9) is indeed mostly noise to Google — but harmless. Not a top fix.
- `/hotel-comparison`, `/best-practices`, `/data-deletion` are genuine SEO noise.

We will **not** blindly execute every phase of the user's mega-prompt (Phases 6–8 are off-platform: GBP posts, Justdial citations, backlinks — those aren't code). We focus on the **code-side wins** that actually move rankings.

## What we will do

### Phase 1 — Cut TN bloat (biggest lever)

1. **Keep indexable** in `/tamil-nadu/*`:
  - `/tamil-nadu` (hub)
  - Top 15 high-demand districts only: Coimbatore, Madurai, Trichy, Salem, Vellore, Tirunelveli, Erode, Tiruppur, Thanjavur, Kanchipuram, Tiruvallur, Cuddalore, Dindigul, Nagercoil, Hosur.
2. **Noindex everything else** under `/tamil-nadu/*`:
  - All taluk/town pages → `TNLocationPage.tsx` reads a whitelist; if slug not in top-15, render with `<SEOHead noIndex />`.
  - Remove these URLs from `sitemap-locations.xml`.
3. **Do NOT delete the routes/components** — keep them live for direct visitors and internal navigation, just non-indexable. Safer than 404s and preserves any existing link equity through 301-style canonicalization (canonical → `/tamil-nadu`).

### Phase 2 — Noindex thin utility pages

Add `noIndex` to:

- `/hotel-comparison`
- `/best-practices`
- `/data-deletion`
- `/sitemap` (HTML sitemap — keep for users, drop from index)
- `/sri-city` (review: if thin, noindex; if 700+ words unique, keep)

Remove these from `sitemap-pages.xml`.

### Phase 3 — Rebuild lean sitemaps (target ≤150 URLs)

New target composition:

```text
sitemap-pages.xml      ~22 URLs  (drop 9 thin/legal pages from index sitemap; legal stays noindex but accessible)
sitemap-routes.xml     ~48 URLs  (unchanged — this is the backbone)
sitemap-locations.xml  ~45 URLs  (30 Chennai + 15 TN districts)
TOTAL                  ~115 URLs ✓
```

Priority cleanup: collapse to 3 tiers only — `1.0` (home), `0.9` (services + routes + Chennai localities), `0.6` (everything else). Drop `changefreq` noise to `weekly` / `monthly` only.

### Phase 4 — Internal linking tightening

- **Each route page** already has `RelatedRoutes` — verify it surfaces 5 related routes + add a "Pickup from your area" strip linking to 3 Chennai localities.
- **Each Chennai locality page** — add a "Popular routes from {locality}" block linking top 5 routes.
- **TN top-15 district pages** — link to the 3 most relevant Chennai→district route pages.

### Phase 5 — Title/CTR polish (already partially done)

Route titles already follow `Chennai to {To} Taxi ₹{Price} | One Way 40% Off` (locked by snapshot tests). Extend the same price-anchored pattern to the 4 highest-value service pages:

- `/airport-transfers`
- `/one-way-cab-chennai`
- `/outstation-taxi-chennai`
- `/round-trip-taxi-chennai`

### Phase 6 — Verification

- Update `scripts/audit-route-content.mjs` (or add `scripts/audit-sitemap.mjs`) to fail CI if sitemap exceeds 150 URLs or includes a known-noindex path.
- Add a Vitest case asserting `TNLocationPage` for a non-whitelisted slug emits `noindex,follow`.
- Re-run `bunx vitest run` — all 57 existing tests must still pass.

## What we will NOT do (and why)

- **No mass route expansion to 100 pages.** The audit contradicts itself — it complains about bloat then asks for 100 new pages. We have 48 strong routes; adding 52 thin ones recreates the exact problem we're fixing. If/when we expand, each new route needs the full 700+ word template — that's a separate project.
- **No GBP posts / Justdial / backlink work.** Off-platform; can't be done in code.
- **No hard delete of TN pages.** Noindex + remove-from-sitemap is safer than 404s and preserves UX for direct/referral traffic.

## Files that will change

```text
src/pages/TNLocationPage.tsx          # whitelist + noIndex fallback
src/pages/HotelComparison.tsx         # noIndex
src/pages/BestPractices.tsx           # noIndex
src/pages/DataDeletion.tsx            # noIndex
src/pages/Sitemap.tsx                 # noIndex
src/pages/SriCity.tsx                 # noIndex (pending word-count check) (this page is must to be index make this page to meet the index requirements)
src/pages/AirportTransfers.tsx        # title polish
src/pages/OneWayCabChennai.tsx        # title polish
src/pages/OutstationTaxiChennai.tsx   # title polish
src/pages/RoundTripTaxiChennai.tsx    # title polish
src/components/routes/RelatedRoutes.tsx           # add locality strip
src/pages/LocalityPage.tsx                        # add "Popular routes" block
public/sitemap-pages.xml              # rebuild lean
public/sitemap-locations.xml          # rebuild: 30 Chennai + 15 TN
public/sitemap-index.xml              # update lastmod
scripts/audit-sitemap.mjs             # NEW — guards <150 URLs
src/pages/__tests__/TNNoindex.test.tsx  # NEW — asserts noindex on non-whitelist
```

## Expected outcome

- Sitemap: **205 → ~115 URLs** (-44%).
- Indexable surface focused on the 3 ranking pillars: **routes, Chennai localities, services**.
- Crawl budget concentrated on revenue pages.
- Existing test suite (57 tests) stays green; new sitemap + noindex guards prevent regression.