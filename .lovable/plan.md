

# Fix Audit Report Recommendations

## Analysis Summary

After reviewing the actual page code against what the audit report checks, I found **3 categories of real issues** to fix:

### Issue 1: Duplicate Canonical Tags (16 pages)
`SEOHead.tsx` already injects a self-referencing `<link rel="canonical">` on every page. But 16 pages ALSO manually add their own canonical tag in `<Helmet>`, creating duplicates. This confuses crawlers.

**Affected pages**: TravelGuide, ReliableCabService, BestPractices, TermsConditions, SriCity, BookReliableCab, RefundPolicy, DataDeletion, DeliveryPolicy, PrivacyPolicy, Sitemap, HotelComparison, Blog, CancellationPolicy, and others.

**Fix**: Remove manual `<link rel="canonical">` from all pages that already use `<SEOHead>`.

### Issue 2: Report Generator Has Wrong Schema Mappings (false warnings)
The `staticPageSchemas` in `SystemReportGenerator.tsx` is WRONG for many pages, causing false "insufficient schema" warnings:

| Page | Report thinks | Actually has |
|------|-------------|-------------|
| hotelComparison | 2 types | 9+ (WebPage, BreadcrumbList, LocalBusiness, FAQPage, Hotel×5) |
| blog | 2 types | 8 (Blog, BlogPosting×3, LocalBusiness, Organization, WebPage, WebSite, BreadcrumbList) |
| travelGuide | 2 types | 10 (WebPage, WebSite, Organization, TouristDestination×2, BreadcrumbList, HowTo, FAQPage, Service, Article) |
| dataDeletion | 2 types | 5 (WebPage, BreadcrumbList, Organization, LocalBusiness, FAQPage) |
| bestPractices | 2 types | 5 (WebPage, LocalBusiness, HowTo, FAQPage, BreadcrumbList) |
| termsConditions | 2 types | 4 (WebPage, LocalBusiness, FAQPage, BreadcrumbList) |
| privacyPolicy | 2 types | 3 (WebPage, FAQPage, BreadcrumbList) |
| deliveryPolicy | 2 types | 3 (WebPage, FAQPage, BreadcrumbList) |
| locations | 3 types | 4 (WebPage, BreadcrumbList, ItemList, LocalBusiness) |

**Fix**: Update `staticPageSchemas` to match the actual schemas on each page.

### Issue 3: Pages Genuinely Missing Schema Types
After correcting the mapping, these pages still have <5 schema types and need real schema additions:

- **privacyPolicy** (3 types) → add LocalBusiness, Organization
- **deliveryPolicy** (3 types) → add LocalBusiness, Organization  
- **termsConditions** (4 types) → add Organization
- **sitemap** (3 types) → add Organization, LocalBusiness

**Fix**: Add missing schema types to each page's structured data.

## Files to Change

| File | Change |
|------|--------|
| `src/components/admin/SystemReportGenerator.tsx` | Update `staticPageSchemas` to match reality |
| `src/pages/PrivacyPolicy.tsx` | Add LocalBusiness + Organization schemas; remove duplicate canonical |
| `src/pages/DeliveryPolicy.tsx` | Add LocalBusiness + Organization schemas; remove duplicate canonical |
| `src/pages/TermsConditions.tsx` | Add Organization schema; remove duplicate canonical |
| `src/pages/Sitemap.tsx` | Add Organization + LocalBusiness schemas; remove duplicate canonical |
| `src/pages/TravelGuide.tsx` | Remove duplicate canonical |
| `src/pages/ReliableCabService.tsx` | Remove duplicate canonical |
| `src/pages/BestPractices.tsx` | Remove duplicate canonical |
| `src/pages/SriCity.tsx` | Remove duplicate canonical |
| `src/pages/BookReliableCab.tsx` | Remove duplicate canonical |
| `src/pages/RefundPolicy.tsx` | Remove duplicate canonical |
| `src/pages/DataDeletion.tsx` | Remove duplicate canonical |
| `src/pages/Blog.tsx` | Remove duplicate canonical (if present) |
| `src/pages/HotelComparison.tsx` | Remove duplicate canonical (if present) |
| `src/pages/CancellationPolicy.tsx` | Remove duplicate canonical (if present) |

## Safety

- Only removing duplicate `<link rel="canonical">` lines — SEOHead already handles this correctly
- Schema additions follow existing patterns (same NAP, same structure as other pages)
- No routing, component logic, or styling changes
- No impact on Core Web Vitals or page load

