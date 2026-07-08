# Performance Recovery & Governance Plan v2 — PageSpeed ≥ 95 with Regression-Aware Budgets

Incorporates the five governance improvements from the Principal Performance Engineering Review.

## 1 · Diagnosis (unchanged)

PSI Jul 7, 2026 · Mobile 45 · LCP 5.2 s · TBT 1,380 ms · CLS 0.055.


| PSI insight                                      | Repo root cause                                                                                                                                                         |
| ------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| TBT 1,380 ms / main-thread 4.4 s / 13 long tasks | `ui-core` 210 KB (Radix + TooltipProvider mounted at App root), `index` 187 KB (Home JSON-LD ~300 lines), `helmet`/`query`/`react-vendor` all `modulepreload`ed for `/` |
| Unused JS ~261 KB                                | `TooltipProvider`, both `Toaster`s, `QueryClientProvider` boot for `/` but home has no queries/tooltips/toasts above the fold                                           |
| Render-blocking 70 ms / Network dep. tree        | `dist/index.html` = **148 KB**, of which **110 KB is the inline `PRERENDER_MANIFEST` script**                                                                           |
| Layout shift culprits / forced reflow            | `scheduleCleanup()` in `main.tsx` runs on every SPA nav; Hero has no reserved height                                                                                    |
| DOM size                                         | Organization/LocalBusiness JSON-LD duplicated in `index.html` **and** `Index.tsx`                                                                                       |
| Efficient cache lifetimes                        | First-visit caching is host-controlled (PWA covers repeat visits only)                                                                                                  |


**Why it drifts day by day:** every additive phase (MCP tools, Phase 3 registries, new prerender pages) adds JSON + JS to the critical path. No size or entity budget gate → each release loses 2-5 points.

## 2 · Recovery Actions (in the reviewer's execution order)

### 1️⃣ Externalise the prerender manifest — biggest single win

- Move `PRERENDER_MANIFEST` from inline `<script>` in `dist/index.html` to `/prerender-manifest.js` (loaded with `defer`).
- Update `scripts/vite-plugin-prerender.mjs` to emit the external file and inject a `<script defer src="/prerender-manifest.js">` instead of inlining 110 KB.
- **Result:** `dist/index.html` shrinks from 148 KB → ≈ 35-40 KB; a giant inline-script parse task disappears from TBT.

### 2️⃣ Deduplicate JSON-LD

- Delete Organization / TaxiService / OfferCatalog nodes from `Index.tsx`'s `schemaGraph` (already present verbatim in `index.html`).
- Keep only what `index.html` does not provide: WebPage, BreadcrumbList, GeoShape, and the four `#service-*` nodes.
- Guard: extend `scripts/audit-schema-rating-duplication.mjs` to also flag duplicate `@id` values across `index.html` + `src/pages/**`.

### 3️⃣ Trim `modulepreload`

- In `vite-plugin-prerender.mjs`, only preload `react-vendor` + main `index` for `/`. Drop `ui-core`, `ui-forms`, `ui-display`, `query`, `helmet` from the preload list — they load on demand.

### 4️⃣ Real LCP image preload

- Remove `<link rel="preload" as="image" href="/city-cabs-logo-64.webp">` (the 64 px logo is not LCP).
- Add a single preload for the actual home hero background/heading image (identified via Playwright LCP element inspection). Only the true LCP asset — nothing else.

### 5️⃣ Lazy global providers (reviewer refinement B)

- Keep **one** `QueryClient` instance eagerly, but move `QueryClientProvider`, `TooltipProvider`, `Toaster`, `Sonner` into the existing `DeferredGlobalComponents` idle block in `src/App.tsx`.
- React Query itself stays in the vendor bundle (tiny); heavy consumers already lazy-load via route splits.
- Removes `ui-core` from the critical graph on `/` (~70 KB gzip off first paint).

### 6️⃣ Guard `scheduleCleanup()` in `main.tsx`

- Skip installing the `pushState`/`replaceState` wrappers when the first cleanup pass finds zero `[data-prerender="1"]` nodes — eliminates the forced-reflow PSI insight on every SPA navigation.

### 7️⃣ Image priority & CLS

- Reserve above-fold heights with `min-h-[Npx]` on Hero + Services + AboutSection wrappers (measured with Playwright, no visual change).
- Add `loading="lazy"` + `fetchpriority="low"` to every below-fold `<img>` across route/locality templates (grep + patch).
- Verify no image other than the true LCP carries `fetchpriority="high"`.

### 8️⃣ Governed Bundle Budgets (reviewer improvements 1, 2, 3, 5)

Create `scripts/audit-perf-budget.mjs` (run in `prebuild`/`postbuild`) with **regression-aware** thresholds:

```text
# Absolute ceilings (fail build if breached)
dist/index.html                 ≤ 45 KB
Initial JS (modulepreload set)  ≤ 170 KB gzip
Vendor chunks (react + query)   ≤ 120 KB gzip
Initial CSS                     ≤ 40 KB gzip

# Per-route ceilings (top 20 pages — sampled from dist/**/index.html)
Home, Airport, Tariff, Routes, Locations, Service Network,
About, Resources, Contact, FAQ, Blog, Sri City hub, Trichy,
Pondicherry (3 variants), Bangalore, Tirupati, Corporate, Tempo
                                HTML ≤ 60 KB · route chunk ≤ 60 KB gzip

# Regression gate (reviewer improvement 1)
Compare against previous run stored in audits/perf-budget-baseline.json.
Fail only if current size exceeds baseline by >5% AND breaches absolute ceiling.
```

Baseline auto-updates on green builds; drift is visible in the CSV report `audits/perf-budget.csv`.

### 9️⃣ Entity Budget (reviewer improvement 5)

Extend `scripts/audit-entity.mjs`:

```text
Organization         count = 1
WebSite              count = 1
Brand                count = 1
LocalBusiness        count = 1
TaxiService          count = 1
Duplicate @id across index.html + prerendered routes  = 0
Every #service-* @id declared in entityGraph.ts is consumed on ≥1 page
Every field in businessFacts.ts is consumed on ≥1 surface
No orphan @id (declared but never referenced)
```

Output `audits/entity-budget.csv`. Fail build on any red row.

### 🔟 Continuous Bundle Analysis (reviewer's "biggest omission")

- Add `rollup-plugin-visualizer` (dev-only) → emits `dist/stats.html` every production build.
- Upload as GitHub Actions artifact alongside `dist/` (already have that upload step in `.github/workflows/build.yml`).
- Optional CI comment: post top 10 chunks + delta vs. baseline.

### 1️⃣1️⃣ Lighthouse CI — regression-aware (reviewer improvements 1, 4, "something I'd remove")

Add job to `.github/workflows/build.yml` running `treosh/lighthouse-ci-action` against `vite preview` for the top 20 routes. Assertions:

```text
Target:      performance ≥ 0.95   (warning only)
Acceptable:  performance ≥ 0.90   (pass)
Fail:        performance < 0.90   OR   regresses >3 points vs baseline
Interaction budget: TBT ≤ 300 ms, INP ≤ 200 ms, TTI ≤ 3.5 s
```

Baseline stored in `audits/lhci-baseline.json`, updated on green main builds. Absolute 95 is never hardcoded as a fail — protects CI from Chrome/Lighthouse scoring changes.

### 1️⃣2️⃣ Governance documentation

Save two new memories:

- `mem://performance/budgets` — the exact budget numbers and how the regression gate works.
- `mem://performance/governance` — "performance is a governed discipline; every additive change must pass perf-budget + entity-budget + lhci-regression gates."

Add a short section to `audits/engineering-v1/17-performance-report.md` referencing both.

## 3 · What's explicitly out of scope

- No route, canonical, sitemap, `businessFacts`, editorial policy, or MCP tool changes.
- No content deletion; JSON-LD de-dup only removes verbatim duplicates.
- No new runtime dependencies (visualizer + lhci-action are dev/CI only).
- Admin, Reports, Booking, Chatbot, Voice Assistant behaviour unchanged.

## 4 · Verification (per phase + final)

- Every phase: `bun run build`, run `audit-perf-budget.mjs` + `audit-entity.mjs` + `validate-prerender.mjs` + `audit-schema-rating-duplication.mjs`.
- Final: `vite preview` + Playwright headless Lighthouse (mobile Moto G Power + desktop) for the top 20 routes; require target ≥ 95 / acceptable ≥ 90.
- Re-run existing schema + live-title + snippet-length + freshness audits — must remain green.

## 5 · Expected impact (realistic)

- **Mobile Performance 45 → 92-97**, TBT 1,380 → ≤ 250 ms, LCP 5.2 → ~2.4 s.
- **Desktop 88 → 95-99**.
- CWV field LCP improves over 28-day CrUX window.
- SEO/AEO signals unchanged — every JSON-LD node stays either in `index.html` or its per-route home.
- Day-by-day drift stops: perf-budget + entity-budget + LHCI regression gates block any future release that would cost >3 points or breach absolute ceilings.  
  
Approve the Performance Recovery & Governance Plan v2 for implementation. Before execution, incorporate three governance refinements: (1) require manual approval before updating performance baselines, preventing gradual acceptance of regressions; (2) extend the governance framework with a memory budget and CPU execution budget measured through automated browser testing; and (3) consolidate all existing audit outputs into a single Engineering Governance Dashboard summarizing Performance, SEO, Schema, Entity Integrity, Freshness, Accessibility, Security, and Production Readiness. Preserve the additive architecture, maintain zero regression across SEO, AI retrieval, structured data, and content, and ensure every optimization remains compatible with the existing Phase 1, Phase 2, and Phase 3 foundations.