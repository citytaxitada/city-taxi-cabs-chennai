# External Entity & AI Authority Audit v1.0

Run date: 2026-08-27 (UTC). **AUDIT ONLY** — no source code, public files, metadata, schema, sitemap, robots, MCP, database, profile, listing, redirect, backlink or deployment change was made. The only writes in this task are the markdown reports in this directory.

## Baseline

- Gemini benchmark (`audits/ai-citation-benchmark-v1.0/`): 24 live queries → 1 `cabschennai.in` citation (Sri City → Chennai), 0 brand mentions; `citytaxi.co.in` retrieved 3×.
- Frozen first-party baseline: `canonicalFacts.ts`, `regionalAuthority.ts`, `businessFacts.ts`, `officialProfiles.ts`.

## Evidence classes used

OBSERVED (directly seen in this run) · VERIFIED (cross-checked against a second independent observation) · INFERRED (reasoned from observed evidence, labelled as such) · NOT DETERMINABLE (signal not publicly obtainable). Prior-audit artefacts are cited as PRIOR AUDIT where reused.

## Sources exercised this run

| Source | What was read |
|---|---|
| Live fetches | cabschennai.in `/`, `/contact`; citytaxi.co.in `/` (301 → www), www home, `/contact` |
| Google Maps (public panels, signed out) | Search-resolved panels for "City Cabs Chennai", "City Taxi" Pazhavanthangal, "City Taxi" Gummidipoondi |
| Semrush (supporting evidence only) | Backlink profiles + domain comparison for both domains; Savaari snapshot |
| Web search | Independent mentions of both brand names, both domains, corridor locations |
| First-party repo (read-only) | `src/data/officialProfiles.ts`, `businessFacts.ts` |

## Headline findings

1. **CID conflict (P0).** The live Google place for "City Cabs Chennai" resolves to feature `0x3a526532bf3eeee7:0xd0e01104f9f362cf` = CID **15051048667743216335** (`/g/11km_r88s8`), but the first-party registry in `officialProfiles.ts` records **13392160875195607514** as the canonical CID. All three registered CIDs differ from the live-resolved feature IDs. See `google-maps-business.md`.
2. **Entity fragmentation is real but partially intentional (P1).** Two brands, two domains, three Google place entities, shared phone/Facebook/X, different addresses. External corroboration is split across both names. See `entity-identity.md`.
3. **Corridor corroboration belongs almost entirely to "City Taxi" (P1).** Gummidipoondi, Sri City and Tada have third-party directory/UENI/Maps evidence under the City Taxi name; "City Cabs Chennai" external evidence is Chennai-centred. This is the strongest observable correlate of the 3:1 Gemini retrieval asymmetry. See `geographic-corroboration.md`, `sibling-domain-analysis.md`.
4. **Backlink profile gap (P1).** cabschennai.in: 25 links / 3 referring domains (AS 9). citytaxi.co.in: 494 links / 99 referring domains (AS 10) — though ~50 links are from a self-described PBN (low-quality). Neither profile resembles the cited aggregators (Savaari: ~68k organic keywords). See `backlink-authority.md`.
5. **Kerala rule holds externally (no violation found).** No external source observed presenting City Cabs or City Taxi as a Kerala operator.

## Final classification (§27)

**F. MIXED** — weighted toward **B. EXTERNAL AUTHORITY GAP** and **C. DISCOVERY/CORROBORATION GAP**, with a real **D. SIBLING-DOMAIN** dimension (fragmented, not necessarily conflicting) and an unresolved **A. ENTITY** defect (the CID conflict). Retrieval variability (E) is present but is not the dominant explanation for corridor queries, where the external evidence itself is asymmetric. See `gap-register.md` for the layered chain: entity ambiguity → external authority weakness → domain/sibling fragmentation → geographic corroboration weakness → retrieval variability.

## Deliverables

`entity-identity.md` · `google-maps-business.md` · `official-profiles.md` · `external-citations.md` · `geographic-corroboration.md` · `sibling-domain-analysis.md` · `backlink-authority.md` · `competitor-observations.md` · `ai-retrieval-analysis.md` · `gap-register.md` · `recommendations.md`

## Attestation

No production change of any kind was made or is authorized by this audit. No recommendation in `recommendations.md` is to be implemented until `gap-register.md` and `recommendations.md` have been reviewed and separately approved.
