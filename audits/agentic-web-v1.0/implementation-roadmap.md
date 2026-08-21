# Implementation Roadmap (Proposed — NOTHING EXECUTED)

Ordered by (correctness risk removed) ÷ (performance and blast radius). Each phase is
independently approvable and independently revertible. No phase may proceed until the previous
one has passed its gate.

## Phase A — Integrity fixes, server-side only (highest priority, zero client cost)

| # | Item | Files | Client perf cost | Risk |
|---|---|---|---|---|
| A1 | Fix `bookingUrl` / `canonicalUrl` slug construction so the MCP stops emitting `chennai-to-chennai-*` non-canonical URLs | `src/lib/mcp/tools/get-route-fare.ts` (+ any sibling that string-builds URLs) | 0 | low |
| A2 | Replace the retired CID `15051048667743216335` with `13392160875195607514` in MCP provenance | `src/lib/mcp/provenance.ts` | 0 | low |
| A3 | Redeploy the `mcp` function and re-verify `tools/list` + two `tools/call` | — | 0 | low |

**Gate A:** live probe shows every returned `canonicalUrl` resolves to a real prerendered route
page with a matching `<link rel=canonical>`, and no retired CID appears in any tool response.

## Phase B — Fare source of truth (highest business value, needs human sign-off)

| # | Item | Notes |
|---|---|---|
| B1 | Owner decision: is the `/sri-city` airport-leg **₹2,800** correct, or a survivor of the ₹2,800→₹3,000 sweep? | affects visible copy AND FAQ JSON-LD |
| B2 | Owner decision: Pondicherry is **150 km or 160 km**; sedan headline **₹3,000 or ₹3,200** | title vs llms.txt vs MCP |
| B3 | Owner decision: Tirupati 135/140 km; Nellore 175/180 km | |
| B4 | Owner decision: are MCP ranges *estimates* and page prices *published*? Define the two labels | |
| B5 | Route MCP fare tools through `pricing.ts`; strip fare bands from `allRoutes.ts` | after B1–B4 only |
| B6 | Define GST, toll, permit, parking treatment once, in one policy record | currently contradictory |

**Gate B:** a fare-consistency script proves page, JSON-LD, llms.txt and MCP agree per route and
per vehicle; no route may show two distances.

## Phase C — Fact model

| # | Item |
|---|---|
| C1 | Add `factId`, `status` (published/estimated), `validFrom`, per-fact `lastVerified` to the provenance layer |
| C2 | Surface those fields in MCP tool responses |
| C3 | Add `outputSchema` to all 18 tools |

**Gate C:** every fare returned by MCP carries an effective date and a published/estimated label.

## Phase D — Discovery (only after A–C; publishing wrong facts wider is worse than not publishing)

| # | Item |
|---|---|
| D1 | Regenerate `llms.txt` from the canonical layer; add an `## MCP` section |
| D2 | Human-readable MCP documentation route |
| D3 | Optional static `.well-known/mcp.json` |
| D4 | Registry publication — **separate explicit approval required; not part of this roadmap's authority** |

**Gate D:** `llms.txt` fares byte-match the fare-consistency script output.

## Phase E — WebMCP (lowest priority, highest performance risk)

| # | Item |
|---|---|
| E1 | Feature-detected, lazily imported registration module (post-`load`) |
| E2 | The eight read-only tools from `webmcp-audit.md`, reading in-page canonical data only |
| E3 | Lighthouse Agentic Browsing re-run: the two tool audits should move from N/A to PASS; form coverage stays N/A by design |

**Gate E:** CLS still exactly 0.0000; LCP/FCP/TBT within baseline tolerance; entry bundle size
unchanged. Any regression reverts E entirely.

## Phase F — Governance

| # | Item |
|---|---|
| F1 | Add fare-consistency and canonical-URL checks to the existing audit script set |
| F2 | Extend `scripts/check-perf-budget.mjs` assertions to cover the agent chunk |
| F3 | Scheduled re-verification of `lastVerified` dates |

## Explicitly out of scope everywhere

Booking/mutation tools, database-backed MCP tools, authentication on the public MCP,
declarative agent control of the booking form, third-party agent SDKs, registry submission
without separate approval.
