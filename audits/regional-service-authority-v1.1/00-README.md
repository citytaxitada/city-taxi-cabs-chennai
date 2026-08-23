# Regional Service Authority + Local Intent Coverage v1.1

Generated: 2026-08-23

Sources: `src/data/regionalAuthority.ts` (geography authority) and
`src/data/regionalIntents.ts` (internal intent layer).
Validator: `scripts/audit-regional-authority.mjs` (runs in `prebuild`).

## Locked owner decisions

1. Telangana removed from the regional state set — Hyderabad remains a SUPPORTED_DESTINATION only.
2. Pondicherry stays SUPPORTED_DESTINATION (no corridor promotion).
3. Nellore stays SUPPORTED_DESTINATION (no corridor promotion).
4. CORE_CORRIDOR pinned to 4: Gummidipoondi, Sri City, Tada, Sullurupeta.
5. Intent layer is INTERNAL ONLY — no MCP exposure in v1.1.
6. Eight zero-evidence candidates remain NOT_CLAIMED.
7. Knowledge-pack drift deferred.

## Files

| File | Contents |
|---|---|
| 01-authority-model.md | Hierarchy, node counts, evidence levels |
| 02-core-service-areas.md | CORE nodes and their first-party evidence |
| 03-core-corridors.md | The four corridors + directionality |
| 04-regional-scope.md | Regional states and the scope disclaimer |
| 05-supported-destinations.md | Destination index |
| 06-local-intent-coverage.md / .csv | Intent matrix per location |
| 07-reverse-route-coverage.md | Forward vs reverse evidence |
| 08-remaining-coverage-gaps.md | NOT_CLAIMED nodes and zero-evidence candidates |
| 09-implementation-decision.md | What shipped, what did not |
| validation-results.md | Validator output (written by the audit script) |
| authority-classification-matrix.csv | One row per authority node |
| evidence-register.csv | One row per evidence source |
