# City Cabs MCP — Policy-Master Compliance Audit v1.0

Audit date: 2026-08-20 · Audit only · No production code, tool, auth, schema, Supabase or
deployment change was made during this pass.

## 0. Authoritative policy reference

`/City Cabs/AI/City_Cabs_AI_MCP_Policy_Master_v1.0.md` is **not present in this repository**
(no match for `Policy_Master` / `Policy Master` anywhere in the tree, hidden files included).
No replacement policy was invented. The audit therefore uses the approved in-repo artifacts that
encode the same policy:

| Policy area | In-repo artifact used as the policy reference |
| --- | --- |
| Public/private data boundary, security | `audits/mcp-v2/05-security-review.md` |
| Tool surface and scope | `audits/mcp-v2/01-tool-inventory.md`, `07-final-report.md` |
| Provenance / freshness model | `audits/mcp-v2/03-provenance-model.md`, `src/lib/mcp/provenance.ts` |
| Source of truth | `audits/mcp-v2/02-source-map.md` |
| Google / search / AI channel distinction | `audits/mcp-v2/06-ai-discovery.md` |
| Agent behaviour rules | `instructions` string in `src/lib/mcp/index.ts` |
| Central fact registry, rating, airport facts | project memory (`ratingConfig`, `airportFacts` rules) |

Any requirement that only the missing policy master could settle is recorded as
`NOT ESTABLISHED` in `01-policy-vs-existing-audits.csv` — never guessed.

## PART 1 — Existing MCP audit inventory

| Item | Current value (verified this pass) | Audit state |
| --- | --- | --- |
| Entry point | `src/lib/mcp/index.ts` (`defineMcp`) | ALREADY AUDITED |
| Server name / title / version | `cabs-chennai-mcp` · "CabsChennai.in MCP" · `2.0.0` | ALREADY AUDITED |
| Transport | Streamable HTTP, SSE-framed responses (`content-type: text/event-stream`) | REQUIRES RE-AUDIT → re-verified live |
| Endpoint | `https://<project>.supabase.co/functions/v1/mcp` (HTTP/2, live, 200) | REQUIRES RE-AUDIT → re-verified live |
| Authentication mode | none (`.lovable/mcp/manifest.json` → `auth.type = "none"`) | ALREADY AUDITED |
| Tool count | 18 | ALREADY AUDITED |
| Tool names | see `08-tool-quality.csv` (all 18 enumerated) | ALREADY AUDITED |
| inputSchemas | JSON Schema draft-07, emitted for all 18 | REQUIRES RE-AUDIT → PASS |
| outputSchemas | absent on all 18 (`outputSchema: null`) | NOT AUDITED → now audited (OPTIONAL / PARTIAL) |
| Response shapes | `content[0].text` JSON + `structuredContent` | ALREADY AUDITED |
| Provenance / source / freshness / confidence / canonicalUrl models | `src/lib/mcp/provenance.ts` | ALREADY AUDITED → re-verified per tool |
| Error handling | `-32601` for unknown method; input validation surfaced as `isError` tool result carrying `MCP error -32602`; no stack traces | REQUIRES RE-AUDIT → PASS |
| Security controls | no DB client, no secrets, read-only annotations, forbidden-token assertions in tests | ALREADY AUDITED → re-verified |
| Deployment config | `supabase/config.toml` has no `[functions.mcp]` block (default `verify_jwt` behaviour is overridden by the SDK handler; endpoint answers anonymously — confirmed live) | NOT AUDITED → now audited |
| Manifest | `.lovable/mcp/manifest.json`, SDK 0.20.0, path `/functions/v1/mcp` | ALREADY AUDITED |
| Audit scripts | `scripts/audit-mcp-fact-consistency.mjs` — **75/75 passed** this pass | ALREADY AUDITED → re-run |
| Tests | `src/lib/mcp/__tests__/mcp-v2.test.ts` — **36/36 passed** this pass | ALREADY AUDITED → re-run |
| Documentation | `src/lib/mcp/README.md`, `audits/mcp-v2/00-07` | ALREADY AUDITED |
| Gemini/remote-client compatibility | previously exercised only via the Lovable AI Gateway experiment | REQUIRES RE-AUDIT → see `04-gemini-compatibility.csv` |
| Pagination, cancellation, Origin validation, protocol-version header | not covered by any prior artifact | NOT AUDITED → now audited |
| OAuth / resource metadata | `/.well-known/oauth-protected-resource` → 404 | NOT APPLICABLE (no auth by design) |

## PART 2 — Public facts boundary — **PASS**

Evidence (`02-public-data-boundary.csv`, `07-security-boundary.csv`):

- No file under `src/lib/mcp/` imports `@supabase/supabase-js` or calls `createClient`; the only
  occurrence of `SUPABASE_SERVICE_ROLE_KEY` in the whole MCP tree is the **negative assertion**
  in the test file. The MCP code therefore cannot reach any application table — this is a
  reachability finding, not an RLS assumption.
- All 18 handlers were invoked and their full serialized responses scanned. Matches for
  `customer`, `driver`, `invoice`, `gst` are **policy vocabulary only** — e.g. "Corporate Invoice"
  as a payment method, "driver bata" as a fare component, "driver name and contact number are
  shared before pickup" as a procedure statement, and `"gstTreatment": "NEEDS SOURCE"`. No name,
  phone, email, address, booking ID, trip row, payment record or credential of any real person
  appears in any response.

## PART 3 — Read-only / no-mutation — **NO MUTATION TOOLS FOUND**

All 18 tools are annotated `readOnlyHint: true` in both source and the live `tools/list`.
No tool name begins with a mutation verb; there is no booking creation, modification,
cancellation, payment, profile update, CRM write, driver assignment or admin operation anywhere
in the MCP tree. Handlers perform in-memory computation over compiled typed data and make no
network calls at request time.

## PART 4 — Authentication distinction

| Category | Applies to City Cabs MCP? |
| --- | --- |
| A. Public anonymous read-only MCP | **YES — this is the current category** |
| B. Authenticated private MCP | No |
| C. Customer-specific transactional integration | No |

- Anonymous public access is intentional (`auth: none` in the manifest, matching the documented
  public-facts scope in `audits/mcp-v2/05-security-review.md`).
- Only published information is exposed (Part 2).
- Authentication is absent, and is acceptable for this specific scope because no tool can reach
  private or per-user data.
- No sensitive/private data is reachable.

**Classification: PUBLIC READ-ONLY MCP — AUTHENTICATION OPTIONAL / ENVIRONMENT-DEPENDENT.**

Requirement-class separation:

- **PROTOCOL REQUIREMENT** — the MCP specification does not require authorization; it defines
  OAuth 2.1 only *if* authorization is used. Not required here.
- **GOOGLE CLIENT REQUIREMENT** — Gemini CLI and the Agents/Antigravity MCP configuration accept
  unauthenticated remote HTTP MCP servers; auth is a per-server option, not a Google mandate.
- **DEPLOYMENT SECURITY RECOMMENDATION** — for an anonymous public endpoint, rate limiting and
  timeouts remain the Supabase Edge runtime's responsibility; the MCP layer adds no bypass.
- **CITY CABS POLICY DECISION** — public read-only by choice; the moment any tool needs per-user
  or RLS-protected data, the server must move to the OAuth 2.1 resource-server path first.

## Live protocol evidence captured this pass

```
initialize   → 200, protocolVersion "2025-06-18",
               capabilities {tools:{listChanged:true}},
               serverInfo {name,version,title}, instructions present
tools/list   → 200, 18 tools, draft-07 inputSchemas, readOnly annotations
tools/call   → 200, get_airport_terminals returns provenance envelope
bad method   → {"error":{"code":-32601,"message":"Method not found"}}
bad args     → isError tool result, "MCP error -32602: Input validation error…" (no stack trace)
GET /mcp     → 406        POST without dual Accept → 406 (spec-conformant)
/.well-known/oauth-protected-resource → 404 (no authorization in use)
headers      → access-control-expose-headers: WWW-Authenticate, Mcp-Session-Id, Mcp-Protocol-Version
               strict-transport-security present; access-control-allow-origin: *
```

Full per-requirement classification is in `03-mcp-protocol-compliance.csv`.

## PART 13 — Channel distinction (restated for the record)

**MCP is NOT** Google Search indexing, Google Maps ingestion, Google Business Profile
synchronization, permanent Gemini memory, a Search ranking signal, or a universal Google AI
citation signal.

**MCP IS** direct machine-to-machine runtime access for compatible AI agents that have been
explicitly connected and configured.

Public discovery remains the job of the website, crawlability, structured data and GBP. These two
channels must never be scored together or blurred in future recommendations.
