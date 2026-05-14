# Implement Critical + High Priority Audit Fixes

Scope: sections 1–5 from the audit. Touch only frontend/SEO surface — no backend schema changes.

## 1. Critical — `.htaccess` per-route HTML fix
**Status: already drafted in `public/.htaccess`** (rule 5c added). No further code change. After you publish + the GH Action deploys to Hostinger, run:
```bash
node scripts/audit-seo-uniqueness.mjs
```
Expect: 0 canonical mismatches (currently 108).

## 2. High — Schema / Rich Results

**2a.** Add `BreadcrumbList` JSON-LD via Helmet to these 9 landing pages that currently lack it:
- `src/pages/AirportTransfers.tsx`
- `src/pages/OneWayCabChennai.tsx`
- `src/pages/RoundTripTaxiChennai.tsx`
- `src/pages/TempoTravellerChennai.tsx`
- `src/pages/LuxuryCarRental.tsx`
- `src/pages/CorporateCabChennai.tsx`
- `src/pages/NightTaxiChennai.tsx`
- `src/pages/WeddingCarHireChennai.tsx`
- `src/pages/Tariff.tsx`

**2b.** Create reusable `src/components/schema/TaxiServiceSchema.tsx` emitting `TaxiService` + `Offer` + `aggregateRating` + `areaServed`. Mount on Index, route template, and the 8 service landing pages.

**2c.** Replace any remaining `HowTo` JSON-LD with `FAQPage` Q&A (Google deprecated HowTo for non-DIY content). Locate via grep and migrate inline.

**2d.** Add `LocalBusiness` graph node with `aggregateRating` (4.8, ratingCount 2,500+) to `LocalityPage.tsx`, `TNLocationPage.tsx`, `RoutePageTemplate.tsx` if not already nested. Verify via Rich Results Test on 3 sample URLs after deploy.

## 3. High — Content quality follow-ups

**3a.** Extend `scripts/audit-route-content.mjs` to fail when any route's combined `routeDescription + popularStops + faqs` body falls below 700 words (matches the project's min-words rule).

**3b.** Add a CI step in `.github/workflows/build.yml` to run both audit scripts (`audit-route-content.mjs` + `validate-sitemap.mjs`) so future regressions block the deploy.

**3c.** Note (not coded this round): Kilpauk / Besant Nagar / Mylapore copy expansion stays a Phase 4 task — flag in `indexing-audit.md`.

## 4. Medium — Indexing hygiene (bundled in this batch)

**4a.** Make `sitemap-index.xml` `<lastmod>` dynamic — add a `prebuild` script `scripts/refresh-sitemap-index.mjs` that reads each child sitemap's max `<lastmod>` and rewrites the index. Wire into `package.json` prebuild.

**4b.** Add belt-and-suspenders `noIndex` to:
- `src/pages/Admin.tsx`
- `src/pages/AdminSettings.tsx`
- `src/pages/Auth.tsx`
- `src/pages/Reports.tsx`

(robots.txt already disallows; this is the meta fallback.)

## 5. Medium — Internal & external links

**5a.** Add `rel="me"` to the 5 social `<a>` tags in `src/components/Footer.tsx` (helps Knowledge Panel entity resolution). Keep existing `rel="noopener noreferrer"`.

**5b.** Flag (do not change) — Footer social handles still point at `citytaxi.co.in`-branded profiles. I'll surface this in `indexing-audit.md` so you can decide whether to re-brand or keep, since switching URLs is a brand decision, not a code one.

## Out of scope (deferred per your request)

- Hreflang trim (18 → 4 locales) — keeping current setup
- Voice assistant transcript logging
- TaxiReservation/ReserveAction potentialAction
- Lighthouse CI workflow

## Verification after deploy

```bash
# 1. Per-route HTML
curl -sL https://cabschennai.in/contact | grep -E '<title>|canonical'
# 2. Full uniqueness sweep
node scripts/audit-seo-uniqueness.mjs
# 3. Rich Results
# Visit https://search.google.com/test/rich-results for: /, /tariff, /airport-transfers, /chennai-to-vellore-taxi
```

Then in GSC click **Validate fix** on Soft 404 + Duplicate-without-canonical. Leave the citytaxi.co.in entries alone.

---

Approve to proceed and I'll batch all the code changes in one pass.
