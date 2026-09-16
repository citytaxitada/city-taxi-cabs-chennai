# Corridor search visibility v1.0 — findings and changes

Date: 2026-09-16. Scope: Gummidipoondi, Sri City, Tada, Sullurupeta, Ponneri,
Kavaraipettai, Chennai.

## Root causes of the ranking gap

1. **Coverage contradiction.** The site-wide structured data claimed Ponneri,
   Kavaraipettai, Gudur, Redhills, Meenambakkam and "South India" as served
   cities while the coverage authority classified them NOT_CLAIMED. Google saw
   a coverage story no page supported.
2. **No local-intent surface.** Every corridor town was described only as a
   route destination. Nothing said vehicles are stationed locally or that
   half-day, full-day, railway and airport work is offered there, so
   "taxi in <town>" and "cab near me" queries had nothing to match.
3. **No town-to-town linking.** Link authority pooled on the Chennai pages; the
   towns were not connected to each other in either direction.
4. **Zero-click demand.** Existing corridor pages already rank at positions
   7–8.4 for distance questions with near-zero clicks — informational demand,
   not a ranking failure.

## Changes shipped

| Area | Change |
|---|---|
| Coverage authority | `src/data/regionalAuthority.ts` — new `serviceAreaTowns` layer (6 owner-confirmed towns with stationed fleet + service types) and `outstationDestinationsOnly` |
| Intent layer | `src/data/regionalIntents.ts` — Ponneri and Kavaraipettai removed from `unclaimedIntentCandidates` (now served) |
| Assistant | `src/lib/mcp/serviceLocations.ts` — Kavaraipettai and Sullurupeta added; Ponneri, Gummidipoondi, Tada moved to verified |
| Structured data | `index.html` — "South India" removed everywhere; Gudur, Redhills and Meenambakkam removed as served cities; Ponneri, Kavaraipettai and Tada added with geo; service-corridor description restated |
| Link mesh | new `src/data/corridorLinkGraph.ts` + `src/components/seo/CorridorLinkMesh.tsx`, mounted on `/sri-city`, `/sullurupeta` and every corridor reverse-route page |
| Prerender | `scripts/vite-plugin-prerender.mjs` — local-service and onward-drop lines added to `/sri-city` and `/sullurupeta` |
| Guard | new `scripts/audit-corridor-authority.mjs`, registered in `scripts/audit-all.mjs` |

## Open items

- **No hub page** exists for Gummidipoondi, Tada, Ponneri or Kavaraipettai.
  Those towns cannot rank for "taxi in <town>" until they have one. Proposed as
  a separate, approval-gated step.
- **Unresolved number conflict (not changed):** the prerendered `/sullurupeta`
  block states Sullurupeta ↔ Sri City as 18 km / 25 min, while
  `src/data/clusterLegFacts.ts` records 25 km / 45 min. Owner confirmation is
  needed before either value is retired.
- Bing Webmaster Tools is still not connected, so Copilot/Bing visibility
  remains unmeasured.
