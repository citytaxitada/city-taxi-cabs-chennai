

# Cross-Verification & Schema Fix Plan

## Audit Fixes — Verification Status

| Audit Item | Status | Notes |
|---|---|---|
| Delete `PerformanceMonitor.tsx` | ✅ Done | |
| Delete `optimized-image.tsx` | ✅ Done | |
| `RouteMap.tsx` kept | ✅ Correct | Actively used in `Hero.tsx` |
| `LuxuryCarRental.tsx` OG/Twitter meta | ✅ Done | `og:image`, `og:site_name`, `twitter:image` present |
| `LuxuryCarRental.tsx` schema `Product→Service` | ✅ Done | Uses `Service` type |
| Tamil hreflang removed from `SEOHead.tsx` | ✅ Done | No `ta` variants present |
| `og:locale` added to `SEOHead.tsx` | ✅ Done | `en_IN` on line 62 |
| Duplicate canonical removed from `index.html` | ✅ Done | |
| Duplicate geo tags removed from `index.html` | ✅ Done | |
| Static hreflang kept in `index.html` (lines 7-10) | ✅ Correct | Intentional SPA fallback for crawlers |
| `luxuryCarRental` in `seoConfig.ts` | ✅ Done | Lines 214-219 |
| Luxury in `sitemap.xml` | ✅ Done | |
| Luxury in `index.html` noscript | ✅ Done | Line 118 |
| Luxury in Footer "Cab Services" | ✅ Done | Line 53-54 |
| Footer duplicate operating hours | ✅ Done | Single clean instance on line 228 |

## Remaining Issues to Fix

### 1. Schema: Remove `position` from `Offer` items (7 warnings)
The `position` property is not valid on `Offer` type per schema.org. Remove it from the fleet `OfferCatalog` in `LuxuryCarRental.tsx`.

### 2. Schema: Move `telephone` and `email` from `TaxiService` to nested `provider` (2 warnings)
`telephone` and `email` are not recognized on `TaxiService` — they belong on `LocalBusiness`. Remove them from the TaxiService root level since they're already on the `provider` LocalBusiness object.

---

## Files Changed
1. `src/pages/LuxuryCarRental.tsx` — remove `position` from Offer items, remove `telephone`/`email` from TaxiService root

This will bring the schema to **0 errors, 0 warnings** across all 5 detected items.

