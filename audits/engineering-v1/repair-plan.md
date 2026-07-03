# Repair Plan (Phased)

Every item lists **Reason · Benefit · Risk · Effort · Regression risk · Dependencies**.

---

## Phase A — Critical (ship before next content batch)

### A-1 · Convert page-aliases to 301 redirects
- **Reason:** `/book-reliable-cabs-in-chennai` and `/reliable-cab-booking-service-in-chennai` render alias pages instead of redirecting, creating duplicate-canonical risk.
- **Benefit:** Consolidates link equity to `/cab-booking-chennai`; removes duplicate-cluster demotion risk.
- **Risk (of not doing):** Recurrence of the June-2026 duplicate-canonical incident.
- **Effort:** 0.5 d
- **Regression risk:** Low — replace with `<Navigate replace>` and remove alias components.
- **Dependencies:** none.

### A-2 · Verify unique metadata on six Sri City hub URLs
- **Reason:** Six routes render one component; uniqueness relies entirely on prerender injection.
- **Benefit:** Prevents Google merging the cluster.
- **Risk:** Duplicate cluster demotion; wasted crawl budget.
- **Effort:** 1 d (audit + patch prerender map).
- **Regression risk:** Low.
- **Dependencies:** A-1 pattern.

### A-3 · Wrap `<Routes>` in `ErrorBoundary`
- **Reason:** A single render bug currently white-screens the SPA.
- **Benefit:** Graceful degradation.
- **Effort:** 0.25 d · **Regression:** none.

---

## Phase B — High

### B-1 · Kill production `console.*` residue
- **Reason:** ~30 debug logs shipping to browsers.
- **Effort:** 0.5 d · **Regression:** none · Wrap in `import.meta.env.DEV` or use a `logger` util.

### B-2 · Retire `as any` in `SystemReportGenerator.tsx` (22 occurrences)
- **Reason:** Highest single-file `any` cluster; report tooling crashes silently.
- **Effort:** 1–2 d · **Regression:** Low.

### B-3 · Refactor 3 largest components (>1,000 LOC)
- Targets: `SystemReportGenerator`, `HotelComparison`, `ChennaiToPondicherryTaxi`.
- **Effort:** 5 d combined · **Regression:** Medium — do behind feature flags and snapshot tests.

### B-4 · Extend Breadcrumb + Speakable to Tier S/A pages
- **Reason:** Rich-result eligibility + AI-Overview readiness (reports 08/10/16).
- **Effort:** 1 d · **Regression:** none.

### B-5 · Icon-only button `aria-label` audit
- **Reason:** WCAG button-name failures on 23 files with `size="icon"`.
- **Effort:** 0.5 d · **Regression:** none.

### B-6 · Harden `resubmit-sitemap` edge function
- **Reason:** `verify_jwt=false` with no shared secret / rate limit.
- **Effort:** 0.5 d · **Regression:** Low.

---

## Phase C — Medium

### C-1 · Enable `strictNullChecks` (phased strict-mode migration, step 1)
- **Effort:** 3–5 d · **Regression:** Medium — surfaces existing null bugs.

### C-2 · Add OfferCatalog to `/tariff` + service hubs (Report EG2)
- **Effort:** 0.5 d.

### C-3 · Anchor-text diversification on Footer + PopularRoutes
- **Effort:** 0.5 d.

### C-4 · `<link rel="preload" as="image">` for LCP hero
- **Effort:** 0.1 d.

### C-5 · Duplicate-id audit on admin tables (`URLIssuesTable`, `SystemReportGenerator`)
- **Effort:** 0.5 d.

### C-6 · Verify Google Maps API key referer restrictions in GCP Console
- **Effort:** 0.1 d · **Regression:** none.

### C-7 · Delete stale sitemap files on disk
- **Effort:** 0.1 d · **Regression:** none.

---

## Phase D — Enhancement

### D-1 · Enable full TypeScript `strict:true` (after C-1)
- **Effort:** 5 d additional · **Regression:** Medium.

### D-2 · Migrate 6 hand-written Pondy pages onto `RoutePageTemplate`
- **Effort:** 2–3 d.

### D-3 · Split `routeDetails.ts` (1,480 LOC) by slug
- **Effort:** 2 d.

### D-4 · Add AVIF variants for hero imagery via `vite-imagetools`
- **Effort:** 0.5 d.

### D-5 · Boilerplate-ratio sampler script (target <30%)
- **Effort:** 0.5 d.

### D-6 · `madge --circular src/` in CI
- **Effort:** 0.25 d.

### D-7 · Retire unused edge functions (`batch-generate-content`, `generate-location-content`, dual sitemap fns) after confirming zero external references.
- **Effort:** 0.5 d.

---

## Sequencing Recommendation
1. Execute Phase A this week (blocks GSC risk).
2. Interleave B-1 → B-6 across next sprint.
3. Schedule C-1 (strict-null migration) as a dedicated cycle — do not mix with feature work.
4. Phase D items are opportunistic; pull in only when a related area is already open.

**Do not** start Batch B5 content expansion until Phase A + B-4 are complete. The audit's headline finding is that engineering hygiene, not content volume, is the current bottleneck.
