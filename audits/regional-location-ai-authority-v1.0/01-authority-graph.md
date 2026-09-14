# 01 — Location Authority Graph

## Precedence (highest wins)

```text
1. src/data/regionalAuthority.ts     ← the only coverage authority
     coreServiceAreas   : core:chennai, core:maa-airport
     coreCorridors      : chennai→gummidipoondi | sricity | tada | sullurupeta
                          (each VERIFIED forward + reverse)
     destinationScopes  : scope:kerala = DROP_OFF_ONLY
     NON_OPERATING      : Kerala, Telangana
     AUTHORITY_HIERARCHY: CORE > CORE_CORRIDOR > REGIONAL > SUPPORTED_DESTINATION
        |
2. src/data/regionalIntents.ts       ← which intent may be emitted per place
     locationIntents            : Sullurupeta, Nellore, Tirupati, Tada,
                                  Gummidipoondi, Sri City, Pondicherry
     unclaimedIntentCandidates  : Ponneri, Kavaraipettai, Karanodai, Thiruvallur,
                                  Chengalpattu, Sri Kalahasthi, Naidupeta, Guntur
     NEAR_ME_DISCLAIMER         : no local office/base/address outside Chennai
        |
3. src/data/canonicalFacts.ts        ← distance / fare / canonical URL per route
        |
4. src/data/businessFacts.ts         ← NAP, HQ, branches
        |
5. Consumers (must never introduce a new claim)
     index.html head schema  ·  prerender blocks  ·  route + locality pages
     src/lib/mcp/*           ·  public/llms.txt   ·  chatbot / voice copy
```

## Where the graph is currently violated

| Consumer | Violation | Layer contradicted |
|---|---|---|
| `index.html` `areaServed` (two lists) | introduces Ponneri, Kavaraipettai, Gudur, Redhills, Meenambakkam, South India | 1 + 2 |
| `index.html` `#servicearea` GeoShape | polygon description names Ponneri and Gudur; polygon bounds exceed the claimed corridor | 1 |
| `src/lib/mcp/serviceLocations.ts` | Ponneri listed as a service location | 2 |
| `src/pages/Contact.tsx` | "Branch Office" wording near corridor towns | 2 (`NEAR_ME_DISCLAIMER`) |
| 9 prose surfaces | "across South India" | 1 (`notClaimed#gap:south-india-blanket`) |

Direction of the error is consistent: **consumers claim more than the authority grants.** No case was found where a consumer claims less.

## Producer inventory

`02-producer-inventory.csv` holds 915 rows of `location × file × producerKind × claimSource`. `claimSource = derived` means the surface reads from layers 1–4; `hardcoded-or-prose` means the location name is written literally and can drift. Every P0 above sits in a `hardcoded-or-prose` row.
