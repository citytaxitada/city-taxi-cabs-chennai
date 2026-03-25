

# Comprehensive Website Audit Report

## Executive Summary
The site is well-architected for a React SPA with strong SEO foundations. Below are findings organized by priority, covering all aspects needed to rank on Google's first page.

---

## CRITICAL Issues (Must Fix)

### 1. Footer Not Lazy-Loaded on 17 Pages
**Pages like** AirportTransfers, BookReliableCab, DeliveryPolicy, DataDeletion, Locations, SriCity, RefundPolicy, TNLocationPage, TravelGuide, LocalityPage, PrivacyPolicy, TermsConditions, TNLocationsIndex, Sitemap, BestPractices, ReliableCabService, CancellationPolicy **eagerly import Footer**, increasing initial bundle size on every page. Only ~6 pages correctly use `lazy(() => import("@/components/Footer"))`.

**Fix**: Convert all 17 pages to lazy-load Footer with Suspense, matching the pattern used in Index.tsx, ServicesPage.tsx, and route pages.

### 2. Stale Freshness Signals in index.html
The `<meta name="date">` and `<meta name="last-modified">` in index.html are hardcoded to `2026-03-09`. These are static and will become stale. The `og:updated_time` is also hardcoded. Google uses these as freshness signals.

**Fix**: Either update these regularly via a CI/CD step or generate-sitemap function, or remove them from index.html (since SEOHead.tsx already sets dynamic freshness meta on every page via Helmet).

### 3. Missing `og:title` and `og:description` in index.html
Lines 87-90 of index.html duplicate the OG/Twitter tags that are already on lines 59-69. This causes duplicate meta tag issues when Helmet also injects them from Index.tsx.

**Fix**: Remove the duplicate OG/Twitter tags from lines 87-90 of index.html. Let Helmet handle page-specific meta from Index.tsx.

### 4. Favicon Sizes All Point to 512px Image
Lines 72-78: All favicon `<link>` tags reference `/city-cabs-logo-512.png` regardless of declared size (16x16, 32x32, 64x64). Browsers download a 512px image for a 16px favicon slot, wasting bandwidth and potentially causing rendering issues.

**Fix**: Generate properly sized favicons (16, 32, 64, 192px) and reference the correct files.

---

## HIGH Priority Issues

### 5. No Error Boundary
The app has no React Error Boundary. If any page component crashes, the entire app shows a blank screen. This hurts user experience and bounce rate (a Google ranking signal).

**Fix**: Add an ErrorBoundary component wrapping routes that shows a friendly error page with navigation links.

### 6. Missing `<main>` Landmark on Most Pages
Only Index.tsx wraps content in `<main>`. Other pages (About, Contact, Services, etc.) render directly without a `<main>` tag. This hurts accessibility scores (target: 95%+).

**Fix**: Add `<main>` wrapper to all page templates.

### 7. No Structured Data on Blog Page
The Blog page lacks JSON-LD schema (no BlogPosting, no Article markup). Blog content is a key ranking tool and needs proper structured data for rich results.

**Fix**: Add BlogPosting schema with author, datePublished, dateModified for each blog post.

### 8. Product Schema on Homepage May Cause Warnings
The homepage has a `Product` schema (line 280 of Index.tsx) for a taxi service. Google may flag this as misuse since cab booking is a Service, not a Product. The `review` reference `@id: "#review1"` doesn't resolve to any node in the graph.

**Fix**: Remove Product schema; the existing TaxiService, OfferCatalog, and LocalBusiness schemas already cover everything. Fix or remove the broken `@id` reference.

---

## MEDIUM Priority Issues

### 9. No `rel="noopener"` on Some External Links
The Google search link in Header.tsx (line 172) correctly uses `rel="noopener noreferrer"`, but verify all external links across the site follow this pattern.

### 10. Missing `width`/`height` on Some Images
Images without explicit `width`/`height` cause Cumulative Layout Shift (CLS). The HotelComparison and Blog pages have images that may lack dimensions.

### 11. No Prerendering / SSG Strategy
As a React SPA, content is invisible to crawlers that don't execute JavaScript. The `<noscript>` block helps but is a workaround. Consider:
- Adding `prerender.io` or similar dynamic rendering service
- Or migrating critical landing pages to a static generation approach

### 12. `react-helmet` vs `react-helmet-async`
The project uses `react-helmet` which is unmaintained. `react-helmet-async` is the recommended replacement and handles concurrent rendering better.

### 13. Internal Link Consistency
Some pages link to `/#home` or `/#booking` which are hash-based and don't create proper internal link signals for Google. These should be proper page URLs where possible.

### 14. Content Completion Gap
Only 116 of 352 TN locations are fully complete. Partially complete pages with thin content can trigger Google's "Helpful Content" penalties. Consider setting incomplete pages to `noindex` until content is generated.

**Fix**: Add a check in TNLocationPage.tsx to render `<meta name="robots" content="noindex">` if the location has no content/FAQs.

### 15. No Sitemap `<lastmod>` Updates
The static sitemap.xml has fixed dates. Dynamic sitemap generation exists but may not be deployed to the actual `/sitemap.xml` path. Verify the live sitemap reflects actual content changes.

---

## LOW Priority / Best Practices

### 16. Cookie Consent Deferred Load
CookieConsent loads after `requestIdleCallback`. If a user interacts with the site before it loads, cookies may be set without consent. Consider loading it earlier or blocking analytics until consent is given.

### 17. PWA navigateFallback Disabled
`navigateFallback: null` means the app doesn't work well offline. For SEO this is fine, but for user experience and Lighthouse PWA score, consider enabling it for the production build.

### 18. Multiple GA4 Tracking IDs
The site references 3 GA4 IDs (`G-D9J5PQYECS`, `G-3CNEFRGGR7`, `G-7RMK0VW792`) per memory. Only one is in index.html. Verify the others aren't loading redundantly from elsewhere.

### 19. TimestampBadge Has Empty `alt=""`
`src/components/TimestampBadge.tsx` line 28 has `alt=""` on an image. If the image conveys meaning, it needs descriptive alt text.

### 20. No Link to Locations Hub from Header
The header menu has Home, Services, Tariff, Tamil Nadu, Contact, and a Routes dropdown. But `Locations` (Chennai localities) is not in the header. This hub page is critical for local SEO but lacks top-level navigation visibility.

---

## What's Working Well

- **Schema depth**: 10+ structured data elements on key pages with nested AggregateRating
- **Code splitting**: Proper manual chunks in Vite config with lazy-loaded pages
- **Hreflang**: 21 regional variants via SEOHead.tsx + static fallbacks in index.html
- **Canonical URLs**: Self-referencing canonicals on all pages via SEOHead
- **NotFound page**: Proper `noindex` + `prerender-status-code=404`
- **PWA**: Service worker with runtime caching strategies
- **Noscript fallback**: 100+ links for crawler discovery
- **Critical CSS**: Inlined for fast FCP/LCP
- **Deferred analytics**: GA4 loads 3s after page load
- **Geo targeting**: Full geo meta tags for local SEO
- **NAP consistency**: Centralized via `companyNAP` in seoConfig.ts

---

## Recommended Implementation Order

| Priority | Item | Impact |
|----------|------|--------|
| 1 | Lazy-load Footer on 17 pages | Performance / Core Web Vitals |
| 2 | Remove duplicate OG tags from index.html | SEO correctness |
| 3 | Fix favicon sizes | Performance / Best Practices |
| 4 | Add ErrorBoundary | UX / Bounce Rate |
| 5 | Add `<main>` landmark to all pages | Accessibility score |
| 6 | Noindex thin TN location pages | Helpful Content compliance |
| 7 | Remove Product schema from homepage | Rich Results correctness |
| 8 | Add BlogPosting schema | Blog rich results |
| 9 | Update freshness signals automation | Freshness signals |
| 10 | Add Locations to header nav | Internal linking / Local SEO |

### Technical Details
- Footer lazy-load: Replace `import Footer from '@/components/Footer'` with `const Footer = lazy(() => import('@/components/Footer'))` and wrap in `<Suspense>` on all 17 affected pages
- Favicon: Generate 16x16, 32x32, 64x64 PNG versions from the 512px source
- ErrorBoundary: Create `src/components/ErrorBoundary.tsx` with `componentDidCatch`, wrap `<Routes>` in App.tsx
- Main landmark: Add `<main className="flex-1">` wrapper in each page template
- Thin content guard: In TNLocationPage.tsx, if no content records exist, add `<meta name="robots" content="noindex, follow" />` via Helmet

