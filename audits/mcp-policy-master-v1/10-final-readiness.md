# City Cabs MCP — Final Readiness Verdict (Policy-Master Compliance Audit v1.0)

Audit only. No code, tool, schema, auth, Supabase or deployment change was made.

## Verdicts

| Dimension | Verdict |
| --- | --- |
| MCP protocol compliance | **FULLY COMPLIANT** for all required behaviours (lifecycle, tools, JSON-RPC errors, Streamable HTTP, Accept negotiation, TLS). Optional features not implemented (`outputSchema`, resources, prompts, pagination, GET SSE stream) are marked OPTIONAL / NOT APPLICABLE, not defects. |
| Data safety | **SAFE.** No private, customer, driver, booking, payment, GST or credential data is reachable. The MCP tree contains no database client, so this is a reachability guarantee rather than an RLS assumption. |
| Read-only guarantee | **CONFIRMED.** 18/18 tools `readOnlyHint: true`; no mutation methods, no write tools. |
| Authentication posture | **PUBLIC READ-ONLY MCP — AUTHENTICATION OPTIONAL / ENVIRONMENT-DEPENDENT.** Not required by the protocol, not required by Gemini or other clients, and appropriate for a fully public fact surface. |
| Gemini compatibility | **COMPATIBLE** for Gemini CLI and standard MCP clients. **NOT VERIFIED** for the Beta Agents API. **PARTIAL** for direct `generateContent`, which needs a client-side bridge. |
| Policy-Master compliance | **COMPLIANT WITH THE IN-REPO POLICY SET.** The named `City_Cabs_AI_MCP_Policy_Master_v1.0.md` is absent from the repository, so compliance is asserted against the approved `audits/mcp-v2/` artifacts and project memory rules; any requirement only that document could settle is recorded as NOT ESTABLISHED. |

## Verification re-run during this audit

- `scripts/audit-mcp-fact-consistency.mjs` — **75/75 checks passed** (website vs MCP agreement).
- `src/lib/mcp/__tests__/mcp-v2.test.ts` — **36/36 tests passed** (provenance, scope, backward
  compatibility, forbidden-token safety).
- Live endpoint probes — `initialize`, `tools/list`, `tools/call`, malformed method, malformed
  arguments, header negotiation, OAuth discovery. All behaved as documented.
- All 18 handlers invoked locally and their complete responses inspected field by field.

## Open items (recorded, not remediated)

1. `City_Cabs_AI_MCP_Policy_Master_v1.0.md` is not in the repository — the governing policy is
   currently implicit across audit artifacts and memory.
2. Cancellation terms and GST treatment have no authoritative source; the tools correctly return
   `NEEDS SOURCE` rather than inventing them.
3. Airport-authority facts carry no citable AAI URL (`url: null`), so an agent can attribute the
   authority by name but cannot link it.
4. No tool declares an `outputSchema` (optional in the spec).
5. Gemini Agents API remote-MCP wiring and ChatGPT connector behaviour were not exercised live.

None of these is a data-safety, read-only or protocol-compliance defect.

## Channel statement (must be preserved in future work)

MCP is **not** Google Search indexing, Google Maps or GBP ingestion, permanent Gemini memory, a
ranking signal, or a guarantee of AI citation. It is direct runtime machine access for agents that
have been explicitly connected. Public AI discovery continues to depend on the website, its
crawlability, structured data and the Google Business Profile. MCP results and public-web
visibility results must never be merged into a single score.

## Final statement

**NO NEW MCP IMPLEMENTATION PASS REQUIRED.**

The current MCP is protocol-compliant, read-only, free of private data, correctly scoped as a
public fact interface, provenance-complete, and compatible with standard remote MCP clients. The
five open items above are documentation and optional-enhancement matters to be decided separately.
