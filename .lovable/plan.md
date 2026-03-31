

# Full SEO Audit Report — Remaining Issues

## Summary

After reviewing all 30+ page files, `SEOHead.tsx`, `seoConfig.ts`, and `index.html`, here are the remaining issues organized by severity.

---

## Issues Found

### HIGH: Missing `og:image` and `twitter:image` (6 pages)

These pages have NO `og:image` or `twitter:image`, meaning social shares will show no preview image:

| Page | Missing Tags |
|------|-------------|
| `Blog.tsx` | `og:image`, `og:title`, `og:description`, `og:url`, `og:type`, `og:site_name`, `twitter:card`, `twitter:image` |
| `SriCity.tsx` | `og:image`, `og:title`, `og:description`, `og:url`, `og:type`, `og:site_name`, `twitter:card`, `twitter:image` |
| `HotelComparison.tsx` | `og:image`, `og:title`, `og:url`, `og:type`, `og:site_name`, `twitter:card`, `twitter:image` |
| `Sitemap.tsx` | `og:image`, `og:type` (has `og:title`), `og:site_name`, `twitter:card`, `twitter:image` |
| `TNLocationsIndex.tsx` | `og:image`, `og:type` (has `og:title`), `og:site_name`, `twitter:card`, `twitter:image` |
| `TravelGuide.tsx` | `og:image`, `og:site_name`, `twitter:image` |

### MEDIUM: Missing `og:site_name` (4 pages)

| Page | Notes |
|------|-------|
| `BookReliableCab.tsx` | Has `og:image` but no `og:site_name` |
| `ReliableCabService.tsx` | Has `og:image` but no `og:site_name` |
| `DataDeletion.tsx` | Has `og:image` but no `og:site_name` |
| `BestPractices.tsx` | Has `og:site_name` but missing `og:image` and `twitter:image` |

### MEDIUM: Duplicate Geo Tags (4 pages)

`SEOHead.tsx` already injects `geo.region`, `geo.placename`, `geo.position`, `ICBM` globally. These pages duplicate them:

| Page | Notes |
|------|-------|
| `BookReliableCab.tsx` | Duplicate — same values as SEOHead |
| `ReliableCabService.tsx` | Duplicate — same values as SEOHead |
| `LocalityPage.tsx` | Override with locality-specific coords — **KEEP** (intentional) |
| `TNLocationPage.tsx` | Override with location-specific coords — **KEEP** (intentional) |

### LOW: Missing `twitter:image` only (1 page)

| Page | Notes |
|------|-------|
| `DataDeletion.tsx` | Has `twitter:card` and `twitter:title` but no `twitter:image` |

---

## Implementation Plan

### Step 1: Add missing OG/Twitter tags to 6 pages
Add `og:image`, `og:site_name`, `twitter:card`, `twitter:image` (and other missing OG tags) to:
- `Blog.tsx`
- `SriCity.tsx`
- `HotelComparison.tsx`
- `Sitemap.tsx`
- `TNLocationsIndex.tsx`
- `TravelGuide.tsx`

### Step 2: Add missing `og:site_name` and `twitter:image` to 3 pages
- `BookReliableCab.tsx` — add `og:site_name`
- `ReliableCabService.tsx` — add `og:site_name`
- `DataDeletion.tsx` — add `og:site_name`, `twitter:image`

### Step 3: Add missing `og:image`/`twitter:image` to BestPractices
- `BestPractices.tsx` — add `og:image`, `twitter:image`

### Step 4: Remove duplicate geo tags from 2 pages
- `BookReliableCab.tsx` — remove 4 duplicate geo meta tags
- `ReliableCabService.tsx` — remove 4 duplicate geo meta tags

(Keep locality/TN page overrides as they use location-specific coordinates)

---

## Files Changed
1. `src/pages/Blog.tsx` — add full OG + Twitter tags
2. `src/pages/SriCity.tsx` — add full OG + Twitter tags
3. `src/pages/HotelComparison.tsx` — add full OG + Twitter tags
4. `src/pages/Sitemap.tsx` — add `og:image`, `og:site_name`, `twitter:*`
5. `src/pages/TNLocationsIndex.tsx` — add `og:image`, `og:site_name`, `twitter:*`
6. `src/pages/TravelGuide.tsx` — add `og:image`, `og:site_name`, `twitter:image`
7. `src/pages/BookReliableCab.tsx` — add `og:site_name`, remove duplicate geo tags
8. `src/pages/ReliableCabService.tsx` — add `og:site_name`, remove duplicate geo tags
9. `src/pages/DataDeletion.tsx` — add `og:site_name`, `twitter:image`
10. `src/pages/BestPractices.tsx` — add `og:image`, `twitter:image`

