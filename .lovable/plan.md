
# Plan: Fix 21 Review Snippet Errors Across All Affected Pages

## Problem Summary

Google Search Console reports 21 pages with two review snippet errors:
1. `Either "ratingCount" or "reviewCount" should be specified`
2. `Missing field "ratingValue"`

These errors occur on pages that have `TaxiService`, `LocalBusiness`, or `Service` schema types without the required `AggregateRating` object.

## Affected Pages (Grouped by Template)

### Group 1: TNLocationPage.tsx (5+ pages)
- /tamil-nadu/coimbatore
- /tamil-nadu/thanjavur
- /tamil-nadu/salem
- /tamil-nadu/madurai
- /tamil-nadu/tiruchirappalli
- /tamil-nadu/kanchipuram

### Group 2: LocalityPage.tsx (3 pages)
- /chennai/velachery
- /chennai/ecr
- /chennai/porur

### Group 3: Standalone Pages (12 pages)
- /contact - Contact.tsx
- /faq - FAQPage.tsx
- /sri-city - SriCity.tsx
- /best-practices - BestPractices.tsx
- /refund-policy - RefundPolicy.tsx
- /data-deletion - DataDeletion.tsx
- /terms-conditions - TermsConditions.tsx
- /round-trip-taxi-chennai - RoundTripTaxiChennai.tsx
- /tariff - Tariff.tsx
- /travel-guide - TravelGuide.tsx
- /about - About.tsx

---

## Solution: Add AggregateRating to All Schema Markup

Per the project's centralized template architecture, I will add the consistent `AggregateRating` object to all affected pages:

```text
{
  "@type": "AggregateRating",
  "ratingValue": "4.8",
  "bestRating": "5",
  "worstRating": "1",
  "ratingCount": "2450",
  "reviewCount": "1850"
}
```

This references the centralized rating from Index.tsx for consistency.

---

## Implementation Details

### File 1: src/pages/TNLocationPage.tsx
- Add `aggregateRating` to the `TaxiService` schema (line ~413-425)
- This template serves 350+ Tamil Nadu location pages
- One change fixes all TN location pages

### File 2: src/pages/LocalityPage.tsx
- Add `aggregateRating` to the `LocalBusiness` schema (line ~57-93)
- Add `aggregateRating` to the `Service` schema (line ~106-115)
- This template serves 30 Chennai locality pages
- One change fixes all Chennai locality pages

### File 3: src/pages/Contact.tsx
- Add `aggregateRating` to the `TaxiService` schema (line ~254-269)
- Add `aggregateRating` to all three `LocalBusiness` schemas (HQ, Gummidipoondi, Sri City branches)

### File 4: src/pages/FAQPage.tsx
- The current schema only has FAQPage and WebPage types
- Add `TaxiService` with `aggregateRating` to fix the review snippet eligibility

### File 5: src/pages/SriCity.tsx
- Add `aggregateRating` to the `TaxiService` schema (line ~66-72)
- Add `aggregateRating` to the `LocalBusiness` schema (line ~176-196)

### File 6: src/pages/Tariff.tsx
- Add `aggregateRating` to the `TaxiService` schema (line ~204-220)
- Add `aggregateRating` to the `LocalBusiness` schema (line ~361-368)

### File 7: src/pages/RoundTripTaxiChennai.tsx
- Add `aggregateRating` to the `Service` schema (line ~67-80)

### File 8: src/pages/About.tsx
- The `LocalBusiness` schema already references `aggregateRating` via `@id` (line 54)
- Verify the referenced `@id` exists in the graph or add the full object

### Remaining Files (to check and fix similarly):
- src/pages/BestPractices.tsx
- src/pages/RefundPolicy.tsx
- src/pages/DataDeletion.tsx
- src/pages/TermsConditions.tsx
- src/pages/TravelGuide.tsx

---

## Technical Approach

For each file, I will add the `aggregateRating` property to existing `TaxiService`, `LocalBusiness`, or `Service` schema objects:

```javascript
{
  "@type": "TaxiService",
  // ... existing properties
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.8",
    "bestRating": "5",
    "worstRating": "1",
    "ratingCount": "2450",
    "reviewCount": "1850"
  }
}
```

---

## Verification After Implementation

1. Test each affected URL in Google Rich Results Test
2. Confirm no "Missing ratingValue" or "Missing ratingCount" errors
3. Verify schema validates without warnings
4. Request re-crawl in Google Search Console for priority pages

---

## Files to be Modified

| File | Changes |
|------|---------|
| src/pages/TNLocationPage.tsx | Add aggregateRating to TaxiService |
| src/pages/LocalityPage.tsx | Add aggregateRating to LocalBusiness and Service |
| src/pages/Contact.tsx | Add aggregateRating to TaxiService and LocalBusiness schemas |
| src/pages/FAQPage.tsx | Add TaxiService with aggregateRating |
| src/pages/SriCity.tsx | Add aggregateRating to TaxiService and LocalBusiness |
| src/pages/Tariff.tsx | Add aggregateRating to TaxiService and LocalBusiness |
| src/pages/RoundTripTaxiChennai.tsx | Add aggregateRating to Service |
| src/pages/About.tsx | Verify/add aggregateRating reference |
| src/pages/BestPractices.tsx | Add aggregateRating if needed |
| src/pages/RefundPolicy.tsx | Add aggregateRating if needed |
| src/pages/DataDeletion.tsx | Add aggregateRating if needed |
| src/pages/TermsConditions.tsx | Add aggregateRating if needed |
| src/pages/TravelGuide.tsx | Add aggregateRating if needed |

---

## Expected Outcome

- All 21 review snippet errors resolved in Google Search Console
- Rich results eligibility improved for all affected pages
- Consistent rating data (4.8/5 with 2450 ratings, 1850 reviews) across all pages
- Better visibility in Google search results with star ratings
