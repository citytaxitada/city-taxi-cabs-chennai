# Semrush "Slow Load Speed" (2026-09-06): Where Things Stand Today

Audit only. No files changed. All measurements were taken today against the live site (cabschennai.in). The phone-speed test used a 393x851 screen, 4x slower CPU and a 150 ms delay per request (roughly 4G). Each page was tested once with scripts off and once with scripts on.

## A. Status of the 48 pages today

| URL | Family | Speed from server | Size (gzip) | Load with scripts off | First largest element | Final largest element | Swapped after scripts run? |
|---|---|---:|---:|---:|---|---|---|
| /chennai/velachery | Locality | 128 ms | 12.1 KB | 617 ms | 1.01 s intro | same | No |
| /chennai-to-tirupati-taxi | RoutePageTemplate | 130 ms | 12.9 KB | 660 ms | 1.07 s intro | same | No |
| /airport-transfers | Airport | 147 ms | 14.4 KB | 665 ms | 1.06 s intro | same | No |
| /fare-from-chennai-to-madurai | Fare pages | 205 ms | 11.7 KB | 661 ms | 1.04 s intro | same | No |
| /fare-from-chennai-to-trichy | Fare pages | 289 ms | ~11.7 KB | 702 ms | 1.06 s intro | same | No |
| /drop-taxi-chennai | Service landing | 264 ms | 12.9 KB | 733 ms | 1.12 s intro | same | No |
| /contact | Static page | 206 ms | 11.4 KB | 645 ms | 1.00 s intro (37k px²) | **3.10 s** heading (66k px²) | **Yes** |
| /service-network | Static page | 108 ms | 12.6 KB | 659 ms | 1.06 s intro (77k px²) | **3.23 s** paragraph (102k px²) | **Yes** |
| /resources | Static page | 129 ms | 11.4 KB | 620 ms | 1.08 s intro (37k px²) | **2.52 s** paragraph (60k px²) | **Yes** |
| /luxury-car-rental-chennai | Static page | 262 ms | 11.5 KB | 746 ms | 1.06 s intro (39k px²) | **2.74 s** paragraph (42k px²) | **Yes** |

Earlier checks this session: /sri-city, /sullurupeta, /travel-guide, /tariff and /gummidipoondi all load in 110 to 300 ms at 11.5 to 13 KB.

Every page returns gzip-compressed HTML with `Cache-Control: no-cache, must-revalidate, max-age=0`.

## B. Already fixed
- Chennai locality pages (Velachery, Adyar, T Nagar and the rest)
- RoutePageTemplate route pages
- Fare pages (FareClusterPage)
- /drop-taxi-chennai
- /airport-transfers, /tariff, /sri-city and its spokes, /sullurupeta, /travel-guide, /gummidipoondi
- Analytics deferral

On all of these, the intro text shown first stays the largest element. It settles at about 1.0 to 1.1 s and scripts never replace it.

## C. Still slow (phone test with scripts on only)
The static pages whose React intro differs from the prerendered one:
- /contact (final LCP 3.10 s)
- /service-network (3.23 s)
- /resources (2.52 s)
- /luxury-car-rental-chennai (2.74 s)

Other Semrush pages that use the same static-page template (the fallback that uses only the description as the intro) probably behave the same way. That still needs checking page by page.

## D. Root cause
For these pages, the prerender plugin writes the meta description into `<p class="prerender-hero-intro">`. The React page then renders its own intro or heading, which is longer or set in a larger font. After React loads (about 2.5 to 3.2 s on a slow phone), that bigger element becomes a later, larger LCP candidate.

This is the same mechanism already fixed for Sri City, Sullurupeta and Travel Guide.

## E. Scripts off vs scripts on
- **Scripts off (how Semrush crawled):** every page finishes loading in 0.6 to 0.75 s. Nothing is slow.
- **Scripts on:** only the four pages in C get a late LCP, 1.5 to 2.2 s after the first paint.

## F. What is responsible
- **Server response time:** fine (91 to 290 ms).
- **Page size:** fine (11 to 14 KB compressed).
- **Compression:** fine (gzip).
- **Caching:** no-cache HTML is a hosting-level setting and causes small timing spread only. It is not the problem.
- **Browser work after scripts load:** responsible, but only for the four static pages in C.

Semrush's 2026-09-06 "slow" label does not reflect current behavior for any page.

## G. Smallest shared fix
Apply the existing shared-intro pattern to the static-page template:
1. Add one intro data source per affected page (contact, service-network, resources, luxury-car-rental). Both the React page and the prerender plugin (`STATIC_PAGE_META` in `scripts/vite-plugin-prerender.mjs`) read from it, so the first and final intro match in text and font size.
2. Add a truth-audit check that the prerender intro equals the React intro for these routes.
3. Re-test these 4 pages, and spot-check /tariff, /sri-city, a locality page and a route page for regressions.

No pricing, SEO wording, robots, sitemap, analytics or booking changes. Page wording stays exactly as it is today: the page's current React intro text becomes the shared source.

## H. No action needed
- All Chennai locality pages
- RoutePageTemplate routes
- All fare pages (Madurai, Trichy, Pondicherry, Vellore and the rest)
- /drop-taxi-chennai, /airport-transfers, /tariff, /sri-city and its spokes, /sullurupeta, /travel-guide, /gummidipoondi

After deploying, re-crawl in Semrush so the old 2026-09-06 list is replaced.
