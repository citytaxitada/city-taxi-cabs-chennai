# Regional Service Authority + Local Intent Coverage v1.1 — Validation Results

Generated: 2026-12-18
Checks: 48 · Passed: 48 · Failed: 0

Nodes: 62 total — 2 CORE, 4 CORE_CORRIDOR, 4 REGIONAL, 50 SUPPORTED_DESTINATION, 2 NOT_CLAIMED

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
| 19 | CORE_CORRIDOR count pinned to 4 (owner decision v1.1) | PASS | 4: Chennai → Gummidipoondi, Chennai → Sri City, Chennai → Tada, Chennai → Sullurupeta |
| 20 | Telangana is not claimed as a REGIONAL state | PASS | Tamil Nadu, Andhra Pradesh, Puducherry, Karnataka |
| 21 | Pondicherry stays SUPPORTED_DESTINATION (not promoted to CORE_CORRIDOR) | PASS | — |
| 22 | Nellore stays SUPPORTED_DESTINATION (not promoted to CORE_CORRIDOR) | PASS | — |
| 23 | Every corridor declares directionality | PASS | — |
| 24 | VERIFIED reverse direction requires a reverse route ID or a registered reverse page | PASS | — |
| 25 | VERIFIED forward direction requires a canonical route fact | PASS | — |
| 26 | Every corridor destination exists as a destination node | PASS | — |
| 27 | Intent layer is non-empty | PASS | 63 intents |
| 28 | No duplicate (node, intentType, direction) triple | PASS | — |
| 29 | Every intent resolves to an existing authority node | PASS | — |
| 30 | Every intent routeId exists in canonicalFacts | PASS | — |
| 31 | No intent claims a physical presence | PASS | — |
| 32 | NEAR_ME / LOCAL_SERVICE never imply a local branch | PASS | — |
| 33 | No NEAR_ME intent is VERIFIED (no first-party local base) | PASS | — |
| 34 | No VERIFIED intent on a NOT_CLAIMED node | PASS | — |
| 35 | Intent count matches locations x intent types | PASS | 63 intents across 7 node(s) |
| 36 | Zero-evidence candidates emit no intents | PASS | — |
| 37 | Zero client/booking imports of the authority or intent layer | PASS | — |
| 38 | Intent layer is not exposed through MCP (v1.1 internal only) | PASS | — |
| 39 | No non-operating state is REGIONAL | PASS | Tamil Nadu, Andhra Pradesh, Puducherry, Karnataka |
| 40 | Kerala is absent from businessFacts.primaryStates | PASS | Tamil Nadu, Andhra Pradesh, Karnataka, Puducherry |
| 41 | Kerala exists as a DROP_OFF_ONLY destination scope | PASS | DROP_OFF_ONLY |
| 42 | Kerala origin and local service are NOT_SUPPORTED | PASS | NOT_SUPPORTED/NOT_SUPPORTED |
| 43 | Kerala drop-off origins limited to operating states | PASS | Tamil Nadu, Andhra Pradesh, Karnataka |
| 44 | Destination scopes carry no commercial data (fare/distance/route/url) | PASS | scope:kerala |
| 45 | Every physicalOperatingLocation is backed by a businessFacts branch | PASS | corridor:chennai-gummidipoondi, corridor:chennai-sricity, corridor:chennai-tada, destination:chennai_gummidipoondi, destination:chennai_sricity, destination:chennai_tada |
| 46 | Sri City is a physical operating location | PASS | corridor:chennai-gummidipoondi, corridor:chennai-sricity, corridor:chennai-tada, destination:chennai_gummidipoondi, destination:chennai_sricity, destination:chennai_tada |
| 47 | Physical presence never implies CORE | PASS | — |
| 48 | Sri City corridor remains classified CORE_CORRIDOR and never CORE | PASS | corridor:chennai-sricity:CORE_CORRIDOR, destination:chennai_sricity:SUPPORTED_DESTINATION |
