# Semrush "Slow Load Speed" (2026-09-06) — Current-State Audit

Audit only. No files changed. Measured today from the live site (cabschennai.in, mobile user agent, gzip/br accepted) and the current build output.

## A. Status of the 48 Semrush pages today
All 18 pages I measured, covering every template family, returned 200 with gzip and a static HTML size of 11–14 KB compressed (46–52 KB raw). TTFB ranged from 110 ms to 715 ms. None of them is slow at the HTML/TTFB level today. Semrush measures raw HTML download time with JS turned off, so it never saw the React/LCP work at all.

| URL | TTFB | Gzip size |
|---|---:|---:|
| /airport-transfers | 301 ms | 14.4 KB |
| /sullurupeta | 214 ms | 12.6 KB |
| /travel-guide | 110 ms | 11.5 KB |
| /sri-city | 161 ms | 12.9 KB |
| /drop-taxi-chennai | 715 ms (one sample) | 12.9 KB |
| /contact | 258 ms | 11.4 KB |
| /fare-from-chennai-to-madurai | 553 ms (one sample) | 11.7 KB |
| /fare-from-chennai-to-pondicherry | 282 ms | 11.7 KB |
| /luxury-car-rental-chennai | 115 ms | 11.5 KB |
| /resources | 231 ms | 11.4 KB |
| /service-network | 156 ms | 12.6 KB |
| /chennai/velachery, /adyar, /t-nagar | 243–299 ms | 12.1–12.2 KB |
| /chennai-to-tirupati-taxi (RoutePageTemplate) | 319 ms | 12.9 KB |
| /tariff, /gummidipoondi | 131 / 207 ms | 11.6 / 12.9 KB |

## B. Already fixed
/tariff, /sri-city and its spokes, /sullurupeta, /travel-guide, /gummidipoondi, /airport-transfers, RoutePageTemplate routes, LocalityPage (Chennai localities), and the sitewide analytics deferral. Controlled mobile traces confirmed these in earlier turns.

## C. Still actually slow
No family is confirmed slow at the static HTML level. The only outliers were single TTFB samples: /drop-taxi-chennai (715 ms) and /fare-from-chennai-to-madurai (553 ms). These look like cache-miss or edge variance, because the same template family's other pages respond in about 280 ms.

Not yet traced with JS turned on:
- Service pages: /drop-taxi-chennai, /luxury-car-rental-chennai
- Fare-cluster pages: FareClusterPage
- /contact, /resources, /service-network

These may still have the "hydrated intro becomes a bigger LCP" pattern.

## D. Root cause of the old Semrush flags
Semrush crawled before the prerender/LCP fixes, and its "load speed" is download-time based. The pages are no longer oversized.

Every HTML response is sent with `Cache-Control: no-cache, must-revalidate, max-age=0` and no CDN cache-hit header. Every crawl therefore goes back to the origin, which explains the TTFB spread. This is a hosting-level behavior.

## E. Static HTML vs JS-enabled
- **Static HTML:** every page ships a prerendered H1 and hero intro (1 H1, 1 intro block each). A non-JS crawler therefore gets full content quickly.
- **JS enabled:** LCP depends on whether the React intro matches the prerendered intro.
  - Matched (fixed) for the families in B.
  - Unverified for the untraced families in C.

## F. Responsible factor
- **HTML size:** OK. Largest page is 14 KB gzip; the p95 budget passes.
- **Compression:** OK (gzip everywhere).
- **TTFB:** mostly OK. Occasional origin variance from the no-cache policy, which can't be controlled in project code.
- **Client execution:** the only possible remaining factor, limited to untraced families.

## G. Smallest possible build scope (conditional)
1. First run controlled mobile traces (JS on) for one representative each:
   - /drop-taxi-chennai
   - /fare-from-chennai-to-madurai
   - /contact
   - /service-network
2. Only for a family whose hydrated intro produces a larger later LCP: apply the same shared-intro pattern used for Sullurupeta and Travel Guide. That means one data file per template, read by both the page and the prerender plugin, plus a guard in the truth audit.
3. No pricing, SEO text, robots, sitemap, analytics or booking changes.

## H. No action needed
All Chennai locality pages, RoutePageTemplate routes, /tariff, /sri-city and spokes, /sullurupeta, /travel-guide, /gummidipoondi, /airport-transfers, /luxury-car-rental-chennai, /resources, and /fare-from-chennai-to-pondicherry, as far as static HTML/TTFB goes.

Re-crawl in Semrush with the current build before acting on the 2026-09-06 list.
