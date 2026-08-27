# Sibling-Domain Analysis (§11)

Why was citytaxi.co.in retrieved 3× vs cabschennai.in 1× in the 24-query Gemini benchmark? Observable signals only; no hidden-ranking-factor claims.

## Observable comparison

| Signal | cabschennai.in | citytaxi.co.in | Evidence |
|---|---|---|---|
| Semrush Authority Score | 9 | 10 | OBSERVED |
| Referring domains | 3 | 99 | OBSERVED (Semrush) |
| Total backlinks | 25 | 494 | OBSERVED (Semrush) |
| Organic keywords (IN) | 176 | 128 | OBSERVED |
| Organic traffic est. (IN) | 189/mo | 300/mo | OBSERVED |
| Google place entities pointing at domain | 1 (service-area, no address/phone) | 2 (physical addresses, landline, owner posts observed 2026-08-21) | VERIFIED |
| Corridor directory listings (Gummidipoondi/Sri City/Tada) | 0 found | 3+ (UENI ×2, taxi.in) | OBSERVED |
| Schema health | complete graph, canonical CID claimed | `!PHONE_NUMBER!` unsubstituted token in LocalBusiness | OBSERVED |
| Brand-name usage in own content | consistent "City Cabs" | uses "City Cabs" in at least one page H1 ("City Cabs – Trusted Cab Service in Chennai") | OBSERVED |
| Inbound link from the other domain | — | 171 links from cabschennai.in (Semrush); live home shows 3 footer/profile refs | OBSERVED |

## Interpretation (INFERRED, not causal proof)

The benchmark queries where citytaxi.co.in surfaced were corridor queries (Tada, Sri City, Gummidipoondi→Chennai). Those are exactly the locations where City Taxi — not City Cabs — has third-party directory, UENI and Google-Maps physical-presence evidence. The observable asymmetry in Gemini retrieval **correlates with** the observable asymmetry in corridor-level external corroboration and in referring-domain count. Whether either causes the retrieval difference is NOT DETERMINABLE from this evidence.

Counter-signal: cabschennai.in actually holds more organic keywords (176 vs 128) — Google organic visibility does not explain the AI retrieval gap in the same direction.

## Safeguard (per approved scope)

No merging, redirecting, canonicalizing, de-indexing, rebranding or any other alteration of either domain is recommended on the basis of identity similarity or retrieval frequency. The two Google place entities are distinct and their relationship is NOT AVAILABLE. Any consolidation action would require explicit owner/business/legal evidence and a separately approved phase.
