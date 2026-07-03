# 08 · Schema Audit

## JSON-LD Emitters (inventory)
1. `index.html` — sitewide `@graph` (Organization, LocalBusiness, TaxiService, WebSite with SearchAction, AggregateRating).
2. `src/components/SEOHead.tsx` — per-route `ReserveAction` → `TaxiReservation`.
3. `scripts/vite-plugin-prerender.mjs` — per-route BreadcrumbList + FAQPage injection.
4. `src/pages/ServiceNetwork.tsx` — CollectionPage + ItemList (Phase 2.5).
5. Destination/District/Locality/Route knowledge components — TouristAttraction, Place, FAQ entries.

## Findings

### SC1 · Single AggregateRating rule (OK — enforced)
`scripts/audit-schema-rating-duplication.mjs` prevents per-page AggregateRating regressions. Confirmed clean.

### SC2 · `TaxiReservation` shape (OK)
`SEOHead.tsx:31–65` correctly uses `pickupLocation` / `dropoffLocation` (not the invalid `Trip.departureLocation`).

### SC3 · @id graph linkage (Verify)
`src/lib/entityGraph.ts` centralises `#localbusiness`, `#organization`, `#taxiservice`, `#website`, `#service-network`. Confirm every per-page schema uses `@id` refs, not inline duplicated Organization objects. Sample: ServiceNetwork.tsx uses `{ "@id": ".../#localbusiness" }` — correct pattern. Random-sample 5 route pages before declaring pass.

### SC4 · FAQPage duplication risk (Medium)
FAQ JSON-LD is injected only when FAQ is visible on the page. Verify no page emits `FAQPage` without visible Q&A (Google flags this).

### SC5 · Breadcrumb consistency (Medium)
Verify every prerendered page has a BreadcrumbList (currently confirmed on ServiceNetwork + districts; route templates uncertain).

### SC6 · Deprecated FAQ rich-result (Informational)
Per `mem://seo/faq-rich-result-deprecation`, Google no longer renders FAQ rich results for non-gov/health sites. Retaining JSON-LD is still valid for AI Overviews but do not expect SERP thumbnails.

### SC7 · Speakable coverage (Low)
Added on ServiceNetwork. Extend to top 5 revenue routes.

## Severity Roll-up
Critical 0 · High 0 · Medium 2 (SC4, SC5) · Low 2 (SC3, SC7)
