# Fix Roadmap — Additive-only, Reversible

_Zero rewrites. Zero URL/canonical/pricing/LCP mutations. Every recommendation is a schema/data extension we can revert by removing the added keys._

## P0 — AI Overview + Citation eligibility (biggest impact per LOC)

**R1. Ship TLDR + AICitationStack on Chennai locality template**
- Files: `src/pages/LocalityPage.tsx` (mount only, conditional), `src/data/localityKnowledge.ts` (extend interface with optional `tldr`, `aiStack` fields).
- Impact: 30 URLs. Same pattern as reverse-route v1.0.
- Reversible: remove the mount + optional field readers.

**R2. Add Wikidata `sameAs` `Place` node on locality JSON-LD**
- Reuse `AREA_ENTITIES` from `src/data/areaEntities.ts`. Emit a `Place` with `geo` + `sameAs: [wikipedia, wikidata]` inside the WebPage @graph.
- Impact: entity grounding for AI Overviews.

**R3. Wrap FAQ Accordion with FAQPage JSON-LD** on both locality + TN district templates.

**R4. Freeze `dateModified`** to a curated review date (from `localityKnowledge.lastReviewed` and `districtKnowledge.lastReviewed`) instead of `new Date()`. Removes daily churn.

## P1 — Coverage + entity depth

**R5. Add TLDR + AICitationStack + Speakable to TN district template.** Extend `DistrictKnowledge` interface with optional fields; template mounts conditionally.

**R6. Backfill `districtKnowledge` for the 1 force-index districts** (kallakurichi). Prevents thin-content noindex risk from resurfacing.

**R7. Break FAQ collisions** on Chennai localities (0 colliding question strings). Reword duplicates to include the locality name.

## P2 — AI mode & SGE polish

**R8. Add ItemList + WebPage schema to `/tamil-nadu` hub** (currently present) — mirror `/locations` structure.

**R9. Add `SpeakableSpecification` targeting `#tldr` and `#ai-key-takeaways`** on both templates.

**R10. Emit `TouristDestination` schema** on pilgrimage-oriented TN districts (madurai, thanjavur, kanniyakumari, tiruchirappalli) with `touristType` values.

## Execution guardrails

- Every change is a new optional field or a new conditional JSX block. No existing render paths change unless the new field is provided.
- Ship one tier per PR. Run `scripts/audit-locations-tn.mjs` before + after to confirm scores lifted and no regression on other audits.
