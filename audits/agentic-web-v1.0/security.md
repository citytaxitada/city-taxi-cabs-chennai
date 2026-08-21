# Security Audit

## 1. Data exposure — server MCP

Repository scan of `src/lib/mcp/**` for `supabase`, `createClient`, `SERVICE_ROLE`,
`process.env`, `Deno.env`: **no matches in any tool or in the MCP entry.** The only hits are a
test assertion and a README line. Consequences:

- No database client is constructed anywhere in the MCP.
- No service-role key, no anon key, no secret is read by the MCP at any point.
- Every tool answers from statically-bundled fact modules compiled into the function.

| Sensitive class | Reachable via MCP? |
|---|---|
| Customer information | NO |
| Booking records | NO |
| Driver information | NO |
| Payment / Razorpay data | NO |
| Admin data, activity logs | NO |
| Database credentials, secrets | NO |
| Private APIs | NO |

All 18 tools are read-only by construction (`readOnlyHint: true`, no write path exists). There
is no booking, cancellation or mutation tool.

## 2. Access control posture

| Control | State | Assessment |
|---|---|---|
| Authentication | none required | acceptable **only** because the payload is intentionally public marketing data |
| Authorization | n/a | no per-user data exists to scope |
| CORS | `access-control-allow-origin: *` | acceptable for a public read-only endpoint; also means any website can call it from a browser |
| Accept enforcement | 406 without both media types | spec-correct |
| TLS / HSTS | enforced, preload | good |
| Rate limiting | **none at application level** | only the Supabase edge runtime's own limits stand between the endpoint and abuse |
| Abuse prevention | none | an unauthenticated public endpoint with no quota is a cost/DoS surface |
| Input validation | Zod schemas on every tool; invalid input returns a JSON-RPC validation error, not a crash | good |
| Output sanitisation | outputs are pre-authored constants and computed numbers; no user input is echoed into HTML | good |
| Error hygiene | no stack traces, paths or internal identifiers observed in error bodies | good |
| Observability | none | no logging/metrics hook; abuse would be invisible |
| Config declaration | `supabase/config.toml` has no `[functions.mcp]` block | the public posture is not declared in-repo |

**Residual risks (findings, not fixed): no application rate limiting, no observability, and one
integrity defect — the MCP publishes a non-canonical URL (see `current-mcp.md` D-1) and a retired
Google CID (D-2). Integrity, not confidentiality, is this server's weak axis.**

## 3. Browser-side posture relevant to WebMCP

- No `Content-Security-Policy` header and no CSP meta tag → nothing blocks a future first-party
  registration module, but nothing constrains injected third-party script either.
- No `Permissions-Policy` header → agentic features are neither explicitly allowed nor denied.
- Single canonical origin; the MCP lives on a separate Supabase origin.

## 4. Rules for any future WebMCP version

1. **Read-only only.** No booking creation, no quote persistence, no lookup of any record.
2. No credential, token, session or `localStorage` read inside a registered tool.
3. Tools return only data already publicly rendered on the page or already in `llms.txt`/JSON-LD.
4. Declarative form annotation of the booking form is **out of scope** until an explicit human
   confirmation step exists — an agent must not be able to create a real booking silently.
5. Feature-detect and no-op; a WebMCP failure must never break the page.
6. Prefer in-page canonical data over a cross-origin fetch to the MCP endpoint, so a browser
   agent interaction costs no network request and cannot be used to amplify traffic at the MCP.
