# Regional Service Authority — Validation Results

Generated: 2026-08-23
Checks: 18 · Passed: 18 · Failed: 0

Nodes: 62 total — 2 CORE, 4 CORE_CORRIDOR, 5 REGIONAL, 49 SUPPORTED_DESTINATION, 2 NOT_CLAIMED

| # | Check | Result | Detail |
|---|-------|--------|--------|
| 1 | Unique node IDs | PASS | — |
| 2 | No duplicate geographic node | PASS | — |
| 3 | No duplicate corridor relationship | PASS | — |
| 4 | Exactly one valid classification per node | PASS | — |
| 5 | No ACTIVE node marked UNVERIFIED | PASS | — |
| 6 | No NOT_CLAIMED node exposed as active coverage | PASS | — |
| 7 | CORE remains narrow (<= 3 nodes) | PASS | 2 CORE node(s): Chennai, Chennai International Airport (MAA) |
| 8 | CORE is not assigned to destinations | PASS | core:chennai, core:maa-airport |
| 9 | Every ACTIVE node has >= 1 evidence source | PASS | — |
| 10 | HIGH evidence requires >= 3 first-party sources | PASS | — |
| 11 | Every CORE_CORRIDOR has a canonical route + a dedicated surface | PASS | — |
| 12 | All referenced routeIds exist in canonicalFacts | PASS | — |
| 13 | All canonical URLs resolve through canonicalFacts or the route inventory | PASS | — |
| 14 | No duplicate destination↔route association | PASS | — |
| 15 | No blanket state coverage without verified routes | PASS | — |
| 16 | Every REGIONAL state has >= 1 verified destination node | PASS | — |
| 17 | Regional scope disclaimer present | PASS | — |
| 18 | Hierarchy order preserved (CORE → CORE_CORRIDOR → REGIONAL → SUPPORTED_DESTINATION) | PASS | — |
