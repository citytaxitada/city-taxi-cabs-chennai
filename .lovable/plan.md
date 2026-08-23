# Regional Service Authority + Local Intent Coverage v1.1 — Approved Build Scope

## 0. Owner Decisions (locked)

1. **Telangana → REMOVE** from `REGIONAL_STATE_SEEDS`; Hyderabad stays a SUPPORTED_DESTINATION only.
2. **Pondicherry → SUPPORTED_DESTINATION** (no corridor promotion).
3. **Nellore → SUPPORTED_DESTINATION** (no corridor promotion).
4. **CORE_CORRIDOR stays exactly 4**: Gummidipoondi, Sri City, Tada, Sullurupeta.
5. **Intent layer is INTERNAL ONLY** — no MCP exposure in v1.1 (§7 deferred).
6. Eight zero-evidence candidates remain **NOT_CLAIMED**.
7. Knowledge-pack drift (Risk 4) is **deferred** — not in scope.



## 1. Current Architecture Assessment

- `src/data/regionalAuthority.ts` (535 lines) is a pure, build/server-time data module: imports only `canonicalFacts.ts` and `businessFacts.ts`; no React, no browser APIs, no fetch, no new dependencies.
- Authority nodes are route-derived, not hand-listed: destinations and regional states are computed from `canonicalRouteFacts`, whose IDs come from `toRouteId(allRoutes[].id)` plus two pinned airport facts (`CHENNAI_AIRPORT_SRI_CITY`, `CHENNAI_AIRPORT_PONDICHERRY`).
- `AUTHORITY_HIERARCHY` is fixed and non-invertible; `REGIONAL_SCOPE_DISCLAIMER` denies blanket state coverage.
- Corridors are modelled as distinct nodes (`corridor:chennai-sricity`) with `origin`/`destination`, separate from destination nodes of the same name.
- Validator `scripts/audit-regional-authority.mjs` runs 18 checks in `prebuild`, failing with `REGIONAL_AUTHORITY_CONSISTENCY_FAILURE`.
- Only consumer: `src/lib/mcp/tools/get-service-area.ts`. Nothing under `src/components`, `src/pages`, `src/hooks`, `src/App.tsx` or `src/main.tsx` imports `src/lib/mcp` at all.

## 2. Existing Regional Authority Findings

**A. Active node counts** — CORE 2, CORE_CORRIDOR 4, REGIONAL 5, SUPPORTED_DESTINATION 49, NOT_CLAIMED 2 (total 62).

**B. Coverage** — CORE: Chennai, MAA. Corridors: Chennai→Gummidipoondi, →Sri City, →Tada, →Sullurupeta. States: Tamil Nadu (37 routes), Andhra Pradesh (7), Puducherry (4), Karnataka (2), Telangana (1). 49 destinations derived from the published route dataset.

**C. Telangana — FINDING (MEDIUM).** Telangana is **still active**: `REGIONAL_STATE_SEEDS` (line 411) includes it and it survives the `routeIds.length > 0` filter via the Hyderabad route, emitting `evidenceLevel: MEDIUM`. It was not in the approved state list and has not been removed.

**D. MCP** — `get_service_area` already exposes `serviceAuthority` (from `regionalAuthoritySummary()`), additive only: unchanged tool name, empty `inputSchema`, all pre-existing fields retained. 18 tools in both source and the generated edge bundle; the bundle carries only the current CID `13392160875195607514`.

**E. Client isolation** — intact. No import path reaches booking, pricing, serviceability, React or browser runtime.

## 3. 18 Corridor Evidence Matrix

Legend: RID = canonical route ID exists (derived from `allRoutes`); Fwd = forward canonical fact; Rev = dedicated reverse page/route in `src/App.tsx`; KP = v3.x knowledge pack.

| # | Corridor | RID | Fwd | Rev page | KP / hub | Recommended | Evidence |
|---|---|---|---|---|---|---|---|
| 1 | Chennai → Gummidipoondi | CHENNAI_GUMMIDIPOONDI | yes | yes | yes (only registered forward pack) | CORE_CORRIDOR | HIGH |
| 2 | Chennai → Sri City | CHENNAI_SRICITY | yes | yes | 7 hub pages | CORE_CORRIDOR | HIGH |
| 3 | Chennai → Tada | CHENNAI_TADA | yes | yes | reverse content | CORE_CORRIDOR | HIGH |
| 4 | Chennai → Sullurpeta | CHENNAI_SULLURUPETA | yes | yes | `/sullurupeta`, `/sullurpet` | CORE_CORRIDOR | HIGH |
| 5 | Chennai → Ponneri | none | no | no | no | NOT_CLAIMED | UNVERIFIED |
| 6 | Chennai → Kavaraipettai | none | no | no | no | NOT_CLAIMED | UNVERIFIED |
| 7 | Chennai → Karanodai | none | no | no | no | NOT_CLAIMED | UNVERIFIED |
| 8 | Chennai → Thiruvallur | none | no | no | no | NOT_CLAIMED | UNVERIFIED |
| 9 | Chennai → Sriperumbudur | CHENNAI_SRIPERUMBUDUR | yes | no | no | SUPPORTED_DESTINATION | LOW |
| 10 | Chennai → Pondicherry | CHENNAI_PONDICHERRY (+ airport fact) | yes (PUBLISHED) | yes | 4 dedicated pages, Pondy AI stack | CORE_CORRIDOR candidate — **decision required** | HIGH |
| 11 | Chennai → Kanchipuram | CHENNAI_KANCHIPURAM | yes | no | no | SUPPORTED_DESTINATION | LOW |
| 12 | Chennai → Mahabalipuram | CHENNAI_MAHABALIPURAM | yes | no | no | SUPPORTED_DESTINATION | LOW |
| 13 | Chennai → Chengalpattu | none | no | no | no | NOT_CLAIMED | UNVERIFIED |
| 14 | Chennai → Tirupati | CHENNAI_TIRUPATI | yes | no | 2 dedicated pages + fare page | SUPPORTED_DESTINATION (elevate only with owner evidence) | MEDIUM |
| 15 | Chennai → Sri Kalahasthi | none | no | no | no | NOT_CLAIMED | UNVERIFIED |
| 16 | Chennai → Nellore | CHENNAI_NELLORE | yes | yes | reverse content | CORE_CORRIDOR candidate — **decision required** | MEDIUM |
| 17 | Chennai → Naidupeta | none | no | no | no | NOT_CLAIMED | UNVERIFIED |
| 18 | Chennai → Guntur | none | no | no | no | NOT_CLAIMED | UNVERIFIED |

Eight candidates (5, 6, 7, 8, 13, 15, 17, 18) have **no route ID, no canonical fact and no page** and must stay NOT_CLAIMED. No route IDs are to be invented to close these gaps.

## 4. Local Intent Coverage Matrix

V = VERIFIED, P = PARTIAL, U = UNVERIFIED. Columns: LS = LOCAL_SERVICE, LD = LOCAL_DISCOVERY, OB = ORIGIN_BOOKING, DB = DESTINATION_BOOKING, OUT = OUTBOUND_ROUTE, IN = INBOUND_ROUTE, NM = NEAR_ME, AT = AIRPORT_TRANSFER, OS = OUTSTATION.

| Location | LS | LD | OB | DB | OUT | IN | NM | AT | OS |
|---|---|---|---|---|---|---|---|---|---|
| Sullurpeta | P | V | V | V | V | V | U | P | V |
| Nellore | P | V | V | V | V | V | U | P | V |
| Tirupati | U | V | P | V | V | U | U | P | V |
| Tada | P | V | V | V | V | V | U | P | V |
| Gummidipoondi | P | V | V | V | V | V | U | P | V |
| Sri City | V | V | V | V | V | V | U | V | V |
| Ponneri | U | U | U | U | U | U | U | U | U |
| Kavaraipettai | U | U | U | U | U | U | U | U | U |
| Karanodai | U | U | U | U | U | U | U | U | U |
| Guntur | U | U | U | U | U | U | U | U | U |

Rules applied: ORIGIN_BOOKING is only VERIFIED where a reverse page/route exists; INBOUND_ROUTE requires a reverse surface (present for Gummidipoondi, Sri City, Tada, Sullurupeta, Nellore, Pondicherry only); AIRPORT_TRANSFER is VERIFIED only for Sri City and Pondicherry (the two pinned airport facts) and PARTIAL elsewhere; LOCAL_SERVICE is at most PARTIAL without a first-party operating record; **NEAR_ME is UNVERIFIED everywhere** — see §9. Query phrases such as "cabs in Ponneri" are legitimate user needs but carry no service evidence today and must not be converted into coverage.

**NEAR_ME safety (§9 answer):** represent it as `intentType: NEAR_ME` with `presence: "SERVICE_AREA_ONLY"` and `physicalPresence: false`, never as a location node, never with an address, `geo`, `LocalBusiness` or branch semantics. It is a discovery intent served from Chennai dispatch, not a local base.

## 5. South India Scope

- Active regional states today: **Tamil Nadu, Andhra Pradesh, Puducherry, Karnataka, Telangana**.
- **Telangana has NOT been removed** — it remains an active REGIONAL node. Recommendation: remove the seed (owner decision) or keep with explicit owner confirmation of the Hyderabad service.
- Karnataka is verified only through 2 canonical routes (Bangalore, Mysore) — keep at MEDIUM, destination-scoped.
- No scope beyond these; "South India" stays a NOT_CLAIMED descriptor. No blanket coverage.

## 6. Recommended Data Model

Smallest safe extension — a **separate, dependent module `src/data/regionalIntents.ts`**, not a widening of `regionalAuthority.ts` and not a new geography registry:

```text
LocationIntent {
  id                 // stable, e.g. intent:sullurupeta:INBOUND_ROUTE
  intentType         // LOCAL_SERVICE | LOCAL_DISCOVERY | ORIGIN_BOOKING |
                     // DESTINATION_BOOKING | OUTBOUND_ROUTE | INBOUND_ROUTE |
                     // NEAR_ME | AIRPORT_TRANSFER | OUTSTATION
  authorityNodeId    // MUST resolve via getAuthorityNode()
  routeId | null     // MUST exist in canonicalRouteFacts
  direction          // FORWARD | REVERSE | NONE
  evidenceSources[]  // repo paths / route IDs / registered page URLs
  status             // VERIFIED | PARTIAL | UNVERIFIED
  physicalPresence   // always false unless a branch record backs it
  lastVerified
}
```

Plus a `CorridorDirectionality` record on corridor nodes: `forwardStatus`, `reverseStatus`, `forwardRouteId`, `reverseRouteId`, `evidenceSources[]` — reverse defaults to `UNVERIFIED` and is never inferred from the forward route.

Why a separate file: `regionalAuthority.ts` stays the single geography authority and `canonicalFacts.ts` the single commercial authority; intents are a derived, referencing layer that cannot become a competing source of truth. **No fare, distance, toll, permit, GST, parking or bata value may appear in the intent layer.**

## 7. MCP Compatibility Plan

`get_service_area` can safely carry it: name unchanged, `inputSchema` stays `{}`, all existing fields keep type and meaning, 18 tools preserved, transport/auth/CORS untouched. Add one additive key inside the existing `serviceAuthority` object — `locationIntents` (compact, stripped, VERIFIED/PARTIAL only, with `physicalPresence: false` explicit). UNVERIFIED intents stay internal to the build-time layer. If payload size or contract equivalence cannot be proven, keep the intent layer internal and skip the MCP surface entirely.

## 8. Validator Plan

Extend `scripts/audit-regional-authority.mjs` (same failure identifier `REGIONAL_AUTHORITY_CONSISTENCY_FAILURE`) with: duplicate `(authorityNodeId, intentType, direction)` triples; intent referencing a nonexistent authority node; intent referencing a routeId absent from `canonicalRouteFacts`; `reverseStatus: VERIFIED` without a reverse route ID **and** a registered reverse page in `scripts/lib/route-inventory.mjs`; any `NEAR_ME` or `LOCAL_SERVICE` intent with `physicalPresence: true` lacking a branch record in `serviceLocations.ts`/`businessFacts.ts`; VERIFIED intent on a NOT_CLAIMED node; UNVERIFIED intent exposed in the MCP-visible payload; corridor/destination mapping mismatch (corridor destination not present as a destination node); intent count drift versus node count.

## 9. Performance Protection

Build-time/server-side only: no client import, no React, no browser API, no runtime fetch, no provider or hydration change, no critical-path change. Consumers are limited to the validator, the report generator and the server-side MCP bundle. Verified by an import-graph check plus the existing `audit-perf-budget.mjs` gate against `audits/perf-budget-baseline.json`. Any detected client import is a HIGH-PRIORITY BLOCKER. No WebMCP, no `ai-catalog.json`.

## 10. Booking Protection

Direction stays `canonicalFacts → booking` and `canonicalFacts + authority → AI/search`. The intent layer must never be imported by booking UI, booking form logic, fare calculation, vehicle selection, serviceability, confirmation, cancellation or lead routing. A validator failure must remain incapable of blocking a booking. Enforced by a grep-based import guard in the validator over `src/components`, `src/pages`, `src/hooks`, `src/App.tsx`, `src/main.tsx`.

## 11. Files Expected to Change (at build time, not now)

- `src/data/regionalIntents.ts` (new, data-only)
- `src/data/regionalAuthority.ts` (corridor directionality fields; Telangana seed decision)
- `scripts/audit-regional-authority.mjs` (new checks + import guard)
- `scripts/report-regional-authority.mjs` (v1.1 reports)
- `src/lib/mcp/tools/get-service-area.ts` (one additive key, only if §7 holds)
- `audits/regional-service-authority-v1.1/` — README, authority-model, core-service-areas, core-corridors, regional-scope, supported-destinations, local-intent-coverage, reverse-route-coverage, validation-results, remaining-coverage-gaps, implementation-decision

## 12. Files Explicitly Not to Change

`src/lib/pricing.ts`; all commercial values in `src/data/canonicalFacts.ts`; `src/data/allRoutes.ts`; booking components, forms, serviceability and lead routing; any UI or page; `src/main.tsx`, `src/App.tsx`, providers, hydration; `index.html`; `vite.config.ts` bundling behaviour; the generated `supabase/functions/mcp/index.ts` (regenerate only); no new pages or routes; no WebMCP; no `ai-catalog.json`; no new dependencies.

## 13. Verification Plan

`node scripts/audit-regional-authority.mjs` (all checks green) · `node scripts/audit-commercial-facts.mjs` (41/41) · `node scripts/audit-mcp-fact-consistency.mjs` · `npx vitest run src/lib/mcp` · `bun run build` with `audit-perf-budget.mjs` compared to baseline · MCP `tools/list` = 18 and one `get_service_area` diff proving additive-only fields · import-graph grep proving zero client reachability.

## 14. Risks / Blockers

1. **Telangana still active (MEDIUM)** — unapproved regional claim; owner decision needed before v1.1 ships.
2. **Corridor promotion decisions (MEDIUM)** — Pondicherry and Nellore satisfy the corridor evidence bar (canonical fact + reverse surface + dedicated pages); promoting them changes CORE_CORRIDOR from 4 to 6 and needs owner sign-off to avoid diluting "core".
3. **Eight zero-evidence candidates (HIGH if forced)** — Ponneri, Kavaraipettai, Karanodai, Thiruvallur, Chengalpattu, Sri Kalahasthi, Naidupeta, Guntur have no route, fact or page. Representing them as anything but NOT_CLAIMED would fabricate coverage.
4. **Knowledge-pack drift (LOW)** — only `chennai-to-gummidipoondi-taxi` is registered in `forwardRouteKnowledgeSlugs.ts` although other v3.1 assets exist, so pack-based evidence is understated.
5. **NEAR_ME semantics (MEDIUM if mishandled)** — must never imply a local branch, address or fleet base.
6. **MCP payload growth (LOW)** — additive fields enlarge the `get_service_area` response; cap to VERIFIED/PARTIAL intents.

## 15. Final Recommendation

**APPROVED FOR NARROW BUILD.** Scope: remove Telangana, keep the four existing core corridors, keep Pondicherry and Nellore as SUPPORTED_DESTINATION, add internal `regionalIntents.ts` with forward/reverse/local/near-me semantics, extend the validator, regenerate v1.1 reports. No MCP intent exposure, no client, booking or commercial change, no knowledge-pack work.
