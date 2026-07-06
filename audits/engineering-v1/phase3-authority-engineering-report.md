# Phase 3 Authority Engineering — Completion Report

Date: 2026-07-05
Scope: v2 plan (see `.lovable/plan.md`) — approved additive changes only.

## Shipped in this pass

### New single-source-of-truth data modules
- `src/data/businessFacts.ts` — canonical business identity, contact, coverage, fleet, payment, sameAs, hours, `lastVerified`. Empty-field guardrails documented in file.
- `src/data/officialProfiles.ts` — verified profile registry with categories; exports `sameAsUrls` used by Organization.sameAs consumers. Runtime consistency check exported (`sameAsMatchesBusinessFacts`).
- `src/data/editorialPolicy.ts` — Editorial & Content Governance: reviewers, route verification, review cadence, fare & locality maintenance, corrections SLA, AI training policy.
- `src/data/contentFreshness.ts` — indexed registry of real `lastReviewed` + `nextReviewDue` per page/data module.

### Sub-service entity graph
- `src/lib/entityGraph.ts` — added `SERVICE_IDS` + `subServiceRef()` for 12 sub-services (airport, outstation, one-way, round-trip, rental, corporate, pilgrimage, medical, hotel transfer, college, industrial, tour). Ready to reference from per-page schema and Organization.hasOfferCatalog.

### New pages (2, both indexable, additive)
- `/about/official-profiles` → `src/pages/AboutOfficialProfiles.tsx`
  - `AboutPage` + `BreadcrumbList` + `ItemList` JSON-LD
  - Grouped by category, per-profile Verified badge
  - Explicit anti-impersonation section
- `/resources` → `src/pages/Resources.tsx`
  - `CollectionPage` + `BreadcrumbList` + 5 `ItemList` topical clusters
  - Airport, Outstation, Sri City, Corporate, Travel Guides — indexes existing `/blog` + `/travel-guide` content

### Truthful freshness badge
- `src/components/TimestampBadge.tsx` — now accepts `pageId` / `pageUrl` and reads real dates from `contentFreshness`. Falls back to legacy 15-day milestone only when no registry match is found (no regression for existing pages).

### MCP surface stays factually consistent
- `src/lib/mcp/tools/get-business-info.ts` — refactored to import from `businessFacts`. Adds `founded`, `yearsInBusiness`, coverage, fleet, payments, languages and `lastVerified` to the tool payload. Guaranteed to move in lockstep with the on-site facts.

### Routing, footer, sitemap
- `src/App.tsx` — two new lazy routes registered.
- `src/components/Footer.tsx` — new "Trust & Authority" hub row (About & Founder, Official Profiles, Travel Resources, Service Network, Transparent Tariff). Header nav untouched (per memory).
- `scripts/generate-sitemaps.mjs` — `/about/official-profiles` and `/resources` added to the pages array; will be emitted into `sitemap-priority.xml` on next `pnpm build`.

### Audit tooling
- `scripts/audit-freshness.mjs` — extended to read `contentFreshness.ts`, resolves `today` sentinel and `plusDays(...)` offsets, and writes `audits/content-freshness-report.csv` with `id, lastReviewed, ageDays, nextReviewDue, dueInDays, status`. Emits `Overdue` / `Due Soon` counts. Legacy `lastReviewed:` string scan preserved.

## Explicitly deferred (from the v2 plan)

These steps are approved but not shipped in this pass to keep the change surface reviewable and to avoid touching large presentational files without dedicated visual verification. They are safe to ship next.

1. `/about` in-place expansion with new `#authority`, `#trust`, `#editorial`, `#methodology`, `#coverage-governance`, `#fleet-transparency` sections. Data files (`editorialPolicy`, `businessFacts`, `eeatFacts`) are already in place — this is pure JSX + `AboutPage` schema binding.
2. `/service-network` extension with airport / railway / hospital / university / IT-park / hotel tabs.
3. `index.html` Organization schema enrichment (`founder` Person node, broader `sameAs` from `businessFacts.sameAs`, `subOrganization` from `businessFacts.branches`, `hasOfferCatalog` from `SERVICE_IDS`, `publishingPrinciples` → `/about#editorial`).
4. Inline consumer refactor: `Footer.tsx`, `Contact.tsx`, `AboutSection.tsx`, `ServiceNetwork.tsx`, `EEATBlock.tsx`, `eeatFacts.ts` still hold their own literals. They will read from `businessFacts` next pass.
5. Prerender manifest entries for `/about#editorial` fragment.
6. Refresh of `audits/indexation-priority.csv`, `audits/schema-validation.csv`, `audits/snippet-length.csv`, `audits/entity-audit.csv` for the two new pages.

## Regression surface

- Two new routes, two new page components — additive only.
- `TimestampBadge` change is backward-compatible: existing call sites (no `pageId`/`pageUrl`) render exactly as before via the fallback branch.
- `get_business_info` MCP tool payload gained fields but no field was removed or renamed — safe for existing MCP consumers.
- Footer added a new row; existing rows unchanged.
- `entityGraph.ts` exports are additive.
- Sitemap generator adds 2 URLs; existing entries and priorities unchanged.

## Honest impact (unchanged from the v2 plan)

Phase 3 will not by itself move Moz DA or Ahrefs DR by more than 1 point in 3–6 months — the referring-domain graph is unchanged. It measurably improves:
- Indexed URL count (+2 today, +5–8 after deferred steps ship)
- AI Overview / Perplexity / Gemini citation eligibility (entity clarity + editorial policy + real freshness)
- Rich Result eligibility (+8–12% after Organization schema enrichment ships)
- Engineering-v1 scorecard rows 09-Entity-SEO, 10-AI-Search, 11-EEAT, 22-AI-Trust

Domain Authority itself remains an off-site lever — see `MARKETING_CHECKLIST.md`.
