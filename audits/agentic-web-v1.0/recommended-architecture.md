# Recommended Architecture (Design Only — Not Implemented)

## 1. One canonical fact layer, three consumers

The core defect this audit found is not a missing capability — it is that City Cabs publishes
fares from two independent systems into three channels.

Current (defective):

```text
pricing.ts ─────► booking engine, quotation, route pages, compare_vehicle_options
allRoutes.ts ───► MCP get_route_fare / list_routes / search_routes      (hardcoded bands)
llms.txt ───────► hand-written fares                                     (third set of numbers)
```

Target:

```text
                 ┌─────────────────────────────┐
                 │  CANONICAL FACT LAYER       │
                 │  pricing.ts  (calculation)  │
                 │  routeFacts  (distance,     │
                 │   duration, slug, canonical)│
                 │  businessFacts / airportFacts│
                 │  provenance (source, dates) │
                 └──────────────┬──────────────┘
             ┌──────────────────┼──────────────────┐
             ▼                  ▼                  ▼
   HUMAN SURFACES        SERVER MCP           WEBMCP (future)
   pages, JSON-LD,       18 read-only         read-only in-page
   prerender, llms.txt   tools                tools
```

Rules:
- `allRoutes.ts` keeps geography (distance, duration, slug) and **stops carrying fares**.
- Every fare on every surface is produced by `pricing.ts`.
- Canonical URLs are produced by one helper, never string-built per call site (this is exactly
  what caused the `chennai-to-chennai-pondicherry-taxi` defect).
- `llms.txt` is generated from the fact layer at build time rather than hand-maintained.

## 2. Fact-record shape (extends the existing provenance layer)

```ts
type FactRecord<T> = {
  factId: string;              // "fare:chennai-pondicherry:sedan:oneway"
  factType: "fare" | "distance" | "policy" | "identity" | "reputation" | "operational";
  value: T;
  status: "published" | "estimated" | "needs_source";
  source: SourceKey;           // existing SOURCES registry
  sourceUrl: string | null;    // never fabricated — existing discipline retained
  validFrom: string;           // ISO date — NEW, currently absent everywhere
  validUntil: string | null;   // NEW
  lastVerified: string;        // per fact, not per module
  confidence: "high" | "medium" | "low";
};
```

`published` vs `estimated` is the field that lets an agent quote City Cabs safely. `validFrom` is
what lets an agent say "as of". Neither exists today.

## 3. Server MCP evolution

Keep the current posture: public, unauthenticated, read-only, no database access, static facts.
Changes worth making, in order of value:

1. Route every fare tool through the canonical layer.
2. Produce canonical URLs from the shared helper (fixes D-1).
3. Refresh identity provenance to the confirmed CID (fixes D-2).
4. Add `outputSchema` to each tool so clients can validate responses.
5. Return `validFrom` / `lastVerified` / `status` per fact rather than a single module date.
6. Declare the function's public posture explicitly in `supabase/config.toml`.
7. Add lightweight request counting before considering registry publication.

Not recommended: authentication (there is no private data), database access (would convert a
static, cacheable, safe surface into a live one), or any write tool.

## 4. WebMCP layer (if approved)

- Imperative, `document.modelContext.registerTool`, feature-detected, lazily loaded post-`load`.
- Reads the same in-page canonical layer; **no cross-origin call to the MCP endpoint**.
- The eight read-only tools listed in `webmcp-audit.md`.
- Declarative booking-form coverage stays out of scope until human confirmation is designed.
- Consequence accepted: "WebMCP form coverage" remains N/A in Lighthouse. That is honest.

## 5. Discovery layer

- `llms.txt`: add an MCP section, correct the fares, add effective dates.
- A human/agent-readable MCP documentation route.
- Optionally a static `.well-known/mcp.json`.
- Registry publication only as a separate, explicitly approved decision.

## 6. What NOT to build

| Rejected | Reason |
|---|---|
| MCP tools that read the database | destroys the current zero-exposure guarantee for no gain |
| Any booking/mutation tool, server or browser | unconfirmed agent-created bookings |
| `navigator.modelContext` or a WebMCP polyfill | deprecated surface / dead weight |
| Third-party agent SDKs | render-blocking risk, no benefit |
| Duplicating fares into new agent-only files | that is the disease, not the cure |
| Registry publication in this phase | out of scope by instruction |
