# Final Mobile LCP Hydration Patch — /sullurupeta and /travel-guide

Scope: only these two routes. No changes to /tariff, /sri-city, the Sri City spokes, RoutePageTemplate, LocalityPage, /gummidipoondi, /airport-transfers, analytics, pricing, booking, robots or sitemap.

## 1. /sullurupeta
- New `src/data/sullurupetaHero.ts` holding the existing React intro text, unchanged (577 chars). It is split into a lead part, the link label ("Chennai to Sullurupeta taxi route page") with its href, and a trailing sentence, so the link stays in React.
- `src/pages/Sullurupeta.tsx`: render the paragraph from the shared parts. The visible text, classes and link stay identical.
- `scripts/vite-plugin-prerender.mjs`: at build time, load the shared module (same pattern as `sriCityHero`). Set `STATIC_PAGE_META['/sullurupeta'].intro` to the full plain text and `heroStyle: 'sullurupeta'`.
- New `sullurupeta` intro style that matches the React layout: centered H1 at 1.875rem, max-width 48rem, justified, font size 1rem on mobile (`text-base`) and 1.125rem at 768px and up, muted color. Line height is set 1–2px taller than the React value so the prerendered block is equal to or slightly larger than the hydrated one.

## 2. /travel-guide
- New `src/data/travelGuideHero.ts` holding the exact current React intro (220 chars). This reuses the existing shared hero-data pattern.
- `src/pages/TravelGuide.tsx` renders the intro from that shared source. Visible text is unchanged.
- The prerender plugin loads it into `STATIC_PAGE_META['/travel-guide'].intro` with `heroStyle: 'travelGuide'`: `text-lg`, max-width 48rem, justified, line height slightly taller than React's.
- Add the `/travel-guide` modulepreload entry to the route map for consistency with the other fixed hubs.

## 3. Regression guards (new Check 45 in audit-p0-truth-sync.mjs)
- 45a: Sullurupeta.tsx imports `sullurupetaHero` and the prerender plugin injects it with `heroStyle 'sullurupeta'`.
- 45b: the same check for TravelGuide.tsx and `travelGuideHero`.
- 45c: in the built HTML, the `prerender-hero-intro` text for both routes is at least as long as the React plain text, and the `/sullurupeta` output no longer contains the old 387-char intro.
- 45d: the existing /tariff and /sri-city parity checks (41e) still pass.

## 4. Validation
- `node scripts/audit-p0-truth-sync.mjs`, `bun run test`, `bun run build`.
- Controlled Playwright traces at 393×851, 4x CPU throttle, 4G with 150ms round-trip time, on the built output: /sullurupeta, /travel-guide, /tariff, /sri-city, plus stability checks on /gummidipoondi and /airport-transfers. Record each LCP candidate's timestamp, element and area. Success means the final candidate is the early prerendered intro, with no later replacement after the page loads fully.

## Report
Files changed; before/after LCP for the two routes; regression traces; truth audit; tests; build. Code-level status is reported separately from live GSC/CrUX status, which only field data over the following ~28 days can confirm.
