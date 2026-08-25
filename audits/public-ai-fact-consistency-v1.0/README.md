# Public AI/GEO/AEO Fact Consistency Audit + Repair v1.0

Date: 2026-08-25 · Mode: audit-first, repair verified P0/P1 only.

Authorities (unchanged): `src/data/canonicalFacts.ts` (commercial),
`src/data/regionalAuthority.ts` (geographic/service), `src/lib/pricing.ts` (fare engine).

Scope: public/crawlable + machine-readable surfaces only. No booking, pricing-logic,
serviceability, vehicle-selection, MCP-tool, dependency or bundle changes.

Files: executive-summary.md · surface-matrix.md · commercial-conflicts.md ·
geographic-conflicts.md · entity-schema-audit.md · crawl-canonical-audit.md ·
llms-audit.md · implemented-fixes.md · remaining-issues.md
