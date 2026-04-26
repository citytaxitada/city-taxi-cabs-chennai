# Audit Result: Last Upgrade Review

## What's Working ✅
- TypeScript: 0 errors
- Sitemap counts correct (205 total: 48 routes + 126 locations + 31 pages)
- All 48 routes in `allRoutes.ts` are present
- 3 bespoke route pages (Pondicherry, Tirupati, Bangalore) wired correctly in `App.tsx`
- Server-side 301 redirects in place (`_redirects`, `.htaccess`)
- Edge function `generate-sitemap` synced with `KEEP_TN_SLUGS`

## What's Broken ❌

**6 routes in the sitemap silently redirect to `/routes`** because they exist in `allRoutes.ts` and the sitemap, but have no entry in `routeContent.ts`. The `DynamicRoutePage` falls back to `<Navigate to="/routes" />` when content is missing.

Affected URLs (all currently indexed in `public/sitemap-routes.xml`):
- `/chennai-to-vellore-taxi`
- `/chennai-to-kanchipuram-taxi`
- `/chennai-to-gummidipoondi-taxi`
- `/chennai-to-sricity-taxi`
- `/chennai-to-sullurupeta-taxi`
- `/chennai-to-nellore-taxi`

**SEO impact:** Google will treat these as soft-404 / unwanted redirects on URLs we're explicitly asking it to crawl. Loses 6 of 48 route landing pages (12.5% of route inventory) and pollutes crawl budget.

## Fix Plan

Add the 6 missing entries to `src/data/routeContent.ts` using the existing `baseFaqs` + `RouteContent` shape already used by the other 39 destinations. Each entry includes:

- `routeDescription` (~80–120 words, unique, entity-rich)
- `highlights` (6 bullets)
- `popularStops` (4–6 en-route landmarks)
- `bestTimeToTravel`
- `tollCharges` (with realistic ₹ ranges)
- `faqs` (3 base + 2 destination-specific)

Content angles per destination:
- **Vellore** — CMC Hospital medical travel, Golden Temple Sripuram, Vellore Fort
- **Kanchipuram** — silk sarees, temple town (Ekambareswarar, Kamakshi Amman), day trip
- **Gummidipoondi** — SIPCOT industrial corridor, factory pickups
- **Sri City** — multi-product SEZ, corporate transfers, Andhra border
- **Sullurupeta** — Sriharikota / SHAR launch viewing, Pulicat Lake
- **Nellore** — Andhra coastal city, business travel, Penchalakona temple en route

After adding content, no route/sitemap/redirect changes needed — the `DynamicRoutePage` will pick them up automatically.

## Verification After Fix
1. `tsc --noEmit` → 0 errors
2. Confirm `routeContentMap` keys = 45 (covers all 48 minus 3 bespoke)
3. Spot-check `/chennai-to-vellore-taxi` route renders the template (no redirect)

## Out of Scope (Already Deferred)
- Loop 6 polish: sticky-CTA refinements, GBP playbook PDF, admin route-coverage metric panel — confirmed intentionally deferred earlier as non-blocking.

No other regressions found.