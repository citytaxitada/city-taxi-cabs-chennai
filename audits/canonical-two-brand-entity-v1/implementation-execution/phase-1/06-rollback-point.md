# Phase 1 — Rollback Point

## Checkpoint

| Item | Value |
| --- | --- |
| Pre-Phase-1 commit (rollback target) | `da60c493f9fe283108e29fce6cf5225a5bfd9999` (2026-08-21 11:40:05 +0000) |
| Working tree before Phase 1 | Clean (no unrelated modifications) |
| Deploys performed | None |

## Full rollback

Revert the tracked source/config files to the checkpoint:

```
git checkout da60c493f9fe283108e29fce6cf5225a5bfd9999 -- \
  index.html \
  src/data/businessFacts.ts \
  src/data/officialProfiles.ts \
  src/data/eeatFacts.ts \
  src/config/seoConfig.ts \
  src/config/ratingConfig.ts \
  src/lib/gbpLocalBusiness.ts \
  src/pages/About.tsx \
  scripts/audit-fact-register.mjs \
  audits/canonical-two-brand-entity-v1/implementation-plan/
```

Then rebuild (`bun run build`). No database migration, no storage change, no edge-function deploy is involved, so rollback is code-only and complete.

## Partial rollback

Each file carries exactly one CID token change (four in `index.html`). Reverting any single file is safe in isolation; the only cross-file coupling is `scripts/audit-fact-register.mjs`, whose `BASELINE.cid` must match `src/data/businessFacts.ts`. Revert those two together.

The `googleProfiles` registry added to `src/data/officialProfiles.ts` is additive, is not consumed by any emitter, and can be deleted with no downstream impact.

## Known non-revertible artifact

`supabase/functions/mcp/index.ts` is a generated bundle that the platform re-syncs from `src/lib/mcp` + `src/data/businessFacts.ts`. Manual restoration of the file does not hold while the source data carries the corrected CID. This is source-only drift: **the MCP edge function was not deployed**, so the live endpoint still returns the pre-Phase-1 identity payload. Reconciling the bundle, `src/lib/mcp/provenance.ts` and the deployed function is Phase 8 work.
