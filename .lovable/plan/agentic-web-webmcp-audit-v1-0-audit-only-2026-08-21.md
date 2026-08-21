# Agentic Web & WebMCP Audit v1.0 — Audit Only

Read-only assessment of how ready the live site is for AI agents (WebMCP in Chrome, the existing server MCP, machine-readable facts). No production code, schema, data, dependency or MCP change. Output is a set of report files only.

## What I already confirmed while scoping

- The server MCP exists and is live: 18 read-only tools under `src/lib/mcp/tools/`, bundled by `mcpPlugin()` in `vite.config.ts` into the deployed `mcp` edge function.
- There is **no** WebMCP anywhere in the codebase — no `document.modelContext`, no declarative `toolname` attributes. That is why Lighthouse reports the three WebMCP checks as N/A.
- `public/llms.txt` exists and is rich (pages, routes, fares inline). There is **no** `public/.well-known/` directory and no `ai-catalog.json`.
- `src/lib/mcp/provenance.ts` still carries the retired Google CID `15051048667743216335` (Phase 1 left the MCP frozen) — an existing fact-consistency defect the audit will record, not fix.

## Audit scope

1. **Baseline** — build config, entry/hydration deferral, prerender plugin, code splitting, deferred providers, current perf budget numbers from `audits/perf-budget.csv`.
2. **Server MCP reachability matrix** — no assumption that "MCP exists" means "an agent can use it". Each state recorded separately with evidence: endpoint exists · endpoint publicly reachable · MCP handshake succeeds · unauthenticated `tools/list` succeeds · individual `tools/call` succeeds · CORS permits browser access · authentication actually required. Then transport, read-only status, all 18 tools with input schema, source of truth and issues (verifying the four legacy tools rather than assuming). Registry note: the audit may conclude whether listing in the public MCP Registry is technically appropriate, but **no registration, publication or submission to any registry happens in this phase** — that is a separate approved phase.
3. **WebMCP** — evidence for why the three Lighthouse checks are N/A; check the served HTML/bundle for any `document.modelContext` usage; confirm the current Chrome API surface (`document.modelContext`, not the deprecated `navigator.modelContext`) against Chrome docs.
4. **Architecture options** — declarative vs imperative WebMCP for this site, plus a recommended read-only tool set (`search_routes`, `get_route_fare`, `compare_vehicle_fares`, `get_vehicle_options`, `get_service_details`, `get_fare_inclusions`, `get_business_information`, `check_service_area`) documented with params, output shape, `readOnlyHint`, source of truth, security and perf cost. No implementation.
5. **Single source of truth (kept exactly, and treated as higher priority than WebMCP itself)** — whether WebMCP can reuse `src/lib/pricing.ts` / `allRoutes.ts` / `businessFacts.ts` rather than duplicating fare logic. The audit names the authoritative fare source and records divergences; it changes no value.
6. **Fare & fact consistency** — compare route pages, tariff, `businessFacts`, MCP responses, JSON-LD, FAQ, `llms.txt` and the booking engine for the five named routes (Pondicherry, Gummidipoondi, Airport→Sri City, Tirupati, Nellore), recording fare, vehicle, trip type, toll/GST/permit/parking/bata inclusion, effective and verified dates. Report conflicts only.
7. **Fact model** — whether the existing register can express `fact_id / value / source / valid_from / last_verified / status / confidence` and distinguish PUBLISHED vs ESTIMATED fare.
8. **Agent answerability** — the nine listed questions scored for exact answer, conflicts, hallucination risk, provenance, freshness.
9. **llms.txt review** — correctness/completeness findings, recommendations listed separately. File untouched.
10. **AI discovery — three channels kept strictly separate**, with no claim that one delivers another: (1) search discovery (Google/AI Overviews/ChatGPT browsing finding the site organically), (2) server MCP discovery (an MCP client connecting to the endpoint), (3) browser WebMCP discovery (a WebMCP-aware Chrome agent using tools registered on the page). Each mechanism inventoried as implemented / publicly documented / experimental / proposed / not implemented.
11. **Security** — auth, CORS, CSP, Permissions-Policy, origin isolation, rate limiting, input validation, and confirmation that no customer, booking, driver, payment or admin data is reachable.
12. **Performance — zero-regression principle** — the protected baseline is the current budget, and no future implementation is acceptable merely because its regression measures small. The preferred architecture adds **nothing** to the critical rendering path: existing critical path unchanged, agentic enhancement behind feature detection in an isolated, lazily-registered module with no new heavy dependency. Any proposal that puts a WebMCP dependency into the initial bundle is rejected in the report. Every proposed change that could touch the critical path is listed with its expected cost, however small.
13. **Verification & gates** — Lighthouse Agentic Browsing re-test method and hard BEFORE/AFTER regression gates on LCP, FCP, TBT, INP, CLS, JS transfer, JS execution and request count for mobile and desktop.

## Deliverables

New directory `audits/agentic-web-v1.0/`:

```text
README.md                    executive-summary.md
current-mcp.md               webmcp-audit.md
fact-consistency.md          ai-discovery.md
security.md                  performance-impact.md
recommended-architecture.md  implementation-roadmap.md
test-plan.md
```

Plus a final classification table (Agentic Web / Server MCP / AI Discovery / Commercial Data Trust / Performance) and exactly three recommendations — A Do Nothing, B Minimal Safe Enhancement, C Full Agentic Data Layer — with one named as best for City Cabs. The target architecture is documented as one canonical fact layer feeding all three consumers (website, server MCP, WebMCP), never three separate implementations.

## Method

Read-only: file reads and greps, `curl` probes against the live MCP endpoint and published site, existing audit scripts run in read-only mode where they do not rewrite artifacts (any generated artifact restored). No `src/`, `public/`, schema, DB, dependency or MCP change; the only files written are the new report files under `audits/agentic-web-v1.0/`.  
  
One particularly important requirement

Keep this sentence:

> **Any proposal that puts a WebMCP dependency into the initial bundle is rejected in the report.**

I strongly agree with that. Your current performance work should **not be sacrificed to chase an emerging agentic-web capability**.

The preferred eventual implementation should be:

```
Normal visitor
```

     ↓

Existing application

     ↓

NO additional WebMCP cost

while a capable agent gets:

```
WebMCP-capable browser
```

     ↓

feature detection

     ↓

isolated lazy module

     ↓

document.modelContext

     ↓

canonical City Cabs data

### What I want Lovable to return

Don't judge the project from the number of files it creates. The important outputs will be:

1. **Why the existing MCP is actually reachable or not**  

2. **What all 18 tools really expose**  

3. **Exactly why Lighthouse reports WebMCP as N/A**  

4. **Whether the current fact architecture can genuinely serve WebMCP**  

5. **The five-route fare consistency results**  

6. **Any security exposure**  

7. **The current performance baseline**  

8. **The proposed architecture and its performance cost**  

9. **Whether B or C is actually justified**  


And especially:

> **Do not allow the audit to "fix" the retired Google CID, fare inconsistencies, llms.txt, MCP, or any other defect.**

Those are findings for the next decision phase.