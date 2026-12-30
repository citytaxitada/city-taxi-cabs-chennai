# Pondicherry 12+1 AC Tempo Traveller fares and audit fixes

## What you will see

1. **New 12+1 AC Tempo Traveller fares on the Pondicherry pages**:
   - One-way drop: **₹12,600 all-inclusive**, Chennai Airport or Chennai city ↔ Pondicherry, with the 150 km one-way threshold.
   - One-day round trip: **₹14,600 all-inclusive**, up to 400 km, in either direction: Chennai city or Chennai Airport → Pondicherry → Chennai city or Chennai Airport, or Pondicherry → Chennai city or Chennai Airport → Pondicherry; can cover Mahabalipuram and the ECR tourist spots.
   - Beyond 400 km on the one-day round trip: **₹25 per km**.
2. **"2027 Tariff" in the titles and descriptions** of the Pondicherry pages, kept within 60 / 160 characters.
3. **The audit contradictions removed**: blog fares, the SUV / Innova Crysta mix-up, the round-trip footnote, the "fixed price, ." typo, missing sitemap dates and the outdated checks.

Owner-confirmed fare meaning: completely remove ₹11,600 from every Pondicherry fare surface. ₹12,600 is only the separate one-way drop-off, alongside Sedan ₹3,200, SUV ₹4,800 and Crysta ₹5,500; ₹14,600 is the one-day round trip with the 400 km threshold, with Chennai city or Chennai Airport included in either direction.

## Step 1 — One source for the new fares
- `src/data/pondyTempoFacts.ts` (new, small): the one-way and one-day-round-trip prices, km limits, ₹25 extra km, vehicle wording and ready-made sentences. Every page, the raw HTML and the assistants read from this file, so each figure is typed once.
- `src/data/__tests__/pondyTempoFacts.test.ts` (new): ₹12,600 one way in both directions, ₹14,600 one-day round trip, 400 km, ₹25/km, and that no Pondicherry page still shows ₹11,600.

## Step 2 — Show the fares where they belong
| Page | File | Change |
| --- | --- | --- |
| Main guide | `src/pages/ChennaiToPondicherryTaxi.tsx` | Replace the ₹11,600 one-way Tempo row, schema offer, FAQ mention and foreign-currency line with ₹12,600 one way and ₹14,600 one-day round trip |
| Round trip | `src/data/pondyRoundTripContent.ts`, `src/pages/ChennaiToPondicherryRoundTrip.tsx` | One-day-round-trip Tempo block under the package table: ₹14,600 up to 400 km, one FAQ and schema offers |
| Tour package | `src/pages/ChennaiToPondicherryTourPackage.tsx` | Group-travel line on the 1-day itinerary with the ₹14,600 / 400 km one-day-round-trip package |
| Airport → Pondicherry | `src/pages/ChennaiAirportToPondicherryTaxi.tsx` | Group line and FAQ covering the ₹12,600 airport one-way drop and ₹14,600 one-day round trip |
| One-way, reverse, fare page | `src/pages/ChennaiToPondicherryOneWay.tsx`, `src/pages/PondicherryToChennaiTaxi.tsx`, `src/data/fareDestinations.ts` | Show ₹12,600 one way in each direction from the shared facts, with a link to the ₹14,600 one-day round trip; remove every ₹11,600 mention |
| Answer blocks | `src/data/pondyAiStacks.ts` | Tempo answers on the one-way, reverse, round-trip and tour stacks |

## Step 3 — Titles, descriptions and raw HTML
- `scripts/vite-plugin-prerender.mjs`: the same titles / descriptions as the pages, byte for byte, with "2027 Tariff"; Tempo sentence added to the Pondicherry intros and FAQs.
- `fareClusterMeta` in `src/data/fareDestinations.ts`: the Pondicherry fare-page title and description, shared by the page and raw HTML.
- `public/llms.txt`: one line for the Tempo packages.

## Step 4 — Assistants and quotes stay consistent
- `supabase/functions/_shared/canonicalRates.ts` and `supabase/functions/chatbot/index.ts`: the one-way and one-day-round-trip fares, so chat and WhatsApp answer the same.
- `src/data/inclusionCopy.ts` + `supabase/functions/_shared/inclusion.ts`: all-inclusive notes for the one-way drop and one-day round trip in confirmation and email.
- `supabase/functions/_shared/fareFloor.ts`: allow the exact ₹12,600 one-way and ₹14,600 one-day-round-trip prices at checkout.
- `src/lib/mcp/tools/get-route-fare.ts`: Tempo Pondicherry one way returns ₹12,600 and one-day round trip returns ₹14,600, not a per-km estimate.
- Sync tests: `src/lib/__tests__/edgeCanonicalSync.test.ts`, `src/lib/__tests__/edgeInclusionSync.test.ts`.
- The general booking calculator and Tempo rules for other destinations are not touched.

## Step 5 — Audit fixes
| Finding | File | Fix |
| --- | --- | --- |
| Blog shows ₹3,000+ / ₹4,500 / ₹11,600 and "tolls billed separately" | `src/data/blogPosts.ts` (Pondicherry post) | ₹3,200 / ₹4,800 / ₹5,500 all-inclusive; Tempo ₹12,600 one way and ₹14,600 one-day round trip |
| Blog title "(2026)" vs page title; description 164 chars | `src/data/blogPosts.ts`, `scripts/vite-plugin-prerender.mjs` | One identical title, description ≤160 |
| Other posts: ₹13–18/km, "₹500–500", ₹14/₹18/₹22 Tempo | `src/data/blogPosts.ts` | Current tariff figures |
| SUV ₹11,900 described as Innova Crysta | `src/pages/ChennaiToPondicherryRoundTrip.tsx` | Wording separates SUV from Crysta |
| Footnote says only the 1-day Sedan includes 300 km | `src/pages/ChennaiToPondicherryRoundTrip.tsx` | Matches the Quick Answer (SUV and Crysta 1-day also 300 km) |
| "fixed price, ." typo | `scripts/vite-plugin-prerender.mjs` one-way intro | Corrected |
| 7 Pondicherry URLs without a sitemap date | `scripts/generate-sitemaps.mjs`, `supabase/functions/generate-sitemap/index.ts` | One documented Pondicherry revision date from `src/data/contentRevision.ts` |
| 3 outdated Pondicherry checks failing | `scripts/audit-pondy-cluster-parity.mjs`, `scripts/audit-pondy-commercial-facts.mjs`, `scripts/audit-pondy-fact-sync.mjs` | Read the shared package table and new Tempo facts |

## Keeping credits and speed tight
- All edits in one pass; no homepage, tariff page, PDF, images or database changes.
- New text is plain HTML in existing sections; no new scripts, fonts or page weight on first load.
- Checks limited to: Pondicherry tests and the three Pondicherry audits, the fact-sync tests, one build with the existing size budgets, and one browser look at the main guide and round-trip page on phone and desktop.
- One release at the end; nothing published without your approval.

## Technical details
- Pondicherry Tempo facts stay separate from the Sedan/SUV/Crysta `PUBLISHED_PINS`; route and fare pages import the shared Tempo module, so sitemaps and route registries are unchanged.
- ₹14,600 is described only as a one-day round trip in either direction, never as a multi-day package; ₹12,600 is never labelled round trip.
- React title/description strings stay byte-identical to `STATIC_PAGE_META`.
- Blog `dateModified: TODAY` on the Pondicherry post is replaced with the fixed revision date.
