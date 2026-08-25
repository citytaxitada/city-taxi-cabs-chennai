# Homepage Heading Semantic Cleanup v1.1

## Count reconciliation (verified, re-extracted)

Live DOM extraction of `/` returns **TOTAL 43 — H1: 1, H2: 9, H3: 17, H4: 16**.

The earlier report's per-level split ("13 H3, 20 H4") was a transcription error in the summary line; the heading *tree* shown was correct and does sum to 43 (1 + 9 + 17 + 16). No headings were missing or invented — only the two per-level numbers were mistyped. The corrected split matches the tree exactly: 7 Services + 3 ServicePromise + 2 About + 5 FAQ groups = 17 H3, and the FAQ accordion has 16 questions (not 20).

## Complete heading tree with source locations (43)

| # | Tag | Text | Source |
|---|---|---|---|
| 1 | H1 | Cabs in Chennai — Outstation & Airport Drop Taxi Service | `src/components/Hero.tsx:76` |
| 2 | H2 | Book Your Cab Now | Hero booking panel (`src/components/HeroBookingPanel.tsx`) |
| 3 | H2 | Professional Cab Services in Chennai | `src/components/Services.tsx:157` |
| 4-10 | H3 ×7 | Outstation Cab Services Chennai · Chennai Airport Taxi Service (MAA) · One Way Cab Booking Chennai · Full Day Cab Rental Chennai · Hourly Cab Rental Chennai · Customized Tour Packages from Chennai · Luxury Car Rental Chennai | `src/components/Services.tsx:179` (map) |
| 11 | H2 | Why customers choose City Cabs Chennai | `src/components/home/ServicePromiseBlock.tsx:42` |
| 12 | H3 | Booking Confidence | `ServicePromiseBlock.tsx:52` |
| 13 | H3 | Business Support | `ServicePromiseBlock.tsx:63` |
| 14 | H3 | City Cabs Chennai at a glance | `ServicePromiseBlock.tsx:77` |
| 15 | H2 | What happens after you book | `src/components/home/BookingFlowStrip.tsx:22` |
| 16 | H2 | Chennai Service Coverage | `src/components/ServiceCoverage.tsx:15` |
| 17 | H2 | Chennai's Premier Outstation Cab Service Provider | `src/components/AboutSection.tsx:7` |
| 18 | H3 | Why Choose Our Cab Service? | `AboutSection.tsx:15` |
| 19 | H3 | Comprehensive Cab Solutions | `AboutSection.tsx:24` |
| 20 | H2 | Popular Outstation Routes | `src/components/PopularRoutes.tsx:101` |
| 21 | H2 | Cab Service Across Tamil Nadu | `src/components/TamilNaduDistrictHubs.tsx:31` |
| 22 | H2 | Frequently Asked Questions | `src/components/FAQ.tsx:211` |
| 23, 26, 29, 32, 35 | H3 ×5 | Booking · Airport · Pricing · Payments & Invoice · More Questions | `FAQ.tsx:221` and `FAQ.tsx:246` (group labels) |
| 24-25, 27-28, 30-31, 33-34, 36-43 | H4 ×16 | 16 FAQ accordion questions | `FAQ.tsx` accordion triggers |

## Justification review

Every H3 except one heads a real content group:

- Services ×7 — each heads an `<article>` with description, feature list, CTA.
- Booking Confidence / Business Support — each heads a distinct promise list.
- About ×2 — each heads a paragraph column.
- FAQ groups ×5 and FAQ questions ×16 — required for accordion screen-reader navigation (rule 7).

**Only unjustified heading:** `H3 City Cabs Chennai at a glance` — a card label sitting above a `<dl>` of facts, not a document subsection.

## Change to make (1 demotion)

`src/components/home/ServicePromiseBlock.tsx:77` — `<h3 className="text-lg font-bold mb-4">` becomes `<p className="text-lg font-bold mb-4">`. Same text, same classes, same position.

**Result: 43 → 42 (H1 1, H2 9, H3 16, H4 16).**

No text, link, metadata, JSON-LD, pricing, data, import or dependency changes; zero bundle delta.

## Validation after implementation

1. Re-run the Playwright heading extraction; confirm 42 with the split above.
2. Confirm one `<title>`, one H1, unchanged canonical, prerender output unchanged.
3. Tests + production build + perf budget audit; confirm `index.html` and initial JS sizes unchanged.
4. Visual check of the promise card at mobile width.

Awaiting approval before implementing.
