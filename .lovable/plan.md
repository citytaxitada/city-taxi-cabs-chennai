

# Fix Meta, Schema, Hreflang & Add "Drop Taxi" Across 12 Key Pages

## Overview

This plan addresses three categories of fixes across 12 page files:
1. **Remove duplicate canonical tags** (SEOHead already handles this)
2. **Add missing sameAs, AggregateRating, OG/Twitter tags, and fix stale dates**
3. **Add "drop taxi" keyword** to relevant service pages' meta keywords and schema descriptions
4. **Ensure hreflang consistency** by removing any manual hreflang/canonical and relying on SEOHead globally

All hreflang tags (21 regions) are already handled by `SEOHead.tsx` -- the fix is ensuring no page duplicates them manually.

---

## Changes Per File

### 1. `src/pages/Index.tsx`
- Remove manual `<link rel="canonical">` (line 326) -- SEOHead handles it
- "Drop taxi" already in seoConfig keywords -- no change needed

### 2. `src/pages/About.tsx`
- Remove manual `<link rel="canonical">` (line 212)
- Fix `og:site_name` from "City Cabs Outstation" to "City Cabs Chennai" (line 220)
- Add `sameAs` array to Organization schema (after line 101)
- Fix geo coordinates from Airport (12.9941, 80.1709) to Anna Nagar office (13.0950, 80.1995) (lines 116-117)
- Fix logo URL from `/logo.png` to `/city-cabs-logo-512.png` (line 122)
- Update `dateModified` from "2025-12-18" to dynamic `new Date().toISOString().split('T')[0]` (line 111)
- Fix `isPartOf` reference from `#about#website` to `#website` (line 109)
- Fix WebPage name from "About City Cabs Outstation" to "About City Cabs Chennai" (line 107)
- Add "drop taxi Chennai" to meta keywords (line 202)

### 3. `src/pages/ServicesPage.tsx`
- Remove manual `<link rel="canonical">` (line 164)
- Add `sameAs` array to Organization schema (after line 32)
- Add `AggregateRating` referencing global `@id` to schema
- Update `dateModified` from "2025-12-18" to dynamic value (line 41)
- Add `og:site_name` and `og:image` to Twitter Card tags
- Add "drop taxi" to meta keywords (line 163)
- Add a "Drop Taxi Service" entry to the Service schema list

### 4. `src/pages/Contact.tsx`
- Remove manual `<link rel="canonical">` (line 333)
- Add `sameAs` array to Organization schema (after line 216)
- Update `dateModified` from "2026-01-14" to dynamic value (line 226)
- Add "drop taxi" to meta keywords (line 323)

### 5. `src/pages/AirportTransfers.tsx`
- Remove manual `<link rel="canonical">` (line 229)
- Add `sameAs` array to the provider LocalBusiness (after line 163)
- Add `AggregateRating` to the TaxiService schema
- Add "drop taxi Chennai airport" to meta keywords (line 219)

### 6. `src/pages/Routes.tsx`
- Remove manual `<link rel="canonical">` (line 219)
- Add `sameAs` array to LocalBusiness schema (after line 116)
- Add `AggregateRating` referencing `@id` to LocalBusiness schema
- Update `dateModified` from "2025-12-18" to dynamic value (line 86)
- Add "drop taxi" to meta keywords (line 209)

### 7. `src/pages/FAQPage.tsx`
- Remove manual `<link rel="canonical">` (line 238)
- Add `og:image`, `og:site_name`, and `twitter:image` meta tags
- Update `dateModified` from "2025-12-18" to dynamic value (line 182)
- Add "drop taxi FAQ" to meta keywords (line 237)

### 8. `src/pages/Tariff.tsx`
- Remove manual `<link rel="canonical">` (line 480)
- Note: SEOHead is at line 499, after Helmet -- order is fine, React Helmet merges them
- Add "drop taxi rate" to meta keywords (line 471)

### 9. `src/pages/Locations.tsx`
- Remove manual `<link rel="canonical">` (line 110)
- Add `sameAs` array to LocalBusiness schema (after line 99)
- Add `AggregateRating` to LocalBusiness schema
- Add OG and Twitter Card meta tags (currently missing entirely)
- Add `og:site_name` as "City Cabs Chennai"
- Add "drop taxi pickup" to meta keywords (line 109)

### 10. `src/pages/OneWayCabChennai.tsx`
- Remove manual `<link rel="canonical">` (line 117)
- Add `AggregateRating` to Service schema (after line 77)
- Add OG and Twitter Card meta tags (currently missing)
- "Drop taxi" already in keywords -- no keyword change needed

### 11. `src/pages/OutstationTaxiChennai.tsx`
- Remove manual `<link rel="canonical">` (line 140)
- Add `AggregateRating` to Service schema (after line 71)
- Add OG and Twitter Card meta tags (currently missing)
- Add "drop taxi" to meta keywords (line 139)

### 12. `src/pages/RoundTripTaxiChennai.tsx`
- Remove manual `<link rel="canonical">` (line 140)
- Add OG and Twitter Card meta tags (currently missing)
- AggregateRating already exists in schema -- no change needed

---

## Safety Measures

- **No structural/layout changes** -- only meta tags and JSON-LD schema modifications
- **No content text changes** -- only SEO metadata
- **SEOHead remains the single source of truth** for canonical and hreflang (21 regions)
- All `sameAs` arrays use the verified correct URLs from Footer.tsx
- All `AggregateRating` values use the standardized 4.8 / 2450 / 1850 numbers
- Dynamic `dateModified` prevents stale freshness signals
- "Drop taxi" keyword additions are natural and relevant to each page's context

## Hreflang Coverage

The `SEOHead.tsx` component already provides complete hreflang coverage for all pages:
- 8 English regional variants (IN, US, GB, AU, CA, DE, FR, NL)
- 7 Gulf/Asia variants (AE, SG, MY, QA, KW, BH, OM, SA)
- 4 Tamil variants (ta, ta-IN, ta-SG, ta-MY, ta-LK)
- 2 fallbacks (en, x-default)

By removing manual canonical/hreflang from individual pages, SEOHead becomes the **single source of truth** -- no duplication, no conflicts.

