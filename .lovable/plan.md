# Gummidipoondi — Hotel & Visitor Intelligence (Additive Layer)

Add a verified accommodation + industrial-visitor + transportation knowledge layer to the existing `/gummidipoondi-to-chennai-taxi` knowledge asset. No new URLs, no redesign, no pricing or canonical changes.

## What gets added

1. **New reusable module: Accommodation & Visitor Intelligence**
   - Question-led heading: "Where can industrial visitors stay near Gummidipoondi?"
   - 25–60 word answer-first opening paragraph, then short standalone passages.
   - Renders only for routes that supply the optional data — every other route is untouched.

2. **Verified property register** (data-driven table/list)
   - Per property, only transport-relevant facts: name, locality, address area, nearby industrial area, nearby railway station, relationship to Gummidipoondi town, airport/Chennai connectivity, verification source + verification date.
   - No ratings, prices, facilities, distances, travel times, or "best/top/premium" language.

3. **Industrial visitor journey block** (decision-support)
   - Chennai Airport → hotel near Gummidipoondi → SIPCOT/factory → hotel → Chennai Airport.
   - Covers early-morning factory reporting, arrival-then-check-in, hotel-to-factory pickup, factory return, hotel-to-airport departure, multi-day visits, multi-factory days.

4. **"City Cabs Chennai — Local Transportation Experience"**
   - Clearly labelled first-party operational observations only. No invented counts, percentages, averages or customer statistics.

5. **Internal knowledge relationships**
   - Contextual links to existing pages only: Gummidipoondi, Chennai Airport transfers, Sri City, Tada, Sullurpeta, Ponneri, Nellore, corporate cab services, tariff.

## Verification protocol (blocking)

Each candidate property — Leraj Courtyard, Grey Suit/Grey Suites Thandalam, Treebo Nestlay Rooms Gummidipoondi, SSR Paradise, Raj Park Residency, JFN Comfort Hotel, SMR Palace Hotel, Ponneri Gymkhana Club, KK Residency, MR Residency — is researched individually against current public sources (official site, map/booking listings) to confirm exact name, spelling/alternate names, location, and that it is currently operating.

- Confirmed → publish with source + review date recorded in the shared evidence register.
- Not confidently confirmed → excluded entirely, and logged as an open item in the page's Module G knowledge-gap register.

Accuracy outranks completeness; a short verified list is the expected outcome.

## Technical notes

- New optional type `KnowledgeAccommodation` in `src/data/knowledgeModules.ts`; new `AccommodationModule` in `src/components/knowledge/KnowledgeModules.tsx` following the existing `KnowledgeModuleShell` pattern.
- Optional `accommodation` field added to `ReverseRouteContent`; populated only for `gummidipoondi-to-chennai-taxi` in `src/data/reverseRouteContent.ts`.
- Mounted in `src/pages/routes/ReverseRoutePage.tsx` behind a data-presence guard, lazily/inline consistent with sibling modules — no LCP-path change.
- Verification facts appended to `src/data/knowledgeEvidence.ts` (shared register, reused by other pages later).
- No new LocalBusiness / Hotel / FAQPage schema blocks. Existing graph untouched.

## Validation before completion

- `scripts/audit-knowledge-asset-v31.mjs` — confirm Gummidipoondi holds or improves its score and no other route regresses.
- `scripts/audit-knowledge-crosscompare.mjs` — confirm no duplicate prose introduced.
- `scripts/audit-pricing-consistency.mjs` — confirm zero pricing change.
- TypeScript/build validation; confirm canonical, URL and schema output unchanged.
