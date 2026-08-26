# Entity-Recognition Analysis

Scope: §14.

## Observed

- **"City Cabs" was named in 0 of 24 answer bodies.** Even in the one query where `cabschennai.in` was used as a grounding source (Sri City → Chennai), the brand name never appeared in the generated text.
- Therefore no query provided evidence that Gemini treats `cabschennai.in` as a consistent, named business entity across queries and URLs. There is nothing to compare across queries: entity consistency is **UNDETERMINED**, not "inconsistent".
- **Two-brand signal:** `citytaxi.co.in` (the registered secondary brand in `src/data/officialProfiles.ts`) was retrieved for 3 queries (Tada, Sri City, Gummidipoondi→Chennai) — 3× the primary domain's retrieval rate in this set. In none of those answers was either brand named, so no evidence was observed either way as to whether the platform associates the two domains with one operator.
- The MAA/airport entity probe ("chennai airport taxi service") retrieved only aggregators and directories; no first-party City Cabs airport surface appeared, despite `/airport-transfers` being live and carrying the airport answer stack.

## Contrast with the earlier baseline

In `audits/ai-visibility-v1`, 3 of 30 airport prompts produced a `cabschennai.in` citation and one produced a name mention (AP-07). So named-entity surfacing has been observed before — it is achievable, just rare and query-dependent. That prior observation plus this run's zero-mention result together indicate variability rather than a hard exclusion.

## Explicitly not claimed

No statement is made here about how Gemini builds or resolves entities, about Knowledge Graph state, or about whether any structured-data or profile signal is being "accepted". None of that is observable from the grounding metadata returned.
