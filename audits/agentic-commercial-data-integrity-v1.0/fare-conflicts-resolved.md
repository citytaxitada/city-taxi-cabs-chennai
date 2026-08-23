
## Owner confirmation — 23 Aug 2026 (resolution pass)

Both previously blocked `UNRESOLVED_COMMERCIAL_FACT` entries are now resolved
by owner-published route cards and pinned as `PUBLISHED` in
`src/data/canonicalFacts.ts` (`PUBLISHED_PINS`, `PUBLISHED_DISTANCES`).

| Route | Distance | Sedan | SUV | Crysta | Inclusions |
|---|---|---|---|---|---|
| Chennai → Pondicherry | 150 km | ₹3,200 | ₹4,800 | ₹5,500 | toll, permit, GST, parking, driver bata — all included |
| Chennai Airport (MAA) → Sri City | 90 km | ₹3,000 | ₹4,500 | ₹5,500 | all included |

Surfaces synchronised: `canonicalFacts.ts`, `fareDestinations.ts`,
`chennaiLocalities.ts`, `pondyAiStacks.ts` (Chennai↔Pondicherry legs),
`allRoutes.ts` (Pondicherry browse/fare band pinned to the published fare),
`SriCity.tsx`, `public/llms.txt`, and the MCP fare tools.

Validator: `bun run audit:commercial-facts` — 41/41 blocking checks pass, zero
`UNRESOLVED_COMMERCIAL_FACT`. The route validation matrix now carries the full
column set (per-vehicle fare + status, inclusions, validFrom, lastVerified,
confidence, validationStatus).

Remaining REPORTED (non-blocking, unrelated routes): 11 `llms.txt` distance
drifts for estimate-only routes (Tirupati, Nellore, Sri City outstation,
Mahabalipuram, Coimbatore, Rameswaram, Kodaikanal, Ooty, Hosur, Hyderabad,
Tirunelveli). These are marketing-copy distances against the browse dataset and
require an owner decision, so they are recorded, not silently overwritten.
