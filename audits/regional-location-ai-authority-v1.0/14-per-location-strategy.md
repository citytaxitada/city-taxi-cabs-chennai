# 14 — Per-location intent-ownership strategy

One intent, one owning page. No new page is proposed for any location. Where no page exists and no presence is claimed, the recommendation is explicitly **do not target**.

Query totals from `04-query-intent-matrix.csv` (168 rows):

| shouldTarget | Rows |
|---|---|
| yes — an owning page exists | 27 |
| no — no owning page | 36 |
| no — no local presence to claim | 21 |
| no — pending owner decision (P0 blocked) | 12 |

## Chennai — CORE

- **Owns:** LOCAL_TAXI, OUTSTATION origin, CORPORATE.
- **Owning page:** `/book-reliable-cab-in-chennai`.
- **Evidence:** HQ, first-party, verified.
- **Highest-leverage change:** none. This is the strongest surface.

## MAA Airport — CORE

- **Owns:** AIRPORT_TRANSFER (both directions).
- **Owning pages:** `/chennai-airport-drop-taxi`, `/airport-transfers`.
- **Measured:** 2,461 impressions, position **19.8**.
- **Highest-leverage change:** this is the single largest measured organic gap. The cause is ranking strength on a competitive head term, not missing coverage — so the lever is strengthening the existing page, never a new one. Also: bind `Meenambakkam` in schema to the MAA node rather than listing it as a standalone served City (`08`).

## Sri City — CORE_CORRIDOR (verified operations point)

- **Owns:** SERVICE_AREA, CORPORATE, INDUSTRIAL, AIRPORT_TRANSFER (via `/sri-city-airport-transfer`).
- **Measured:** 4,354 impressions, position 7.0, 6 clicks.
- **Highest-leverage change:** the demand is informational (distance/time) and resolves in the SERP. Ranking is already page-one. The change that helps is making the **operations point** unambiguous and evidenced — it is the one genuine trust asset no competitor can copy — not more pages. Monitor the two soft overlaps in `12`.

## Sullurupeta — CORE_CORRIDOR

- **Owns:** ROUTE, SERVICE_AREA. Owning pages `/sullurupeta`, `/sullurupeta-to-chennai-taxi`.
- **Measured:** 1,196 impressions, position 8.4.
- **Change:** confirm the `/sullurpet` alias resolves to one canonical URL (`12`). Otherwise none.

## Gummidipoondi — CORE_CORRIDOR

- **Owns:** ROUTE. Pages exist both directions. 60 impressions — thin demand.
- **Change:** none. Do not expand.

## Tada — CORE_CORRIDOR

- **Owns:** ROUTE via `/tada-to-chennai-taxi`.
- **Change:** none.

## Ponneri — AMBIGUOUS (hard stop)

- Currently published in site-wide schema and exposed by MCP; **no page, no authority node, no evidence**.
- **Owns nothing** until the owner decides. Two clean paths:
  - **Claim it:** requires a `regionalAuthority` node with real evidence of service, after which intent may be emitted.
  - **Withdraw it:** remove from `index.html` `areaServed`, the `#servicearea` description, and `mcpServiceLocations`.
- **No page may be proposed as a way around this.**

## Kavaraipettai, Gudur — NOT_CLAIMED but published

Same structure as Ponneri, minus the MCP exposure. Owner decision required before any targeting.

## Naidupeta, Venkatagiri — NOT_CLAIMED, not published

Clean. Do not target. Nothing to fix.

## Nellore, Tirupati, Pondicherry — SUPPORTED_DESTINATION

- **Own:** ROUTE (drop). Pages exist. Reverse legs draw impressions, zero clicks.
- **Change:** none. Do not add local-taxi or near-me intent — there is no presence.

## Kerala — DROP_OFF_ONLY

- Origin leakage check passed on all surfaces including `llms.txt` and MCP. **No action.**

## The 21 "no local presence" queries

These are `near me` and `local taxi in <corridor town>` variants. They are permanently out of reach without a real base, and pursuing them would require exactly the fake-branch pattern this audit prohibits. Recommendation: **never target**.
