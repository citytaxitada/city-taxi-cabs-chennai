# Gap Register (§22)

Classification: P0 = entity/conflict that materially undermines trust · P1 = significant external discovery/authority gap · P2 = useful improvement · P3 = experimental · NOT ACTIONABLE = insufficient evidence.

| # | Gap | Class | Evidence label |
|---|---|---|---|
| G1 | CID registry conflict: 0 of 3 first-party registry CIDs match live Google place entities; canonical CID 13392160875195607514 vs live 15051048667743216335. Possible duplicate listing or wrong registry value — NOT DETERMINABLE which. | **P0** | VERIFIED conflict |
| G2 | Corridor external corroboration (Gummidipoondi, Sri City, Tada) sits under the City Taxi name; City Cabs corridor pages have no third-party corroboration found | P1 | OBSERVED |
| G3 | cabschennai.in has 3 referring domains / 25 backlinks; largest referrer is AS 6 and supplies 84% of links | P1 | OBSERVED (Semrush) |
| G4 | No external source states the City Cabs ↔ City Taxi relationship; entity graph reads as fragmented to any outside observer | P1 | OBSERVED |
| G5 | Profile naming drift: Facebook slug citytaxi, LinkedIn id shared with drift both ways, X handle generic; no consistent cross-profile brand identity | P1 | OBSERVED |
| G6 | citytaxi.co.in LocalBusiness schema emits literal `!PHONE_NUMBER!` | P2 (sibling-domain defect; recorded, not fixed) | OBSERVED |
| G7 | citytaxi.co.in backlink profile contains a self-described PBN anchor cluster (~50 links / 41 domains) | P2 | OBSERVED (Semrush) |
| G8 | Maps panels for both City Taxi places show landline 044 2794 5579, not the shared website mobile; City Cabs place shows no phone at all | P2 | OBSERVED |
| G9 | Sullurpeta has only a single service-area mention externally (weakest of the four core corridors) | P2 | OBSERVED |
| G10 | No press, Trustpilot/Tripadvisor, or earned-media presence for either brand | P2 | OBSERVED |
| G11 | Sibling-domain relationship to retrieval asymmetry: causation unproven | NOT ACTIONABLE (monitor only) | INFERRED |

## Layered reading (per approved outcome structure)

1. **Entity ambiguity** — G1, G4, G5: an outside system cannot confirm one operator behind two brands, and the canonical CID itself conflicts with the live place.
2. **External authority weakness** — G3: the primary domain's referring-domain base is near-zero.
3. **Domain/sibling fragmentation** — G2, G4: the strongest corridor evidence accrues to the sibling domain/name.
4. **Geographic corroboration weakness** — G2, G9: under the City Cabs name, only Chennai is externally corroborated.
5. **Gemini retrieval variability** — present (single-run benchmark, prior-run variance) but not the dominant layer.

The layers are distinct problems; they do not collapse into "need more backlinks."
