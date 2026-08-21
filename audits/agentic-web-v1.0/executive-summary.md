# Executive Summary — Agentic Web & WebMCP Audit v1.0

Date: 2026-08-21 · **AUDIT ONLY — no production, schema, MCP, data or dependency change was made.**
No registry registration, publication or submission was performed.

## Overall classification

> **PARTIALLY READY.**
> City Cabs is materially ahead of a typical local-service website: a real, live, public,
> read-only MCP server with 18 tools and a genuine provenance discipline; prerendered HTML for
> 509 routes; structured data on a canonical `@id` graph; a passing `llms.txt`; and a
> Lighthouse Agentic Browsing score of 3/3 with CLS at exactly 0.0000.
> It is **not** ready in two respects that matter more than any missing feature: the facts an
> agent receives are inconsistent across channels, and the machine-readable channel that works
> is invisible to the agents that could use it.

## Top 10 findings

| # | Finding | Severity |
|---|---|---|
| 1 | **MCP publishes non-canonical URLs.** `get_route_fare` returns `https://cabschennai.in/chennai-to-chennai-pondicherry-taxi` — a 200-serving SPA fallback with the generic homepage title and no canonical tag. Affects every route. The `provenance.canonicalUrl` field is therefore wrong on the one surface built to guarantee it. | **CRITICAL** |
| 2 | **Two independent fare systems.** `pricing.ts` (site, booking, one MCP tool) vs hardcoded bands in `allRoutes.ts` (three MCP tools) vs hand-written numbers in `llms.txt`. Pondicherry alone is published as 150 km and 160 km, ₹3,000 and ₹3,200, a point price and a range. | **CRITICAL** |
| 3 | **The MCP server is undiscoverable.** Fully working anonymously, yet not referenced in `llms.txt`, `.well-known/` (404), `ai-catalog.json` (404), or any page. | **HIGH** |
| 4 | **Retired Google CID still live in MCP.** `provenance.ts` still returns `cid=15051048667743216335`; Phase 1 corrected every other surface to `13392160875195607514`. The MCP is now the sole publisher of the retired identifier. | **HIGH** |
| 5 | **No fare carries an effective date or a published-vs-estimated label** on any surface. An agent cannot tell a quotable price from an indication, or how old it is. | **HIGH** |
| 6 | **Inclusion semantics contradict.** MCP says tolls are extra; `/sri-city` says tolls included; `llms.txt` says "all-inclusive". GST is unstated everywhere (`get_fare_policy` correctly returns NEEDS SOURCE). | **HIGH** |
| 7 | **`/sri-city` still publishes ₹2,800 for the MAA airport leg** in visible copy and in FAQ JSON-LD, while the Chennai→Sri City route publishes ₹3,000. Needs an owner ruling: distinct legitimate leg, or a survivor of the earlier ₹2,800→₹3,000 correction. | **MEDIUM–HIGH** |
| 8 | **WebMCP is entirely absent** (0 occurrences in repo and in served HTML), which is exactly why Lighthouse reports its three checks as N/A. Nothing is misconfigured. | **MEDIUM** |
| 9 | **No rate limiting, no observability, and no `[functions.mcp]` declaration** in `supabase/config.toml` for a public unauthenticated endpoint. | **MEDIUM** |
| 10 | **No `outputSchema` on any of the 18 tools**, so clients cannot validate responses structurally. | **LOW–MEDIUM** |

Confidentiality was **not** a finding: `src/lib/mcp/**` contains no Supabase client, no env read
and no secret. Customer, booking, driver, payment and admin data are unreachable through MCP.
The weakness is **integrity, not exposure**.

## Three highest-value recommendations

1. **Fix what the MCP already tells agents, before telling more agents about it.** Correct the
   canonical-URL construction and the retired CID (Phase A). Server-side only, zero client
   performance cost, immediately improves every citation the MCP produces.
2. **Collapse to one fare source of truth.** Retire the hardcoded bands in `allRoutes.ts`, drive
   every fare from `pricing.ts`, and add published/estimated + effective-date labels. This is the
   single change that most raises the trustworthiness of City Cabs to AI systems — and it needs
   owner rulings on five specific numeric conflicts first (Phase B).
3. **Make the working MCP discoverable at zero performance cost** — an `## MCP` section in
   `llms.txt` plus a human-readable docs page (Phase D). Registry publication remains a separate,
   explicitly approved decision.

## Kept honest

- WebMCP is **experimental and Chrome-only**; `navigator.modelContext` is deprecated and must not
  be used. WebMCP will not improve visibility in Google, AI Overviews, ChatGPT or Gemini — it
  only helps an agent that already has the page open.
- `ai-catalog.json` and `.well-known` AI manifests are proposed conventions, not ratified
  standards; implementing them is cheap but should not be sold as compliance.
- Search discovery, server-MCP discovery and browser WebMCP are three separate channels; none
  delivers the others.
- WebMCP is the **lowest-priority** item in this audit and the only one carrying real performance
  risk. The current CLS of 0.0000 and the 3/3 agentic score are protected assets: any agentic
  change that degrades them must be rejected, redesigned or deferred.

## Status

AUDIT: COMPLETE · PRODUCTION CHANGES: NONE · MCP CHANGES: NONE · SCHEMA CHANGES: NONE
DATA CHANGES: NONE · DEPENDENCY CHANGES: NONE · REGISTRY ACTIONS: NONE
