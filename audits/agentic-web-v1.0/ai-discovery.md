# AI Discovery — Three Separate Channels

These three channels are independent. None of them delivers the others, and no implementation in
one should be described to the business as producing visibility in another.

```text
1. SEARCH DISCOVERY        Google / AI Overviews / ChatGPT browsing find the site organically
2. SERVER MCP DISCOVERY    an MCP client is given (or looks up) the endpoint and connects
3. BROWSER WEBMCP          a WebMCP-aware Chrome agent uses tools registered on the open page
```

Specifically: **WebMCP will not make City Cabs discoverable to ChatGPT, Gemini or AI Overviews.**
It only helps an agent that already has the page open in a supporting browser. Server MCP does
not create search visibility either; it serves clients that already know the URL.

## Current state of each mechanism

| Mechanism | Status | Evidence |
|---|---|---|
| `llms.txt` | **IMPLEMENTED** | `https://cabschennai.in/llms.txt` → 200; Lighthouse "follows recommendations" passes |
| Structured data (Organization / LocalBusiness / TaxiService / FAQ) | **IMPLEMENTED** | canonical `@id` graph owned by `index.html`; per-route JSON-LD |
| Canonical domain association | **IMPLEMENTED** | absolute canonicals on real route pages (`/chennai-to-pondicherry-taxi` verified) |
| Prerendered HTML for crawlers | **IMPLEMENTED** | `scripts/vite-plugin-prerender.mjs`, 509 route HTML files |
| Public server MCP endpoint | **IMPLEMENTED**, but **UNDISCOVERABLE** | endpoint works anonymously, yet nothing on the site links to it — not in `llms.txt`, not in `.well-known/`, not in any page |
| `.well-known/` directory | **NOT IMPLEMENTED** | no `public/.well-known/`; `https://cabschennai.in/.well-known/mcp.json` → 404 |
| `ai-catalog.json` | **NOT IMPLEMENTED** | `/ai-catalog.json` → 404. Also: an emerging/proposed convention, not a ratified standard |
| MCP discovery metadata on the site | **NOT IMPLEMENTED** | no link relation, no meta tag, no doc page |
| MCP public registry listing | **NOT DONE, and deliberately not done in this phase** | no registration, publication or submission was performed |
| WebMCP | **NOT IMPLEMENTED** | zero occurrences in repo and in served HTML |
| MCP documentation page for humans/agents | **NOT IMPLEMENTED** | `src/lib/mcp/README.md` is internal only |

## Standards maturity — kept honest

| Item | Maturity |
|---|---|
| MCP protocol (2025-06-18) | published specification, widely implemented |
| MCP Streamable HTTP transport | published specification |
| Public MCP registry / discovery + health | ecosystem service, evolving |
| WebMCP `document.modelContext` | **experimental**, Chrome-only, documented at developer.chrome.com/docs/ai/webmcp |
| `navigator.modelContext` | **deprecated** — must not be used |
| `llms.txt` | de-facto convention, not a standard body output |
| `ai-catalog.json` / `.well-known` AI manifests | **proposed / experimental**, no cross-vendor consensus |

## The largest discovery gap

The MCP server is fully functional and completely unadvertised. The cheapest genuine improvement
available to City Cabs is **documenting the existing endpoint** (a short section in `llms.txt`
plus a human-readable page), which costs zero client JavaScript and does not touch the critical
path. Registry publication is a separate, explicitly-approved decision because it places the
server into an external discovery ecosystem permanently.

## llms.txt review (file NOT modified)

Correct: canonical relative URLs, accurate identity block, 4.8/76 rating matches the corrected
rating config, good page and route coverage, service corridor described.

Recommended for a later phase, **not applied**:
1. Reconcile Pondicherry (150 km / ₹3,200) with the live page (160 km / ₹3,000).
2. Reconcile Tirupati (140 km) and Nellore (175 km) with MCP distances (135 / 180).
3. Distinguish "package from" prices from point-to-point transfer fares.
4. Add an `## MCP` section naming the endpoint, its read-only nature and its tool list.
5. Add fare effective-date and last-verified lines so the file itself carries freshness.
6. Replace "all-inclusive" where tolls are in fact extra.
