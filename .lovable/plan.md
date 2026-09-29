# Generic static-page fallback: LCP audit (live site, 2026-09-29)

Audit only. No code was changed. The test used a 393x851 screen, a 4x slower CPU and 4G with a 150 ms delay per request. Each page was loaded on cabschennai.in once with scripts off and once with scripts on.

## 1. Results

| Page | Server | Load, scripts off | First largest element | Final largest element | Swap after scripts run? | Class |
|---|---:|---:|---|---|---|---|
| /services | 434 ms | 618 ms | 1.00 s intro, 37,908 px² | **2.94 s** React intro, 57,630 px² (+52%) | Yes | STILL AFFECTED |
| /routes | 259 ms | 573 ms | 1.08 s intro, 47,600 px² | **3.32 s** React paragraph, 138,263 px² (+190%) | Yes | STILL AFFECTED |
| /locations | 179 ms | 606 ms | 1.02 s intro, 38,664 px² | **2.34 s** React intro, 47,736 px² (+23%) | Yes | STILL AFFECTED |
| /cab-booking-chennai | 179 ms | 633 ms | 0.98 s intro, 43,928 px² | **2.26 s** React intro, 121,940 px² (+220%) | Yes | STILL AFFECTED |
| /round-trip-taxi-chennai | 2,194 ms (one-off slow server reply) | 2,236 ms | 2.45 s intro, 43,928 px² | same | No, but it uses the same fallback (see below) | SAFE in this run, at risk |
| /tariff (control) | 117 ms | 641 ms | 1.15 s intro, 68,352 px² | same | No | FIXED |

- **Prerender source:** for all five pages, the intro comes from the `STATIC_PAGE_META` description in `scripts/vite-plugin-prerender.mjs`. That is the generic fallback: no shared intro and no matching font style.
- **React components:** ServicesPage.tsx, Routes page, Locations.tsx, the Cab Booking page and RoundTripTaxiChennai.tsx. Each one renders its own longer intro that differs from the fallback intro.
- **Round-trip page:** the server was slow on this run, so the page only painted at 2.45 s. The React intro may have been below the viewport or not yet loaded within the 7 s test window. One run cannot rule the problem out.

## 2. Is the generic fallback still a problem?
Yes. 4 of the 5 sample pages get a later, larger largest element 1.3 to 2.2 s after first paint. This is the same cause already fixed on /contact, /sri-city and the other fixed pages.

## 3. How many more pages need the fix
`STATIC_PAGE_META` has 43 page entries, and 31 of them still use the description-only fallback. So about **31 pages** may need the fix, including the 5 above. The sample suggests most of them are affected. Each page is confirmed only once it is traced.

## 4. Smallest possible fix (only if you approve a build)
1. Change the prerender plugin once. For every fallback page, take the intro text and style from the same shared source the React page uses (extend `src/data/staticPageHeroes.ts`). The wording stays each page's current React text.
2. Point each affected React page at that shared source. This changes where the text comes from, not what it says.
3. Add one truth-audit check that fails whenever a `STATIC_PAGE_META` page has a prerender intro that differs from its React intro.
4. Re-trace the 5 pages above plus /tariff, /contact, a locality page and a route page.

No changes to pricing, SEO wording, robots, sitemaps, analytics or booking.

## 5. Already-fixed page groups: no change needed
/tariff was re-checked today and stays stable. These groups need no action: /contact, /service-network, /resources, /luxury-car-rental-chennai, /sri-city and its spokes, /sullurupeta, /travel-guide, /gummidipoondi, /airport-transfers, /drop-taxi-chennai, Chennai locality pages, RoutePageTemplate routes and fare pages.
