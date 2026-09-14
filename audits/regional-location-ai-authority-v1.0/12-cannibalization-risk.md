# 12 — Cannibalization and overlap risk

19 registered location pages (`11-page-audit.csv`). All 19 classify **KEEP**; none classify CONSOLIDATE or DE-EMPHASIZE.

## Sri City cluster — the only real overlap

Seven pages carry Sri City as primary location:

| Page | Distinct intent | Overlap verdict |
|---|---|---|
| `/sri-city` | SERVICE_AREA hub | hub — keep |
| `/sri-city-airport-transfer` | AIRPORT_TRANSFER | distinct |
| `/sri-city-corporate-cab` | CORPORATE | narrow |
| `/sri-city-employee-transport` | CORPORATE (recurring) | narrow |
| `/sri-city-executive-cab` | CORPORATE (single exec) | **overlaps `corporate-cab`** |
| `/sri-city-factory-visit-taxi` | INDUSTRIAL (visitor) | distinct |
| `/sri-city-vendor-transport` | INDUSTRIAL (supplier) | **overlaps `factory-visit`** |

Two soft overlaps: *executive cab* ↔ *corporate cab*, and *vendor transport* ↔ *factory visit taxi*. Measured harm today is **nil** — `/sri-city` holds position 7.0 and the cluster shows no query-level flapping in GSC. The correct action is to **monitor**, not consolidate; consolidation would forfeit indexed URLs for no measured gain.

## Forward vs reverse route pairs

Four corridor pairs (Gummidipoondi, Sri City, Tada, Sullurupeta) publish both directions. These are **different trips** with different distances and fares, and both directions are VERIFIED in `regionalAuthority`. Not cannibalization. Reverse pages draw impressions with zero clicks — a demand fact, not an overlap fact.

## Duplicate slug watch

`/sullurpet` and `/sullurupeta` both resolve to Sullurupeta content. This is an alias pair, not a competing page — but it is the one item worth confirming canonicalises to a single URL. **Flagged for verification only; no change made** (canonicals are out of scope for this audit).

## Risk of *future* cannibalization

The 36 queries with no owning page (`04`) are the cannibalization risk of tomorrow. Creating a page per query would produce exactly the mass-location-page pattern this audit prohibits. See `14` for intent-ownership assignment instead.
