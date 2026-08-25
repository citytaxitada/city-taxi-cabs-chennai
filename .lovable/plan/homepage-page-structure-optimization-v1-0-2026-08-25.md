# Homepage Page-Structure Optimization v1.0

Semantic heading-level changes only, on the homepage. No content, links, metadata, JSON-LD, pricing, styling or runtime changes.

## Verified current heading tree (measured from the homepage components)

```text
index.html  <noscript> H2  City Cabs Chennai — Outstation, Airport & One-Way Drop Taxi   (appears before the H1 in raw HTML)
index.html  H1  Cabs in Chennai — Outstation & Airport Drop Taxi Service   (static hero, LCP element)

H1  Cabs in Chennai — Outstation & Airport Drop Taxi Service          Hero.tsx
H2  Book Your Cab Now                                                 HeroBookingPanel.tsx
H2  Professional Cab Services in Chennai                              Services.tsx
  H3 x7  one per service                                              Services.tsx
H2  Why customers choose City Cabs Chennai                            ServicePromiseBlock.tsx
  H3 x3  Booking Confidence / Business Support / At a glance
H2  What happens after you book                                       BookingFlowStrip.tsx
H2  Chennai Service Coverage                                          ServiceCoverage.tsx
  H3 x8  locality card names ("Velachery cabs" ...)
H2  Chennai's Premier Outstation Cab Service Provider                 AboutSection.tsx
  H3 x2  Why Choose Our Cab Service? / Comprehensive Cab Solutions
  H4 x4  Modern Fleet / Safe Travel / 24/7 Availability / Best Rates  (card labels, not subsections of the preceding H3)
H2  Popular Outstation Routes                                         PopularRoutes.tsx
  H3 x4  route card titles
H2  Cab Service Across Tamil Nadu                                     TamilNaduDistrictHubs.tsx
H2  Frequently Asked Questions                                        FAQ.tsx
  H3 x4  category labels (Booking / Airport / Pricing / More Questions)
  H4 xN  accordion questions
```

Total non-FAQ-question headings: 1 H1, 9 H2, 28 H3, 4 H4.

## Changes

### 1. Locality cards stop being topic authorities (ServiceCoverage.tsx)
The 8 locality names become a styled `<p>` instead of `<h3>`. The `<Link>` inside, its classes, the stretched-link overlay and the text stay identical — only the wrapper tag changes. Removes 8 competing neighbourhood headings from the homepage.

### 2. Route cards stop being topic authorities (PopularRoutes.tsx)
The 4 route card titles change from `<h3>` to `<div>` with the same classes and the same anchor inside. Links, anchor text, fares and badges unchanged. Removes 4 competing destination headings.

### 3. About card labels (AboutSection.tsx)
`Modern Fleet`, `Safe Travel`, `24/7 Availability`, `Best Rates` are card labels sitting outside the preceding H3's scope. They become styled `<p>` with identical classes — removes 4 orphan H4s.

### 4. Raw-HTML heading order (index.html)
The `<noscript>` fallback emits an `<h2>` before the page `<h1>`, so non-JS crawlers read a heading before the H1. That `<h2>` becomes `<p><strong>…</strong></p>` with the exact same text. Purely inside `<noscript>`; no effect on the rendered page, the LCP element or any metadata.

### Kept deliberately (reported, not changed)
- **FAQ question H4s** — the accordion triggers use a heading wrapper for screen-reader navigation. Removing them would be an accessibility regression, so they stay. FAQ text, order and JSON-LD untouched.
- **Services H3 x7 and ServicePromiseBlock H3 x3** — genuine subsections of their H2.
- **AboutSection H2** ("Chennai's Premier Outstation Cab Service Provider") is not in the target H2 list but is a real content section; removing or demoting it would lose structure, so it stays as an H2.

## Result

1 H1, 9 H2, 16 H3, 0 orphan H4 (FAQ question H4s excepted) — 16 headings removed, zero words removed.

## Technical notes
Files touched: `src/components/ServiceCoverage.tsx`, `src/components/PopularRoutes.tsx`, `src/components/AboutSection.tsx`, `index.html`. Tag swaps only — no imports, components, props, handlers or classes added. Bundle size unchanged.

## Validation
- Headless heading-tree dump before/after, plus a diff proving link hrefs and anchor text are identical.
- `scripts/validate-prerender.mjs`, `scripts/audit-seo-uniqueness.mjs`, `scripts/audit-perf-budget.mjs`, the vitest suite and a production build.
- Confirm `index.html` title/meta/canonical/OG/JSON-LD bytes unchanged apart from the single `<noscript>` tag swap.
