# Execute the Chennai Airport AI/AIO Retrieval Audit and deliver the three outputs

The audit script is already written (`scripts/audit-airport-ai-retrieval.mjs`, read-only). What remains is running it and handing over the results. No production source, URL, schema or navigation changes.

## Steps

1. Run a production build so the script scores against current prerendered `dist/` HTML rather than stale output.
2. Run `node scripts/audit-airport-ai-retrieval.mjs`.
3. Verify the run before interpreting anything:
   - Unmapped / unexplained prompts must be **0**.
   - Total source prompts = exact duplicates + semantic duplicates + unique prompts.
   - Unique prompts = core 30 + mapped + ADDITIONAL-AUDIT + COMPETITOR-ONLY.
   - Every row in the coverage CSV carries a Source, Report, Intent Cluster and Coverage Type.
   If any check fails, fix the script and re-run before reporting.
4. Quietly fix the unrelated preview runtime error (`Failed to fetch dynamically imported module: HeroBookingPanel.tsx`) if it turns out to be a real code fault rather than a stale dev-server chunk.

## Deliverables

Copies of all three artifacts to `/mnt/documents` so they can be previewed and downloaded directly:

- `13-airport-prompt-coverage.csv` — the reconciled prompt universe (Source, Report, Original Prompt, Normalized Prompt, Intent Cluster, Core Prompt ID, Coverage Type, Audited?, Competitor(s), Competitor URL(s), Notes)
- `13-airport-ai-retrieval-audit.csv` — prompt-level scoring for the core 30
- `13-airport-ai-retrieval-report.md` — the 12-section report including the coverage-proof table

The canonical copies also stay in `audits/fact-register-v1.0/`.

In the reply I will lead with the coverage-proof numbers so the reconciliation can be verified before any gap interpretation, and state plainly that no Ubersuggest export exists in the repository — that source is recorded as NOT AVAILABLE rather than fabricated.
