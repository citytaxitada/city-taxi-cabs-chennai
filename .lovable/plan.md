## Phase 1 Validation → Phase 2 Curated Content Expansion

Two-stage execution. Stage 1 is a hard gate: Phase 2 work does not start until every Phase 1 audit threshold passes.

---

### Stage 1 — Phase 1 Validation Gate (no new pages)

1. **Build & audit**
   - `bun run build` (runs prebuild sitemap validator + prerender plugin + postbuild validate-prerender)
   - `bun run audit:all` — executes all 15 audits in `scripts/audit-all.mjs`
   - Capture exit codes; collect every CSV under `audits/`

2. **Triage report** (`audits/phase1-gate-report.md`, new)
   - Per-audit: pass/fail, row counts, top offenders
   - P0 = blocks Phase 2: schema-validation errors, canonical drift, missing required entities on money pages, duplicate `@id`, broken `@id` refs, snippet-length out-of-range on AI Citation Stack, HTTPS leaks, sitemap coverage gaps
   - P1 = blocks Phase 2: avg uniqueness <75%, route-quality <80, intent drift, freshness >180d on money pages, AI-readiness <70, link-depth >3 clicks on money pages
   - P2/P3 = logged, deferred

3. **Fix P0 + P1 only**, in priority order, against existing Phase 1 code:
   - Schema/entity fixes in `src/lib/entityGraph.ts`, `index.html`, `vite-plugin-prerender.mjs`
   - Snippet-length trims in `AICitationStack.tsx` consumers + curated data files
   - Canonical/sitemap fixes in `generate-sitemaps.mjs` + `canonicalGuard.ts`
   - Intent drift fixes in money-page H1/opening paragraph/`serviceType`
   - Freshness: bump `lastReviewed` only where content is actually re-verified
   - No structural refactors, no new components, no new audit scripts

4. **Re-run** `bun run build && bun run audit:all` until every P0 and P1 row is clear. Commit the green `audits/` snapshot as the Phase 1 baseline.

5. **Regression check**
   - `tsgo` clean
   - Existing vitest suites pass (route hydration, SEOHead snapshot, route-not-found)
   - Manual: home, /airport-transfers, /sri-city, /sullurupeta, one `/routes/*`, one `/locality/*`, one `/tn/*` render unchanged
   - Booking flow, admin, edge functions, pricing untouched

**Gate output:** a single line in the report — `PHASE 1 GATE: PASS` or `FAIL (n P0, m P1)`. Phase 2 begins only on PASS.

---

### Stage 2 — Phase 2 Curated Expansion (only after gate passes)

Strictly additive. Reuses Phase 1 components (`LocalityKnowledgeBlock`, `DistrictKnowledgeBlock`, `DestinationKnowledgeBlock`, `RouteComparisonTable`, `AICitationStack`, `EEATBlock`, `TopicGraphBlock`), entity graph, intent map, and the existing audit suite. No new frameworks, no new routes, no new schema systems.

#### Batched, audit-gated rollout

Each batch = data-only additions to existing `src/data/*Knowledge.ts` files. After each batch: `bun run build && bun run audit:all`. A batch ships only if it leaves every Phase 1 threshold green.

**Batch sizing** (small enough that a single failing batch is cheap to roll back):

| Batch | Scope | Target file(s) | Pages affected |
|---|---|---|---|
| B1 | +10 Chennai localities (set 2 of 3) | `localityKnowledge.ts` | 10 `/locality/*` |
| B2 | +10 Chennai localities (set 3 of 3) | `localityKnowledge.ts` | ~10 `/locality/*` |
| B3 | +8 TN districts (priority tourism/industrial) | `districtKnowledge.ts` | 8 `/tn/*` |
| B4 | +8 TN districts | `districtKnowledge.ts` | 8 `/tn/*` |
| B5 | +8 TN districts (final tier) | `districtKnowledge.ts` | ~7 `/tn/*` |
| B6 | +5 destinations (Yelagiri / Yercaud / Hogenakkal / Kolli Hills / Pichavaram already declared in plan; verify shipped, then +5 more: Vellore, Kanchipuram temple circuit, Tiruvannamalai, Rameswaram, Kanyakumari) | `destinationKnowledge.ts` | 5 `/routes/*` |
| B7 | +5 destinations | `destinationKnowledge.ts` | 5 `/routes/*` |
| B8 | +3 route comparison sets (e.g. Chennai → temple-towns, hill-stations, beach-towns) | `routeComparisons.ts` | linked into existing route pages |
| B9 | Top 20 high-impression Taluk pages (curated only — others stay templated) | new `src/data/taluk
Knowledge.ts` consumed by `TNLocationPage.tsx` taluk branch | ~20 taluks |
| B10 | Supporting factual datasets: expand `eeatFacts.ts` (real review snippets from `reviews` table), fill `award[]`/`memberOf[]` where verifiable | `eeatFacts.ts`, `entityGraph.ts` Organization node | site-wide |

#### Per-batch checklist (binding)

For every entry added in a batch:
- Destination-specific, factually verified, no boilerplate, no AI-generated prose
- Unique opening paragraph, unique FAQ set, unique `schema:description`
- All required knowledge fields populated (seasonality, road quality, medical, parking, etc. per Section D)
- `stats` and `timeline` populated where applicable
- `lastReviewed` = batch ship date
- Image declarations match Section K (filename `chennai-to-{slug}-taxi.jpg`, dimensions, alt) — no new image generation; missing images logged
- Internal links use contextual anchor text
- After build: page passes `audit-content-uniqueness`, `audit-route-quality`, `audit-helpful-content`, `audit-intent-matrix`, `audit-snippet-length`, `audit-entity`, `audit-schema-validation`

#### Per-batch sitemap & indexing

- `scripts/generate-sitemaps.mjs` picks up new entries automatically via `lastReviewed`
- After green audit, regenerate sitemap, then **only then** request indexing in GSC for the URLs in that batch (manual step, list provided to user)
- Failed-audit URLs are excluded from the indexing request list

#### Out of scope for Phase 2 (defer)

- Remaining ~150 taluks beyond the curated top 20
- AI-generated content (cost guardrail stays)
- Real-media photoshoot
- VideoObject / TouristAttraction schema
- Hreflang multi-language
- Any change to booking, pricing, admin, edge functions, payments, auth, Supabase migrations

---

### Success criteria (binding, measured not assumed)

- Phase 1 gate: 0 P0 + 0 P1 across all 15 audits
- Phase 2: every batch ships green; avg content-uniqueness ≥75% maintained as page count grows; GSC index coverage trends up; CTR on rewritten metadata trends up over 30-day window
- Zero regression: existing tests pass, existing routes render unchanged, no booking/pricing/admin edits

### Risk & rollback

- Per-batch revert = delete the new entries from `src/data/*Knowledge.ts`. Components silently no-op without data.
- Audit failure on a batch = the batch does not ship; offending entries removed or corrected; re-run audit before retry.

### Technical details

- Build: `bun run build` (Vite + prerender plugin + postbuild validate)
- Audit: `bun run audit:all` (umbrella script already wired)
- Typecheck: `tsgo`
- Tests: existing vitest suites
- No new dependencies, no new scripts, no schema migrations, no edge-function changes
