# Verified unchanged (audited, no repair required)

- **Chennai to Hosur = 305 km / ₹5,200 sedan.** Already canonical in `canonicalFacts.ts`, `allRoutes.ts`, `routeContent.ts`, `public/llms.txt`, the MCP edge bundle and the SEOHead snapshot. No 45 km value remains for this fact.
- **Kerala = DROP_OFF_ONLY from TN / AP / KA.** `index.html` intro, `llms.txt`, `serviceNetworkContent.ts`, `businessFacts.ts` and the MCP mirror all state drop-off-only, no Kerala origin, no Kerala local service, no Kerala branch. Remaining Kerala strings in `districtKnowledge.ts` / `localityKnowledge.ts` are geographic facts (borders, neighbouring districts, nearest airports), not service claims — correctly left in place.
- **Pondicherry = 150 km · Sedan ₹3,200 · SUV ₹4,800 · Crysta ₹5,500, all-inclusive.** Unchanged, asserted by `audit-commercial-facts.mjs`.
- **MAA to Sri City = 90 km · Sedan ₹3,000 · SUV ₹4,500 · Crysta ₹5,500, all-inclusive.** Unchanged pinned record; all public surfaces now agree with it.
- **CORE = Chennai + MAA only. CORE_CORRIDOR = Gummidipoondi, Sri City, Tada, Sullurpeta (exactly 4).** Pondicherry and Nellore remain SUPPORTED_DESTINATION. Verified by `audit-regional-authority.mjs` (48/48).
- **Sri City physical operating presence** retained in `businessFacts.branches` and `physicalOperatingLocation`, classification still CORE_CORRIDOR (never promoted to CORE).
- **Local rental packages (4 hr/40 km, 8 hr/80 km, 12 hr/120 km)** are rental products, not route distances — untouched. The ₹2,800 figures found in `Sullurupeta.tsx` (12 hr/120 km package), `SriCity.tsx` (hotel price band) and Vellore/Mahabalipuram route fares are unrelated to Sri City route pricing and were correctly left alone.
- **No slug, route, MCP tool, booking, pricing-engine or dependency change.**
