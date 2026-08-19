# Execute the Chennai Airport AI/AIO Retrieval Audit

Execution-only. The audit script `scripts/audit-airport-ai-retrieval.mjs` is already written and read-only. Nothing in `src/`, `public/`, `index.html`, schema, metadata, URLs, navigation, internal linking, sitemaps, business facts or SEO/GEO content will be touched. The only outputs are the audit artifacts and their copies under `/mnt/documents`.

## Steps

1. **Build** — `npm run build`, so the audit scores against fresh prerendered `dist/` HTML. If it fails, diagnose whether it is a genuine build blocker; no unrelated production changes to silence a dev-server error.
2. **Run** — `node scripts/audit-airport-ai-retrieval.mjs`. Generated files are never hand-edited.
3. **Coverage-proof validation** — all must pass before reporting success:
   - Unmapped / unexplained prompts = 0
   - Total source prompts = exact duplicates + semantic duplicates + unique prompts
   - Unique prompts = core 30 + mapped + ADDITIONAL-AUDIT + COMPETITOR-ONLY
   - Every coverage-CSV row has Source, Report, Original Prompt, Normalized Prompt, Intent Cluster, Coverage Type
   - Every unique prompt belongs to exactly one of the 18 clusters
   - No competitor-origin prompt disappears without a mapping or an explicit COMPETITOR-ONLY / ADDITIONAL-AUDIT classification
   - Sources harvested: AI recommendation audits, competitive-gap audits, GSC query/page data, existing prompt-coverage data, and any Ubersuggest export actually present in `audits/`. If none exists, record "Ubersuggest export: NOT AVAILABLE in repository" — no invented prompts.
   If a check fails, fix the script and re-run. Validation is done with a separate throwaway checker in `/tmp`, not by editing the artifacts.
4. **Output validation** — the three files exist, CSVs are non-empty, row counts agree with the report, core prompt count is exactly 30, no empty intent cluster, no empty Source/Report.
5. **Factual guardrail** — run `scripts/audit-airport-regression.mjs` read-only and confirm the baseline holds (T1 Domestic, T2 International, T4 Domestic, West MLCP pickup, PRM/senior kerb exception, scoped flight monitoring, scoped 24/7, neutral charge disclosure). Also grep the generated artifacts to confirm they introduce no obsolete terminal claim, unsupported pickup location, ₹185 entry fee, universal live tracking, unrestricted on-demand 24/7 claim, airport-specific review claim, or first-party AggregateRating/Review schema.
6. **Preview runtime error** — `Failed to fetch dynamically imported module: HeroBookingPanel.tsx` is recorded in the final report under "Unrelated runtime issue", classified as stale dev-server chunk vs genuine fault. `HeroBookingPanel.tsx` is not modified; that would need its own approved task.
7. **Copy** — byte-identical copies of the three artifacts to `/mnt/documents/` under the exact filenames, canonical copies remaining in `audits/fact-register-v1.0/`.

## Deliverables

- `audits/fact-register-v1.0/13-airport-prompt-coverage.csv` (+ `/mnt/documents/13-airport-prompt-coverage.csv`)
- `audits/fact-register-v1.0/13-airport-ai-retrieval-audit.csv` (+ `/mnt/documents/13-airport-ai-retrieval-audit.csv`)
- `audits/fact-register-v1.0/13-airport-ai-retrieval-report.md` (+ `/mnt/documents/13-airport-ai-retrieval-report.md`)

## Final response

Leads with the coverage proof (total source prompts, exact duplicates removed, semantic duplicates removed, unique prompts, core 30, mapped additional, COMPETITOR-ONLY, ADDITIONAL-AUDIT, unmapped), then coverage-equation pass/fail, Ubersuggest status, audit result, regression result, build result, artifact paths, `/mnt/documents` paths and the unrelated runtime issue. No GEO gap interpretation, no content recommendations, no new pages — the task ends once the artifacts are generated, validated and copied.
