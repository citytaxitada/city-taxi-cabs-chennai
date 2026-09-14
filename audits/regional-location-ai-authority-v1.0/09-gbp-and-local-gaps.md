# 09 — Google Local / GBP entity gaps

Constraint honoured: **no fake branches, no fake addresses, no duplicate GBP profiles.** Nothing here proposes a listing for a place where the business has no physical presence.

## Presence facts (from `businessFacts` + `regionalAuthority`)

| Place | Physical presence | Legitimate local-listing basis |
|---|---|---|
| Chennai — Anna Nagar West HQ | **yes**, head office, first-party, verified 2026-08-23 | yes — the single primary listing |
| Sri City | **yes**, operations point, first-party, verified 2026-08-23 | possible second listing only if staffed and signed at a real address the owner can verify |
| Gummidipoondi | no | none |
| Tada | no | none |
| Sullurupeta | no | none |
| Ponneri | no | none |
| MAA Airport | no (service point) | none — service area, not a location |

## Gaps

1. **Single-listing discipline is correct today.** One verified profile (`cid=13392160875195607514`) is referenced from the site schema. Do not add more.
2. **Sri City is the only defensible second listing** and only if the owner can supply a verifiable address with signage and staffed hours. Absent that, it remains an operations point described on `/sri-city`, not a Google Business Profile.
3. **Service-area configuration, not new listings,** is the correct lever for corridor towns: the existing profile's service area can name the corridor towns without claiming an address there. That is a Google-side setting, not a code change.
4. **Schema/GBP alignment gap:** the site schema currently claims more places (`08`) than the profile does. Aligning downward — schema to match the authority layer — resolves it. Aligning upward would require real presence and is not recommended.

## Not recommended

- A GBP for Gummidipoondi, Tada, Sullurupeta, Ponneri or the airport.
- Any address that is not a staffed, signed, verifiable premises.
- A second Chennai profile under a variant name.
