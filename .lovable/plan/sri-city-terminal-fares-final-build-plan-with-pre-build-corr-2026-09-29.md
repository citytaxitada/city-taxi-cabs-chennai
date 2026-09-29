# Sri City Terminal Fares — Final Build Plan (with pre-build corrections)

Add owner-confirmed fixed, all-inclusive one-way fares for three Chennai terminals to and from Sri City. Both directions quote the same price. A general "Chennai to Sri City" trip is still priced per km.

## Fare matrix (owner-confirmed)

| Route ID | Terminal | Sedan | SUV | Innova Crysta | Tempo Traveller |
|---|---|---|---|---|---|
| MAS_SRI_CITY | MGR Chennai Central | ₹3,000 | ₹4,500 | ₹5,500 | ₹10,500 |
| CBMT_SRI_CITY | Koyambedu CMBT | ₹3,000 | ₹4,500 | ₹5,500 | ₹10,500 |
| KILAMBAKKAM_SRI_CITY | Kilambakkam Bus Stand | ₹3,500 | ₹5,500 | ₹6,000 | ₹11,500 |

All three are all-inclusive: toll, permit, GST, parking and driver bata.

## Distance safety rule

The 70 km, 75 km and 120 km figures are not verified, so they are **not** added to PUBLISHED_DISTANCES. Pages won't show them as canonical distances either.

## Changes

1. `src/data/canonicalFacts.ts`: add the three IDs to PUBLISHED_PINS (all four vehicles), ALL_INCLUSIVE_ROUTES and PUBLISHED_FIXED_ONE_WAY_ROUTES. Don't add them to PUBLISHED_DISTANCES.
2. `src/lib/pinnedFare.ts`: add terminal matchers, placed before the generic Chennai matchers. Both directions resolve to the same fare.
   - MAS: `/mgr\s*central|chennai\s*central|\bmas\b|central\s*railway/i`
   - CBMT (corrected): `/koyambedu|\bcmbt\b|\bcmt\b|mofussil\s*bus\s*terminus/i`
   - KILAMBAKKAM: `/kilambakkam|kcbt|kalaignar\s*centenary/i`
   - Paired with `/sri\s*city/i`
3. `src/data/inclusionCopy.ts`: add the same three pairs to ALL_INCLUSIVE_PAIRS, using the same corrected CBMT regex.
4. `src/pages/SriCity.tsx`: the MGR Central card (about line 468) lists the four MAS fares, marked all-inclusive. Add a small terminal-fares block for all three hubs, with no distances. Rewrite the FAQ at about line 234 so "all-inclusive" covers only the MAA, MAS, CMBT and Kilambakkam fixed fares. General Chennai trips stay per km, with tolls charged at actual cost.
5. `src/data/clusterLegFacts.ts`: add the three legs with fares, `bidirectional: true`, and distance/drive time shown as "not published" (no invented km).
6. `public/llms.txt`: list the four all-inclusive Sri City corridors (MAA, MAS, CMBT, Kilambakkam).
7. `scripts/audit-p0-truth-sync.mjs`:
   - Remove the overbroad 43m ban on the MAS wording.
   - Add Check 44:
     - 44a: all three IDs are in PUBLISHED_PINS with the exact matrix.
     - 44b: all three IDs are in ALL_INCLUSIVE_ROUTES.
     - 44c (corrected): load the canonical data object and assert that `PUBLISHED_DISTANCES.MAS_SRI_CITY`, `.CBMT_SRI_CITY` and `.KILAMBAKKAM_SRI_CITY` are all `undefined`. No file-wide regex bans.
     - 44d: a generic "Chennai" to "Sri City" trip gets no pinned fare.
     - 44e: inclusionCopy pairs mirror the three IDs.
8. New `src/lib/__tests__/sriCityTerminals.test.ts`:
   - Forward and reverse quotes are equal for all vehicles.
   - "CMBT", "CMT" and "Koyambedu" all match CBMT_SRI_CITY.
   - Terminal trips get the all-inclusive note.
   - A generic Chennai to Sri City trip gets no pinned fare.
   - The distances are undefined.

## Preserved

Pricing engine, all existing pins (MAA to Sri City, Pondicherry, Tirupati/Tirumala, Gummidipoondi), Crysta/Hycross tariffs, speed work and attribution tracking.

## Validation

`node scripts/audit-p0-truth-sync.mjs`, `bun run test`, `bun run build`.

The final report will cover:
- Route IDs and the fare matrix
- All three routes are all-inclusive
- Forward and reverse quotes match
- A generic Chennai to Sri City trip stays unpinned
- No terminal distance was added
- Audit, test and build results
