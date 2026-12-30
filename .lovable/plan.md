# Pondicherry 12+1 AC Tempo Traveller fares and audit fixes

## What you will see

1. **New Tempo Traveller fares on the Pondicherry pages** (12+1 AC Tempo Traveller, round trip, Chennai Airport or Chennai city → Pondicherry → Chennai city or Chennai Airport):
   - Direct return: ₹12,600 all-inclusive (150 km each way, no sightseeing detours).
   - Sightseeing return: ₹14,600 all-inclusive, up to 400 km, room for Mahabalipuram and the ECR tourist spots.
   - Beyond 400 km: ₹25 per km.
2. **"2027 Tariff" in the titles and descriptions** of the Pondicherry pages, kept within 60 / 160 characters.
3. **The audit contradictions removed**: blog fares, the SUV / Innova Crysta mix-up, the round-trip footnote, the "fixed price, ." typo, missing sitemap dates and the outdated checks.

Assumptions in use until you answer the three open questions: ₹12,600 covers the direct 300 km loop; the packages are same-day; the old ₹11,600 one-way Tempo figure is removed.

## Step 1 — One source for the new fares
- `src/data/pondyTempoFacts.ts` (new, small): the two package prices, km limits, ₹25 extra km, vehicle wording and one ready-made sentence. Every page, the raw HTML and the assistants read from this file, so the figure is typed once.
- `src/data/__tests__/pondyTempoFacts.test.ts` (new): ₹12,600, ₹14,600, 400 km, ₹25/km, and that no Pondicherry page still shows ₹11,600.

## Step 2 — Show the fares where they belong
| Page | File | Change |
| --- | --- | --- |
| Main guide | `src/pages/ChennaiToPondicherryTaxi.tsx` | Replace the ₹11,600 one-way Tempo row, schema offer, FAQ mention and foreign-currency line with the two round-trip packages, clearly labelled "round trip only" |
| Round trip | `src/data/pondyRoundTripContent.ts`, `src/pages/ChennaiToPondicherryRoundTrip.tsx` | Tempo block under the package table, one FAQ, schema offers |
| Tour package | `src/pages/ChennaiToPondicherryTourPackage.tsx` | Group-travel line on the 1-day itinerary with the ₹14,600 / 400 km package |
| Airport → Pondicherry | `src/pages/ChennaiAirportToPondicherryTaxi.tsx` | One group line and FAQ (airport pickup and airport drop covered) |
| One-way, reverse, fare page | `ChennaiToPondicherryOneWay.tsx`, `PondicherryToChennaiTaxi.tsx`, `src/data/fareDestinations.ts` | One short line: Tempo Traveller is round trip only, with a link to the round-trip page — no new price repeated beyond the two packages |
| Answer blocks | `src/data/pondyAiStacks.ts` | Tempo answer on the round-trip and tour stacks |

## Step 3 — Titles, descriptions and raw HTML
- `scripts/vite-plugin-prerender.mjs`: the same titles / descriptions as the pages, byte for byte, with "2027 Tariff"; Tempo sentence added to the Pondicherry intros and FAQs.
- `src/data/fareClusterMeta` entry for the Pondicherry fare page (shared by page and raw HTML).
- `public/llms.txt`: one line for the Tempo packages.

## Step 4 — Assistants and quotes stay consistent
- `supabase/functions/_shared/canonicalRates.ts` and `supabase/functions/chatbot/index.ts`: the two packages, so chat and WhatsApp answer the same.
- `src/data/inclusionCopy.ts` + `supabase/functions/_shared/inclusion.ts`: all-inclusive note for these Tempo packages in confirmation and email.
- `supabase/functions/_shared/fareFloor.ts`: allow the two exact package prices at checkout.
- `src/lib/mcp/` fare lookup: Tempo Pondicherry round trip returns the package, not a per-km estimate.
- Sync tests: `edgeCanonicalSync.test.ts`, `edgeInclusionSync.test.ts`.
- The general booking calculator for other Tempo trips is not touched.

## Step 5 — Audit fixes
| Finding | File | Fix |
| --- | --- | --- |
| Blog shows ₹3,000+ / ₹4,500 / ₹11,600 and "tolls billed separately" | `src/data/blogPosts.ts` (Pondicherry post) | ₹3,200 / ₹4,800 / ₹5,500 all-inclusive, Tempo round-trip packages |
| Blog title "(2026)" vs page title; description 164 chars | `blogPosts.ts`, `vite-plugin-prerender.mjs` | One identical title, description ≤160 |
| Other posts: ₹13–18/km, "₹500–500", ₹14/₹18/₹22 Tempo | `blogPosts.ts` | Current tariff figures |
| SUV ₹11,900 described as Innova Crysta | `ChennaiToPondicherryRoundTrip.tsx` line 36 | Wording separates SUV from Crysta |
| Footnote says only the 1-day Sedan includes 300 km | same file, line 177 | Matches the Quick Answer (SUV and Crysta 1-day also 300 km) |
| "fixed price, ." typo | `vite-plugin-prerender.mjs` one-way intro | Corrected |
| 7 Pondicherry URLs without a sitemap date | `scripts/generate-sitemaps.mjs`, `generate-sitemap` function | One documented Pondicherry revision date from `src/data/contentRevision.ts` |
| 3 outdated Pondicherry checks failing | `scripts/audit-pondy-cluster-parity.mjs`, `audit-pondy-commercial-facts.mjs`, `audit-pondy-fact-sync.mjs` | Read the shared package table and new Tempo facts |

## Keeping credits and speed tight
- All edits in one pass; no homepage, tariff page, PDF, images or database changes.
- New text is plain HTML in existing sections; no new scripts, fonts or page weight on first load.
- Checks limited to: Pondicherry tests and the three Pondicherry audits, the fact-sync tests, one build with the existing size budgets, and one browser look at the main guide and round-trip page on phone and desktop.
- One release at the end; nothing published without your approval.

## Technical details
- Tempo packages are kept out of `PUBLISHED_PINS` one-way pins (they are round-trip packages), exposed through a separate export so sitemaps and route registries are unchanged.
- React title/description strings stay byte-identical to `STATIC_PAGE_META`.
- Blog `dateModified: TODAY` on the Pondicherry post is replaced with the fixed revision date.
