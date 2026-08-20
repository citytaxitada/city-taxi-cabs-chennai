# City Cabs MCP Policy-Master Compliance Audit v1.0 — Audit Only

Read-only compliance audit of the existing MCP server against the project's approved policy,
current MCP protocol requirements, and Google's current remote-MCP documentation.
No source, tool, auth, schema, Supabase or deployment change of any kind.

## Verified current state (checked before writing this plan)

- MCP entry `src/lib/mcp/index.ts` — `cabs-chennai-mcp` / "CabsChennai.in MCP" / v2.0.0, 18 tools.
- 18 tool files in `src/lib/mcp/tools/`, plus `provenance.ts` and `serviceLocations.ts`.
- `.lovable/mcp/manifest.json`: SDK 0.20.0, path `/functions/v1/mcp`, `auth: { type: "none" }`,
  every tool `readOnlyHint: true`, `outputSchema: null` on the tools inspected.
- Prior audit set already exists at `audits/mcp-v2/` (00–07: inventory, tool inventory, source map,
  provenance model, fact consistency, security review, AI discovery, final report).
- Existing checks: `scripts/audit-mcp-fact-consistency.mjs` and `src/lib/mcp/__tests__/mcp-v2.test.ts`.

Policy file gap: `City_Cabs_AI_MCP_Policy_Master_v1.0.md` is **not present** in the repository
(no match anywhere in the tree). Per the instruction not to invent a replacement, the audit will
use the approved in-repo artifacts that encode the same policy — `audits/mcp-v2/05-security-review.md`,
`06-ai-discovery.md`, `07-final-report.md`, the `defineMcp` instructions block, and the memory rules —
and every matrix row will name which artifact supplied the rule. Rows the policy master alone could
settle will be marked `NOT ESTABLISHED` rather than guessed. If you paste or upload the policy master,
the same audit runs against the real document instead.

## Method

1. Re-read every MCP tool file, `provenance.ts`, `serviceLocations.ts`, the entry, the generated
   function, `supabase/config.toml`, and the manifest.
2. Static evidence sweep: grep the MCP tree for `supabase-js`, service-role/secret names, mutation
   verbs, and every forbidden private-data token; serialize each tool response and scan it.
3. Run the existing consistency audit and the existing vitest MCP suite as-is (read-only, no fixes,
   no new checks unless an existing one cannot answer a required question).
4. Live protocol probe of the already-deployed public endpoint using read-only JSON-RPC calls
   (`initialize`, `tools/list`, a couple of `tools/call` on read-only tools) to verify protocol
   version handling, headers, error shape, and absence of stack traces. No deploy, no write call.
5. Look up current MCP spec (Streamable HTTP, 2025-06-18) and current Google Gemini remote-MCP docs
   for the Google-specific rows; anything not confirmed by official docs is `NOT VERIFIED`, never assumed.

## Deliverables — `audits/mcp-policy-master-v1/`

- `00-policy-compliance-summary.md` — parts 1–4 narrative: inventory with
  ALREADY AUDITED / REQUIRES RE-AUDIT / NOT AUDITED / NOT APPLICABLE, public-facts boundary verdict,
  mutation verdict, and the auth classification (A public anonymous read-only / B authenticated /
  C transactional) with PROTOCOL vs GOOGLE vs DEPLOYMENT vs CITY CABS POLICY kept separate.
- `01-policy-vs-existing-audits.csv` — Part 15 gap table (the decisive one).
- `02-public-data-boundary.csv` — Part 2 allowed/forbidden categories with evidence.
- `03-mcp-protocol-compliance.csv` — Part 5, each row classed REQUIRED/RECOMMENDED/OPTIONAL/N-A
  and PASS/PARTIAL/FAIL/NOT VERIFIED.
- `04-gemini-compatibility.csv` — Part 6, official-doc citations only.
- `05-provenance-freshness-audit.csv` — per-tool source, sourceType, canonicalUrl, verifiedAt origin,
  scope, confidence, freshnessStatus, plus fabrication and volatile-ageing checks.
- `06-source-of-truth-map.csv` — Part 8 per domain, with the CENTRALIZED / PARTIALLY CENTRALIZED /
  DUPLICATED / UNKNOWN verdict (notably the owner-provided service locations in `serviceLocations.ts`).
- `07-security-boundary.csv` — Part 12 matrix over all 21 data categories.
- `08-tool-quality.csv` — Part 10 per-tool determinism and the eight named misinterpretation risks.
- `09-cross-platform-mcp-matrix.csv` — Part 14 portability, no universal-compatibility claims.
- `10-final-readiness.md` — the four separate verdicts, the Part 13 channel distinction, and the ten
  final-decision answers, including whether "NO NEW MCP IMPLEMENTATION PASS REQUIRED" applies.

## Guardrails

Nothing under `src/`, `public/`, `supabase/`, `index.html`, data modules or the manifest is written.
No OAuth, no tool add/remove/rewrite, no deployment, no auto-correction of any mismatch found —
failures are recorded as findings only.
