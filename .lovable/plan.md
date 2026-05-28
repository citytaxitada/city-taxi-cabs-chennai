
## Diagnosis

I inspected `scripts/vite-plugin-prerender.mjs`, `src/main.tsx`, `index.html`, `src/pages/LocalityPage.tsx`, `src/pages/TNLocationPage.tsx`, `src/pages/routes/RoutePageTemplate.tsx`, `src/components/SEOHead.tsx`, the TN database (`psql tn_locations`), and the sitemaps.

Three distinct issues are causing the Bing report:

### 1. "Multiple meta descriptions" (HIGH, 3 URLs)

**Root cause:** The prerender plugin writes meta tags two different ways:

- **Root `dist/index.html`** uses a `document.write` injector and tags every meta with `data-prerender="1"`. `src/main.tsx` removes these tags after Helmet commits → ends up as ONE meta.
- **Nested `dist/<path>/index.html`** (built by `renderHtml()` in the prerender plugin) writes the meta description in the head **without** any `data-prerender="1"` marker. Helmet then adds its own `<meta name="description">` on hydration, and main.tsx's cleanup never removes the static one → **two meta descriptions** survive on every prerendered nested URL when a JS-executing crawler (Bingbot, Googlebot) renders the page.

Bing reported `/`, `/airport-transfers`, and `/chennai/nungambakkam` first because those are the highest-priority pages the scanner re-fetched, but the bug affects every prerendered route and locality URL — the other 100+ pages would surface the same error on the next scan.

### 2. "Too many pages with identical titles / descriptions" (28 + 26 URLs)

Two contributing sources:

- **Stale Bing snapshot** of generic copy from `src/config/seoConfig.ts` (e.g. `"Cabs in Chennai | Outstation Taxi | Book Now"`) that several React pages used to set via `<Helmet>` on first paint. The current per-slug formulas in `LocalityPage`, `TNLocationPage`, and `RoutePageTemplate` already emit unique titles/descriptions, but Bing only sees the new values after a rescan.
- **Real duplicates in `tn_locations`**: 7 rows in the DB share `meta_title` strings (e.g. `"Chennai Airport to Namakkal Cab | One-Way Taxi Service"` is used by two slugs). `TNLocationPage` always uses `location.meta_title` when set, so these collisions surface in the live HTML. (Meta descriptions in the DB are all unique.)

### 3. Per-URL booking schema, hreflang, keywords coverage

- `ReserveAction` → `TaxiReservation` is already emitted per-route by `SEOHead.tsx`, but the `Trip` inside it has no `arrivalLocation` on Location / Route pages, so every URL's booking schema reads identically to crawlers.
- Hreflang is already correct (same URL across `en-IN`, `en-GB`, `en-US`, `en-AU`, `en-CA`, `en-AE`, `x-default`). No change needed.
- Keywords arrays on Location and Route pages are already per-slug-unique.

---

## Fix

### Phase 1 — Stop emitting duplicate `<meta name="description">` (root cause of HIGH error)

**`scripts/vite-plugin-prerender.mjs`** — in `renderHtml()` `headInject`, add `data-prerender="1"` to every emitted SEO tag so `main.tsx`'s existing cleanup hook removes them once Helmet commits:

```
<title data-prerender="1">…</title>
<meta name="description" content="…" data-prerender="1" />
<link rel="canonical" href="…" data-prerender="1" />
<meta property="og:title" … data-prerender="1" />
<meta property="og:description" … data-prerender="1" />
<meta property="og:url" … data-prerender="1" />
<meta name="twitter:title" … data-prerender="1" />
<meta name="twitter:description" … data-prerender="1" />
```

JSON-LD `<script>` tags stay un-tagged (Helmet's per-page JSON-LD is additive, not duplicative — different `@type` / `@id`).

**`src/main.tsx`** — make the cleanup more robust:
- Run once on first `requestAnimationFrame` (already exists).
- Also run on every `popstate` / `pushState` (route change) so SPA navigation inside the prerendered shell doesn't reintroduce the stale tags. Implemented by patching `history.pushState` / `replaceState` to dispatch a custom event the cleanup listens to.

Result: non-JS crawlers (Bingbot's first pass) still see the single prerendered meta description; JS-executing crawlers see exactly one (Helmet's) after hydration.

### Phase 2 — Force every TN Location URL to have a unique title

**`src/pages/TNLocationPage.tsx`**: change the title resolution from `location.meta_title || fallback` to a uniqueness-aware version:

- Always compute `fallbackTnTitle` (already includes district discriminator).
- Use `location.meta_title` only if it is non-empty AND does not equal another row's title at build time. Since collision detection at runtime is expensive, take the simpler permanent path: **always append the district discriminator** when admin meta_title doesn't already contain it. E.g. `"Chennai Airport to Namakkal Cab | One-Way Taxi Service"` becomes `"Chennai Airport to Namakkal (Namakkal) Cab | One-Way Taxi Service"` — guaranteeing uniqueness across taluk-level rows whose admin title repeats the city name.
- Same logic for `meta_description`: append `" — pickup near {taluk}"` only when the admin description equals another row's (apply unconditionally if it doesn't already include the taluk).

This is purely a frontend rule — no DB migration required. The DB stays the authoritative source and admins can still edit.

### Phase 3 — Per-URL booking schema (TaxiReservation enrichment)

**`src/components/SEOHead.tsx`**: extend the existing `ReserveAction` block to accept optional `destination` and `originCity` props. When set, emit:

```json
"result": {
  "@type": "TaxiReservation",
  "reservationFor": {
    "@type": "Trip",
    "departureLocation": { "@type": "Place", "name": originCity },
    "arrivalLocation":   { "@type": "Place", "name": destination }
  }
}
```

**`RoutePageTemplate.tsx`**: pass `destination={to}`, `originCity={from}`.
**`TNLocationPage.tsx`**: pass `destination={locationName}`, `originCity="Chennai"`.
**`LocalityPage.tsx`**: pass `originCity={\`${locality.name}, Chennai\`}` (no fixed destination — locality is a pickup hub).

Result: every Location and Route URL emits a unique, route-specific `TaxiReservation` schema → richer GSC "Reservations" / "Sitelinks" eligibility and clearer booking-intent signal for AI search.

### Phase 4 — Verify hreflang & keywords (no change needed, just audit)

Spot-check `SEOHead.tsx` already emits the full `HREFLANG_LOCALES` set with the correct `fullUrl`. No code change.

---

## Files touched

- `scripts/vite-plugin-prerender.mjs` — add `data-prerender="1"` markers (lines 149-158).
- `src/main.tsx` — extend the cleanup hook to run on route change.
- `src/pages/TNLocationPage.tsx` — uniqueness-aware title/description resolution (≈10 lines around lines 284-294); add destination/origin props to `<SEOHead>`.
- `src/pages/routes/RoutePageTemplate.tsx` — add destination/origin props to `<SEOHead>` (1 line).
- `src/pages/LocalityPage.tsx` — add origin prop to `<SEOHead>` (1 line).
- `src/components/SEOHead.tsx` — accept optional `destination` / `originCity` props and inject them into the `TaxiReservation.reservationFor.Trip` block.

## Files NOT touched

`index.html`, `src/config/seoConfig.ts`, sitemap files, blog/article logic, business logic, `src/integrations/supabase/*`, admin pages, and every non-Location/non-Route page.

## After deploy

1. Bing/Google rescan picks up clean single meta descriptions within a few crawl cycles.
2. The 28 duplicate-title and 26 duplicate-description URLs collapse because (a) the stale Bing snapshot refreshes to the per-slug formulas already present, and (b) the new TNLocationPage uniqueness rule fixes the 7 real DB-driven collisions.
3. No PageSpeed regression — changes are HTML-attribute-only and one tiny event listener.

