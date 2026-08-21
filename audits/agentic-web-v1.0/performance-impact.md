# Performance Impact Analysis

## 0. Governing principle — restated as a hard rule

**Any agentic-web change that measurably degrades the current performance profile must be
rejected, redesigned or deferred. Performance is a protected asset. Agentic capability is an
enhancement.**

The site currently reports 3/3 on Lighthouse Agentic Browsing and holds a hard-won
mobile performance profile with **CLS 0.0000**. That standing was recovered through a dedicated
multi-phase effort (badge-font suppression, booking-panel space reservation, deferred entry
hydration, manifest loader inlined on `load`). None of it may be spent on agent features.

## 1. Protected baseline (measured; nothing rebuilt for this audit)

| Metric | Current | Status |
|---|---|---|
| CLS | 0.0000 | protected — must remain exactly 0 |
| Lighthouse Agentic Browsing | 3/3 (3 WebMCP rows N/A) | |
| llms.txt audit | PASS | |
| Homepage HTML served | 44,654 bytes | within budget |
| Homepage HTML budget ceiling | 120,000 bytes | headroom ~63% |
| Largest prerendered route HTML | ~76 KB (`/tirupati-tour-packages`) | within budget |
| Total prerendered route files | 509 | |
| Render-blocking external scripts in HTML | 0 (only deferred `/~flock.js`) | protected |
| Critical-path JS added by MCP | 0 bytes — server MCP is a separate edge function | protected |
| Origin TTFB (canonical) | ~70–86 ms median | healthy |
| Redirect hops to canonical | 1 | |

Guard scripts already in the repo: `scripts/check-perf-budget.mjs`, `audits/perf-budget.csv`,
`scripts/audit-airport-regression.mjs`.

## 2. Cost of each proposed change (nothing implemented)

| Change | Critical-path JS | HTML bytes | Extra network | LCP | CLS | Verdict |
|---|---|---|---|---|---|---|
| Document the existing MCP endpoint in `llms.txt` | 0 | 0 (separate file) | 0 | none | none | **SAFE** |
| Human-readable MCP docs page (new route) | 0 on existing routes | new page only | 0 | none | none | **SAFE** |
| Fix MCP `bookingUrl` slug bug | 0 (server-side) | 0 | 0 | none | none | **SAFE** |
| Fix retired CID in MCP provenance | 0 | 0 | 0 | none | none | **SAFE** |
| Reconcile llms.txt fares | 0 | 0 | 0 | none | none | **SAFE** |
| Fare-source unification (`allRoutes` → `pricing.ts`) | 0 net (calculator already bundled) | 0 | 0 | none | none | **SAFE, but high correctness risk — gated on human review** |
| `.well-known/mcp.json` static file | 0 | 0 | 0 (only fetched when asked) | none | none | **SAFE** |
| `ai-catalog.json` static file | 0 | 0 | 0 | none | none | SAFE, but low value (experimental convention) |
| WebMCP read-only tools, **lazily registered after `load`/idle** | ~2–4 KB gz, off critical path | ~0 | 0 (in-page data only) | none | must stay 0 | **CONDITIONALLY SAFE** — see rules below |
| WebMCP registered eagerly in the entry bundle | +bundle on critical path | — | — | risk | risk | **REJECT** |
| WebMCP tools that fetch the MCP origin per call | small | 0 | +1 cross-origin request per tool call | risk | none | **REJECT for v1** |
| Declarative form annotations on the booking form | 0 | tiny | 0 | none | none | perf-safe, but **rejected on security grounds** (see `security.md`) |
| Any new render-blocking script or third-party SDK | — | — | — | — | — | **REJECT outright** |

## 3. Mandatory rules if WebMCP is ever built

1. Register **after** the `load` event or in `requestIdleCallback` — never during hydration.
2. Ship as a separate dynamically-imported chunk; it must not enter the entry bundle.
3. Feature-detect `document.modelContext`; on absence, import nothing further and exit.
4. No layout-affecting DOM writes from any tool — CLS must remain exactly 0.0000.
5. No new fonts, images, styles or third-party requests.
6. Reuse already-bundled data modules; introduce no new data payload for agents.
7. Re-run the perf budget check and a Lighthouse mobile run before and after; a regression in
   LCP, FCP, TBT or CLS reverts the change.

## 4. Conclusion

Every high-value finding in this audit — the malformed canonical URL in MCP output, the retired
CID, the fare divergence, the undiscoverable endpoint — is fixable at **zero client-side
performance cost**, because all of it lives in server-side or static-file surfaces. WebMCP, the
only change carrying real performance risk, is also the lowest-value item for search visibility.
The correct sequencing follows directly from that.
