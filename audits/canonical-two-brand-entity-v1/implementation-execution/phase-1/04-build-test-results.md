# Phase 1 — Build, Test and Validation Results

Run date: 2026-08-21 (UTC)

## Typecheck

`tsgo --noEmit -p tsconfig.app.json` — **PASS** (0 errors).

## Build

`bun run build` — **PASS**.

Post-build gates that run inside the build script:

- `scripts/validate-prerender.mjs` — OK. 171 internal links, 0 orphans across 172 indexable URLs; exactly 1 `<title>`, 1 `<h1>`, 6 clean script bodies.
- `scripts/audit-perf-budget.mjs` — OK, all budgets within tolerance (`index.html` 43.1 KB vs 45.0 KB ceiling; drift note is pre-existing).
- `scripts/generate-governance-dashboard.mjs` — OK.

## Tests

`bunx vitest run` — 51 passed / 51 failed across 6 files.

- `src/lib/mcp/__tests__/mcp-v2.test.ts` — **36/36 PASS** (MCP identity surface unchanged).
- `src/lib/__tests__/pricing.test.ts` and remaining suites — PASS.
- `src/pages/routes/__tests__/DynamicRoutePage.test.tsx` and `SEOHead.snapshot.test.tsx` — FAIL, **pre-existing and unrelated to Phase 1**. Failures assert the older title formula (`... | One Way Cab`) against the current governed formula (`... | 24/7 One Way Cab`) and the matching meta-description prefix. No failing assertion references a CID, rating, review count or any file changed in Phase 1.

Verdict: **no Phase 1 regression**. The route title/description snapshot drift is logged for a separate, out-of-scope fix.

## Fact / schema audits

| Audit | Result |
| --- | --- |
| `scripts/audit-fact-register.mjs` | 1189 claims, 262 VERIFIED, **0 CONTRADICTED, 0 OUTDATED** |
| `scripts/audit-schema-validation.mjs` | 510 URLs, **0 issues** |
| `scripts/audit-mcp-fact-consistency.mjs` | **75/75 passed** |
| `scripts/audit-schema-rating-duplication.mjs` | 1 flag on `scripts/audit-fact-register.mjs` (`rating=true review=false`). **Pre-existing false positive** — the script's baseline object uses the key `reviews`, not `reviewCount`. Verified byte-for-byte that the only Phase 1 edit to that file is the CID token. |

Regenerated report outputs from these audit runs (`audits/fact-register-v1.0/**`, `audits/mcp-v2/04-fact-consistency.md`, `audits/perf-budget-report.md`, `audits/engineering-governance-dashboard.md`, `route-content-audit.md`, `public/sitemap*.xml`) were restored to their pre-Phase-1 content so no historical evidence and no unrelated artifact was altered.

## Identity scans (excluding `audits/`, `dist/`, `.lovable/`)

| Scan | Result |
| --- | --- |
| `15051048667743216335` | 0 in Phase 1 scope; 1 in `src/lib/mcp/provenance.ts`, 1 in the generated `supabase/functions/mcp/index.ts` — both DEFERRED TO PHASE 8 |
| `9201766021430856008` | 0 occurrences (historical audits only) |
| Retired review claim (`1,?264 review`, `reviewCount = 1264`, `4.9` adjacent to `1264`) | 0 occurrences — the only textual match is the prohibition comment in `officialProfiles.ts` |
| `13392160875195607514` | Present in all 12 corrected identity locations |
| `12627201769963955742` / `5986832973508693242` | Present only in the data-only `googleProfiles` registry |

## Deployment

No deploy of any kind. MCP edge function not deployed; live endpoint still serves the pre-Phase-1 identity payload.
