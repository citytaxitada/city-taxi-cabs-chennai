## Goals

1. **Restore PageSpeed** Mobile score from 71 → 95+ (was 97).
2. **Add booking-intent structured data** (`ReserveAction` + `TaxiReservation` template) so Google understands the homepage is a transactional booking surface — additive only, existing 6 schemas (WebPage, LocalBusiness, GeoShape, BreadcrumbList, ItemList, OfferCatalog) stay untouched.

---

## Part A — PageSpeed regression (97 → 71)

PageSpeed report root causes (in priority order):

| # | Issue | Evidence | Fix |
|---|---|---|---|
| 1 | **LCP element render delay = 2,370 ms** (94% of LCP) | Hero H1 waits for React hydration | Inline the hero H1 + sub-headline as static HTML in `index.html` shell so it paints with the first byte (LCP element = static text, not a hydrated component) |
| 2 | **Render-blocking CSS 17.8 KiB / 160 ms** | `/assets/index-i6-F9GkG.css` blocks first paint | Add `media="print" onload="this.media='all'"` async-CSS pattern with `<noscript>` fallback; keep critical CSS already inlined |
| 3 | **Workbox-window in critical chain (1,505 ms)** | PWA registration loads on initial navigation | Defer SW registration to `window.load` + `requestIdleCallback` in `src/main.tsx` (currently runs during boot) |
| 4 | **Unused JS 267 KiB** — GTM 183 KiB, supabase 33 KiB, ui-core 22 KiB, index 29 KiB | GTM/GA load eagerly | Delay `gtag.js` injection until first user interaction OR 3s idle (whichever comes first); lazy-import `@/integrations/supabase/client` only inside booking/admin entry points instead of top-level |
| 5 | **DOM 1,769 elements, depth 17** | Homepage renders all sections eagerly | `React.lazy` for below-the-fold sections: `PopularRoutes`, `TamilNaduDistrictHubs`, `ServiceCoverage`, `FAQ`, `AboutSection` — wrapped in a single Suspense with min-height skeletons (no CLS) |
| 6 | **Missing cache lifetime on `/city-cabs-logo-64.webp` and HTML** | Lovable hosting default | Cannot set headers (Lovable static hosting limitation per memory). Skip — out of scope. |
| 7 | **6 long main-thread tasks** | GTM 402 ms + react-vendor 95 ms | Fixed automatically by items 3 + 4 above |

Expected score after fixes: **94–98** mobile (matches the original 97 baseline).

---

## Part B — Booking schema (the real question)

### Is it important?

**Yes — but with caveats.** Google does not currently show a "Book a Taxi" rich result for the `TaxiReservation` / `ReserveAction` schema (no public rich-result type exists for taxi booking, unlike hotel/restaurant). However:

- It is the **canonical signal** that this page is a transactional booking surface.
- It feeds **AI search** (Gemini, ChatGPT, Perplexity, Google AI Overviews) which increasingly rely on structured data to recommend "book a cab" answers.
- It strengthens the existing `TaxiService` + `OfferCatalog` semantics with a clear `potentialAction`.
- It is a prerequisite if Google ever launches a Taxi rich result (already shipped for Hotels & Restaurants).

So: **worth adding, zero risk, additive only**. Don't oversell it as "instant rankings" — it's a long-term AEO/AI-search asset.

### What to add (additive — no existing schema touched)

Inject one new `<script type="application/ld+json">` block into the existing graph in `index.html` and a per-route template in `src/components/SEOHead.tsx`:

```json
{
  "@context": "https://schema.org",
  "@type": "TaxiReservation",
  "reservationStatus": "https://schema.org/ReservationPending",
  "provider": { "@id": "https://cabschennai.in/#localbusiness" },
  "potentialAction": {
    "@type": "ReserveAction",
    "name": "Book a Cab",
    "target": {
      "@type": "EntryPoint",
      "urlTemplate": "https://cabschennai.in/#booking",
      "actionPlatform": [
        "https://schema.org/DesktopWebPlatform",
        "https://schema.org/MobileWebPlatform"
      ],
      "inLanguage": "en-IN"
    },
    "result": {
      "@type": "TaxiReservation",
      "reservationFor": {
        "@type": "TaxiTrip",
        "departureLocation": { "@type": "Place", "name": "Chennai, Tamil Nadu, India" },
        "provider": { "@id": "https://cabschennai.in/#localbusiness" }
      }
    }
  }
}
```

Plus on existing `TaxiService` node in `src/pages/Index.tsx`, add a `potentialAction` pointer to the same `ReserveAction` (linked via `@id`) so the graph cross-references cleanly. This is a 1-line addition, not a rewrite.

Route pages (`/chennai-to-bangalore-taxi` etc.) get a per-route variant via `SEOHead.tsx` where `departureLocation` = Chennai and `arrivalLocation` = the route destination — so every route page also signals "bookable trip to X".

### Validation

After ship, the schema validator should detect **7 items** (6 existing + 1 `TaxiReservation` with nested `ReserveAction`). 0 errors / 0 warnings expected.

---

## Files to change

| File | Change |
|---|---|
| `index.html` | Inline static hero H1 + sub-headline (Part A.1); async-load main CSS (A.2); add `TaxiReservation` + `ReserveAction` JSON-LD block (B) |
| `src/main.tsx` | Defer SW registration to `load` + `requestIdleCallback` (A.3) |
| `src/pages/Index.tsx` | Add `React.lazy` + Suspense for 5 below-the-fold sections (A.5); add `potentialAction` reference on existing TaxiService node (B) |
| `src/components/SEOHead.tsx` | Inject per-route `TaxiReservation`/`ReserveAction` for route pages with proper `departureLocation`/`arrivalLocation` (B) |
| `scripts/vite-plugin-prerender.mjs` | GTM lazy-load: replace inline gtag bootstrap with interaction/idle trigger (A.4) — only the GTM init snippet, not the prerender logic |

**Not touched:** existing 6 schemas, sitemaps, blog system, route pages prerender content, design tokens, any business logic.

---

## Risks & guardrails

- **Hero H1 inline copy must match** what React renders post-hydration, or React will throw a hydration mismatch warning. Will read `src/components/Hero.tsx` first and copy the exact text.
- **Lazy-loaded sections must reserve height** (CSS `min-height`) to prevent CLS regression — per project memory `mem://technical/seo-indexing/performance-cls-prevention` (300px min on iframes; same principle here).
- **GTM delay** means GA pageview fires ~2–3 s later. Acceptable for SEO; conversion tracking unaffected because booking events fire on user interaction (already post-load).
- **`@id` cross-references** in JSON-LD must match exactly between the LocalBusiness node (in `index.html`) and the new TaxiReservation block.

Reply **continue / approve** and I'll implement.
