

# Comprehensive Site Audit Report & Cleanup Plan

## Audit Findings

### 1. Meta Information Issues

| Issue | Severity | Pages Affected |
|-------|----------|---------------|
| **LuxuryCarRental.tsx** missing `og:image`, `og:site_name`, `twitter:image` | High | 1 |
| **Duplicate hreflang** on homepage: `index.html` has static `en`, `en-IN`, `x-default` AND `SEOHead.tsx` injects the same + 20 more via Helmet | Medium | Homepage |
| **Duplicate geo tags** on homepage: `index.html` has geo tags AND `SEOHead.tsx` injects identical ones | Medium | Homepage |
| **Duplicate canonical** on homepage: `index.html` has `<link rel="canonical">` AND `SEOHead.tsx` injects another | Medium | Homepage |
| **Stale freshness dates** in `index.html`: `date` and `last-modified` hardcoded to `2026-03-09`, `og:updated_time` to `2026-03-25` — should be dynamic or regularly updated | Low | Homepage |
| **Missing `og:locale`** on most pages (only TNLocationPage and Index have it) | Low | ~25 pages |
| **No charset declaration** in Helmet — relying solely on `index.html` (this is fine for SPA) | OK | N/A |
| **`luxuryCarRental` missing from `pageSEO`** in `seoConfig.ts` | Medium | 1 |

### 2. Page Structure & Heading Issues

| Issue | Severity | Pages Affected |
|-------|----------|---------------|
| **Luxury Car Rental** not in `index.html` noscript fallback | Medium | 1 |
| **Luxury Car Rental** not in `public/sitemap.xml` | High | 1 |
| **Footer missing "Luxury Car Rental"** in Cab Services nav section | Medium | Footer |
| **Tamil hreflang tags (`ta`, `ta-IN`, `ta-SG`, `ta-MY`, `ta-LK`)** declared but no Tamil content exists — violates hreflang spec (must point to actual Tamil content) | High | All pages |
| **H1 headings are good** across all pages — each page has a unique H1 | OK | All |

### 3. Internal Links Issues

| Issue | Severity |
|-------|----------|
| Footer "Cab Services" section missing Luxury Car Rental link | Medium |
| `index.html` noscript block missing `/luxury-car-rental-chennai` link | Medium |
| Footer links to `https://www.citytaxi.co.in` (external) in Quick Links — potential link equity leak | Low |

### 4. Unused Files (Safe to Delete)

| File | Reason |
|------|--------|
| `src/components/RouteMap.tsx` | Not imported anywhere |
| `src/components/admin/PerformanceMonitor.tsx` | Replaced by `CompactPerformanceMonitor.tsx`, not imported |
| `src/components/ui/optimized-image.tsx` | Not imported anywhere |

### 5. Schema & Rich Results Issues

| Issue | Severity |
|-------|----------|
| **LuxuryCarRental.tsx** uses `Product` type inside `OfferCatalog.itemListElement.itemOffered` — should be `Service` for taxi services | Medium |
| Some pages use `isPartOf: { "@id": "...#website" }` with page-specific IDs (e.g., `sri-city#website`) instead of `cabschennai.in/#website` | Low |

### 6. Google Search Console / Indexing Issues

| Issue | Severity |
|-------|----------|
| `/luxury-car-rental-chennai` not in `public/sitemap.xml` — won't be discovered via sitemap | High |
| `robots.txt` doesn't explicitly `Allow: /luxury-car-rental-chennai` (covered by wildcard but explicit is better) | Low |

### 7. Page Speed Observations

| Item | Status |
|------|--------|
| Lazy-loaded Footer on all pages | Good |
| Deferred GA4 loading | Good |
| Critical CSS inlined | Good |
| No framer-motion dependencies | Good |

---

## Implementation Plan

### Step 1: Delete Unused Files
- Delete `src/components/RouteMap.tsx`
- Delete `src/components/admin/PerformanceMonitor.tsx`
- Delete `src/components/ui/optimized-image.tsx`

### Step 2: Fix LuxuryCarRental.tsx Meta Tags
Add missing `og:image`, `og:site_name`, `twitter:image`, and `og:locale` to Helmet.

### Step 3: Fix Duplicate Meta on Homepage
Remove from `index.html`:
- Static `hreflang` tags (lines 8-10) — `SEOHead.tsx` handles these dynamically including `en`, `en-IN`, `x-default`
- Static `canonical` (line 56) — `SEOHead.tsx` handles this
- Static `geo` tags (lines 81-84) — `SEOHead.tsx` handles these
- Keep `og:updated_time` but consider removing `date`/`last-modified` since `SEOHead.tsx` adds them

### Step 4: Remove Invalid Tamil Hreflang Tags
Remove `ta`, `ta-IN`, `ta-SG`, `ta-MY`, `ta-LK` from `SEOHead.tsx` since no Tamil content exists. These violate Google's hreflang guidelines.

### Step 5: Add Luxury Car Rental to Missing Locations
- Add to `seoConfig.ts` `pageSEO` object
- Add to `public/sitemap.xml`
- Add to `index.html` noscript fallback
- Add to Footer "Cab Services" section

### Step 6: Fix Schema Issue in LuxuryCarRental
Change `"@type": "Product"` to `"@type": "Service"` in the fleet OfferCatalog items.

### Step 7: Add `og:locale` to All Pages
Add `<meta property="og:locale" content="en_IN" />` to pages that are missing it. This could be done centrally in `SEOHead.tsx`.

---

## Files Changed
1. **Delete**: `src/components/RouteMap.tsx`, `src/components/admin/PerformanceMonitor.tsx`, `src/components/ui/optimized-image.tsx`
2. **Edit**: `src/pages/LuxuryCarRental.tsx` — add missing OG/Twitter meta, fix Product→Service schema
3. **Edit**: `index.html` — remove duplicate hreflang, canonical, geo tags
4. **Edit**: `src/components/SEOHead.tsx` — remove Tamil hreflang tags, add `og:locale`
5. **Edit**: `src/config/seoConfig.ts` — add `luxuryCarRental` to `pageSEO`
6. **Edit**: `public/sitemap.xml` — add luxury car rental URL
7. **Edit**: `src/components/Footer.tsx` — add Luxury Car Rental to Cab Services

