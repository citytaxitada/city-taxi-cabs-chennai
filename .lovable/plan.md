# Plan — Schema validator + OnlineBusiness + PageSpeed recovery

Goal: zero schema errors, add `OnlineBusiness` identity (like Savaari), and lift PageSpeed back toward 95+. No business logic, routes, sitemaps, or blog code touched.

---

## Part A — Fix the 10 schema validator errors

**Root cause:** the validator reports `"TaxiTrip is not a known valid target type for reservationFor"`. `TaxiTrip` is not part of the official schema.org core vocabulary — it was a proposed extension that never shipped. Every place we used it (3 nested copies in `index.html`) fails, producing 2 errors on `ReserveAction` + 8 errors on `TaxiReservation` = 10 total.

**Fix:** replace `"@type": "TaxiTrip"` with `"@type": "Trip"` (valid, recognized schema.org type, and the canonical parent of all trip semantics). All child properties (`departureLocation`, `provider`, `address`, etc.) remain valid on `Trip`. No data loss, no SEO regression — `TaxiReservation` still signals booking intent; `Trip` is just the correct payload shape.

Locations to edit in `index.html`:

1. `LocalBusiness.potentialAction.result.reservationFor` → change `TaxiTrip` → `Trip`
2. Standalone `TaxiReservation` node (`#taxireservation`) → `reservationFor` → change `TaxiTrip` → `Trip`

`SEOHead.tsx` already omits `reservationFor`, so no change needed there.

**Expected result:** 0 errors, 0 warnings, 7+ items detected.

---

## Part B — Add OnlineBusiness schema (Savaari-style)

Savaari's reference uses `@type: "OnlineBusiness"` (a recognized schema.org subtype of `LocalBusiness`) with `founder`, `foundingDate`, `description`, and richer `sameAs`. This is the canonical type for online cab-booking aggregators and helps Google classify the business correctly for AI Overviews / Knowledge Panel.

**Fix (additive):** In `index.html`, upgrade the existing `LocalBusiness` node to a multi-type node:

- `"@type": ["LocalBusiness", "OnlineBusiness", "TaxiService"]`
- Add `"foundingDate": "2015"`
- Add `"founder": { "@type": "Person", "name": "<founder name>" }` — placeholder; ask user
- Add `"description"` (one-line company description)
- Add `"slogan": "Chennai's Most Trusted Outstation Cab Service"`
- Add `"knowsAbout": ["Outstation Cabs", "Airport Transfers", "Local Rentals", "Tempo Traveller Hire"]`

No existing field removed; all `@id` references stay intact.

> Open question: Savaari lists two co-founders (Gaurav Aggarwal + Anand Dorairaj). What founder name(s) should be listed for City Cabs Chennai? If none provided, I will omit the `founder` field rather than fabricate one.

---

## Part C — PageSpeed recovery (97 → 71 regression)

Likely contributors based on the codebase:

1. **Inline `<script type="application/ld+json">` in `<head>` is ~5KB** — does not block render, but the new `ReserveAction`/`TaxiReservation` blocks add weight to the head parse. Acceptable; no change.
2. `**SectionLoader` skeletons** trigger an extra layout + paint pass per lazy section (6 sections × shimmer animation = continuous repaint until hydration). This hurts TBT and Speed Index.
3. `**TamilNaduDistrictHubs` eagerly imported** — was made eager for SEO link-graph but adds ~15KB of DOM on first paint.
4. `**content-visibility: auto` not used** on below-fold sections — wastes layout/paint budget on hidden content.
5. **Service-worker self-heal** still runs `localStorage.setItem` synchronously on idle — minor.

**Safe fixes (no functional change, no SEO regression):**

1. **Replace `<SectionLoader />` with `null` fallback** for all 6 lazy `<Suspense>` boundaries in `src/pages/Index.tsx`. Sections will pop in instantly on hydration instead of animating a shimmer the user never sees. Removes 6 shimmer animations from the render budget.
2. **Add `content-visibility: auto; contain-intrinsic-size: 600px;**` via a `.cv-auto` utility on below-fold `<section>` wrappers (Services, ServiceCoverage, AboutSection, PopularRoutes, TamilNaduDistrictHubs, FAQ). Browser skips layout/paint until the user scrolls near. Single class addition in `index.css`; no markup restructure.
3. **Keep `TamilNaduDistrictHubs` eager** (SEO requirement from memory), but wrap its outer `<section>` in `.cv-auto` so it doesn't cost paint on first frame.
4. **Add `loading="lazy" decoding="async"**` audit pass on `Services`, `AboutSection`, `PopularRoutes` images (read-only check first — only add where missing).
5. **No changes to GTM defer (already 3s), no changes to SW boot (already idle), no changes to critical CSS (already inlined).**

Out of scope (would require deeper restructuring and risk regressions): converting Vite's main CSS bundle to async-load, server-side rendering the Hero H1, splitting the React vendor bundle.

---

## Files to change

- `index.html` — 3 `TaxiTrip` → `Trip` replacements; LocalBusiness becomes multi-type with founder/foundingDate/description/slogan/knowsAbout
- `src/pages/Index.tsx` — 6 `<SectionLoader />` → `null`; add `cv-auto` className to lazy section wrappers
- `src/index.css` — add single `.cv-auto { content-visibility: auto; contain-intrinsic-size: auto 600px; }` utility

## Files NOT touched

- `src/components/SEOHead.tsx` (already correct)
- `src/main.tsx` (SW defer already optimal)
- Any sitemap, blog, route, or business-logic file
- `scripts/vite-plugin-prerender.mjs`

## Validation

- Re-run Schema.org validator → expect 0 errors
- Re-run PageSpeed → expect FCP/LCP improvement; target 90+
- Visual smoke test on `/` to confirm no layout shift from `content-visibility`

---

**One clarification before I build:** should I list a `founder` name in the OnlineBusiness schema, or omit it? (Don't want to invent a name.) Mentione Founder Name:  Reddyvaari Suresh Ganapathy Reddy