# AI Retrieval Connection (§15)

Joins this audit's external evidence to the 24-query Gemini benchmark. No causation claimed.

## Correlation table

| Benchmark observation | External-evidence correlate found in this audit | Correlation strength |
|---|---|---|
| 0 brand mentions in 24 answers | Third-party web never states the two brands are one operator; shared profiles use mixed names (Facebook slug = citytaxi; LinkedIn id renders "City Cabs", registered "city-taxi"; X = AirportTaxi_Cab) | MODERATE — entity ambiguity is observable |
| citytaxi.co.in retrieved 3×, all corridor queries | Corridor (Gummidipoondi/Sri City/Tada) third-party corroboration exists almost entirely under the City Taxi name: 2 Google places with physical addresses, UENI ×2, taxi.in | STRONG observable co-occurrence |
| cabschennai.in retrieved once, never named | Only 3 referring domains; Chennai-centred citations; corridor pages are first-party-only | STRONG observable co-occurrence |
| Aggregators (Savaari, MakeMyTrip) cited for transactional queries | Orders-of-magnitude larger authority/keyword footprints | STRONG |
| Controls (non-service areas) showed same aggregator pattern | — | Indicates absence of City-Cabs-specific suppression |
| Single Sri City→Chennai citation used aggregator fare/distance figures inconsistent with canonical 90 km / ₹3,000 | Answer drew on third-party sources, not the cited first-party page | OBSERVED; consistent with models preferring corroborated third-party facts |

## What this evidence cannot tell us

- Whether Gemini weights referring domains, brand mentions, Maps entities, or anything else in citation selection.
- Whether the CID conflict affects retrieval at all.
- Whether consolidating signals would change retrieval — and per the approved safeguard, consolidation is off the table without owner/business/legal evidence and a separate phase.

## Connection verdict

The retrieval pattern is **consistent with** (not proven to be caused by) the external-evidence map: where City Cabs is externally corroborated (Chennai), it occasionally surfaces; where only City Taxi is corroborated (the corridors), City Taxi surfaces; where neither has authority (generic/transactional), aggregators win.
