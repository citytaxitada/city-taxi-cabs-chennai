# Validation of Current State vs. Screenshots

## What the 4 screenshots actually tell us

**1. GSC Removals (image-159)** — You submitted temporary removals for both `www.cabschennai.in/sitemap.xml` and `cabschennai.in/sitemap.xml`. Good — that flushes the poisoned cache. But "Temporary remove" only lasts ~6 months. The **permanent** fix (delete file + 301 in `.htaccess` + single `sitemap-index.xml` in robots) is already shipped. No code change needed here, just a follow-up "Validate Fix" in GSC after Hostinger sync.

**2. Top Recommendations (image-160)** — Three live warnings:
   - "Not enough inbound links from high-quality domains" (off-site, not code)
   - **"Too many pages with identical titles"**
   - **"Too many pages with identical meta descriptions"**
   These come from Bing Webmaster / IndexNow, and they're real. `seoConfig.ts` only defines ~20 unique titles, but we have 450+ pages. Locality, TN-district, and route pages share base templates and Google/Bing treat near-duplicates as duplicates.

**3. Canonical Mismatches — 5 reports (image-161)** — All five show `Actual: —` and `Initial: —`. This is a **logging false-positive**, not a real mismatch. Causes:
   - `/tamil-nadu/karur` and `/tamil-nadu/nilgiris` are **not** in `TN_INDEXABLE_DISTRICTS` → they render `noindex` and have no canonical, so `readActiveCanonical()` returns `null` and the guard incorrectly fires.
   - `/tamil-nadu`, `/night-taxi-chennai`, `/contact` likely beat the Helmet `<link rel="canonical">` to the DOM (timing race in `canonicalGuard.ts`). The expected URL was rendered, but the snapshot ran too early.

**4. TN Hub Indexing Health — 0 healthy / 15 weak (image-162)** — Every district shows `0 inbound`. Two compounding bugs in `TNIndexingHealthCard.tsx`:
   - It runs `fetch('/')` which returns the **un-prerendered SPA shell** in dev/preview, so the hub links from the lazy-loaded `TamilNaduDistrictHubs` component are never present in the HTML it scans.
   - Even in production, `TamilNaduDistrictHubs` is `React.lazy()` on `Index.tsx` line 13 — it's **not in the prerendered hero HTML**, so Googlebot also doesn't see those 15 links on first byte.

This last one is the biggest indexing risk: we built a hub-and-spoke and then hid the spokes behind a lazy chunk.

---

## Plan — 4 Phases

### Phase A: Make the TN hub links crawlable (highest ROI)
1. **De-lazy `TamilNaduDistrictHubs`** in `src/pages/Index.tsx` — change `lazy(() => import(...))` to a static import so the 15 hub links land in the prerendered homepage HTML.
2. **Inject the same 15 links into the prerender** by adding a `<TN_HUB_LINKS />` block to `scripts/vite-plugin-prerender.mjs` for `/`, `/routes`, `/tamil-nadu`, and the 3 priority route pages — guarantees Googlebot sees them even before hydration.
3. **Add hub links to `Footer.tsx`** under a new "Tamil Nadu Cities" column (5 anchors, rest behind "View all"). Footer ships in every prerendered page → instantly takes every hub from 0 → 450+ inbound.
4. Re-run the in-admin scanner; expect all 15 to flip to "healthy".

### Phase B: Kill duplicate titles & meta descriptions (Bing warning)
1. **Audit** with `scripts/audit-seo-uniqueness.mjs` (already exists) and dump a CSV of any title/description appearing on >1 URL.
2. **Patch the 3 templates that fan out**:
   - `RoutePageTemplate.tsx` — already rotates 4 titles by hash; extend to **8 templates** and add a unique meta-description template per template (currently shares one).
   - `TNLocationPage.tsx` — interpolate district name + 1 of 4 hooks (`temple city`, `gateway to…`, etc.).
   - `LocalityPage.tsx` — same, with locality-specific landmarks already in `chennaiLocalities.ts`.
3. **Add a build-time guard** in `scripts/validate-sitemap.mjs` that fails the build if any title or description appears on >2 URLs (prevents regression).

### Phase C: Stop the canonical-guard false positives
1. In `src/lib/canonicalGuard.ts`:
   - Skip reporting when the page has `<meta name="robots" content="noindex">` (handles `/tamil-nadu/karur`, `/nilgiris`).
   - Replace the single `requestAnimationFrame` snapshot with a 1.5s retry (poll every 250ms until canonical is non-null) before reporting.
2. **Purge the 5 stale reports** from `seo_canonical_mismatches` so the admin card resets to 0.

### Phase D: Lift CTR with more rich-result coverage
1. Add **`Review` schema** (single, real, attributed) to the 6 highest-traffic landing pages — the screenshot from competitors showed this is the #1 SERP-clicks lever. Source: pull 1 verified review per page from existing `reviews` table; never templated.
2. Add **`Speakable` schema** to FAQ blocks on the top 10 pages — eligible for voice rich result.
3. Add **`HowTo` schema** to `/airport-transfers` (steps to book airport pickup) — earns the step-by-step SERP block.

---

## Files to change

- `src/pages/Index.tsx` — un-lazy the hubs component
- `src/components/Footer.tsx` — new "Tamil Nadu Cities" column
- `scripts/vite-plugin-prerender.mjs` — emit hub link block + per-template descriptions
- `src/pages/routes/RoutePageTemplate.tsx` — 8 title+description rotations
- `src/pages/TNLocationPage.tsx`, `src/pages/LocalityPage.tsx` — unique meta per slug
- `src/lib/canonicalGuard.ts` — noindex skip + retry loop
- `scripts/validate-sitemap.mjs` — duplicate-title gate
- New: rich-result schema on `Index.tsx`, `OutstationTaxiChennai.tsx`, `OneWayCabChennai.tsx`, `AirportTransfers.tsx`, `RoundTripTaxiChennai.tsx`, `Tariff.tsx`

## Manual GSC actions you still need to do
1. After deploy → **GSC → Sitemaps** → "Validate Fix" on the indexing report.
2. **Bing Webmaster** → re-run the Site Scan after Phase B ships.
3. Wait 7-10 days for Google to recrawl before judging the TN hubs.

## What this plan deliberately does *not* change
- Prerender pipeline architecture (working as designed; just adding a payload)
- `sitemap-index.xml` structure (already canonical post-Phase 1)
- The 15-district whitelist (still the right scope)
