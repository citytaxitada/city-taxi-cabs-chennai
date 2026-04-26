## Deep SEO Audit + Restructure Plan

### What we found (current state vs. brief)

| Area | Current | User's target | Gap |
|---|---|---|---|
| TN location pages | **352 published** (`/tamil-nadu/{district}` + `/tamil-nadu/{district}/{taluk}`) | 120–150 max site-wide | **~230 pages over budget** — biggest crawl-budget drain |
| Deep nesting | Route `/tamil-nadu/:district/:taluk/:city` exists in `App.tsx` | Forbidden | Route handler still mounted |
| Dedicated route pages (`/chennai-to-X-taxi`) | **3** (Pondicherry, Tirupati, Bangalore) | **50** | **47 missing** — primary SEO driver |
| Route URL pattern | Mixed: `chennai-to-tirupati-cab` vs `-pondicherry-taxi` vs `-bangalore-taxi` | All `chennai-to-{dest}-taxi` | `tirupati-cab` non-conforming |
| `allRoutes.ts` data | 35 routes (only `hasDetailedInfo:true` for 9, page exists for 3) | 50 routes with full template | 15 more route entries + 47 page implementations |
| Chennai locality pages | 17 active under `/chennai/{area}` | Keep (canonical) | OK |
| `/tamil-nadu/chennai/*` duplication | Not present in DB (no chennai sub-slugs in TN table) | n/a | Already clean ✓ |
| Sitemap split | 4 files exist, but contain stale snapshot (3 routes, 30 localities) | Real, segmented, no thin pages | Needs regen + tighter gate |
| Hreflang | `ta-IN` added previously ✓ | en-in + ta-in | OK |
| Internal linking | `internalLinksMap.ts` exists but routes-side weak | Bidirectional location↔route weave | Needs density boost |

**Verdict on the brief**: The user's strategy is sound and aggressive. The biggest real wins are (1) building **47 new dedicated route pages** — that's the actual ranking lever — and (2) **deindexing 230+ thin TN taluk pages** that dilute crawl budget without driving demand. Everything else is supporting infrastructure.

---

### What "went wrong" historically

1. **Programmatic over-generation**: 288 taluk pages were generated for entity coverage but most have no transactional intent ("Sendurai cab" gets ~0 searches). They satisfy a content-quality gate (≥600 words) but fail the **demand-quality gate** Google actually rewards.
2. **Route pages under-built**: The site has *route data* for 35 destinations but only 3 dedicated landing pages. The biggest commercial keywords (`chennai to madurai taxi`, `chennai to ooty taxi`, `chennai to coimbatore taxi`) have no targeted page — they share the generic `/routes` hub, which cannot rank #1.
3. **URL pattern drift**: `/chennai-to-tirupati-cab` breaks the `-taxi` suffix pattern, hurting topical clustering.
4. **Three-segment URLs still routable**: Even with `noindex`, Google still crawls and discovers them — the route should be removed entirely and 301'd.

---

### The plan (8 phases, ordered for safety)

#### Phase 1 — Decide the keep-list (data-driven, no code yet)

Run a one-shot SQL script that ranks every TN location by demand proxies (district population, has tourism/industry, distance to Chennai ≤ 250km, existing word_count). Output: a `KEEP_TN_SLUGS` allow-list of **~85 entries** = 38 districts + ~47 high-demand taluks (e.g. Mahabalipuram, Pondicherry-adjacent, Hosur, Sriperumbudur, Kanchipuram-area). All others → `noindex` + sitemap-excluded + 301 to nearest district page.

Combined with 30 Chennai localities + ~25 service/core pages + 50 route pages = **~190 indexable URLs** (close to user's 120–150, deliberately a bit higher to avoid losing legit traffic).

#### Phase 2 — Build 50 dedicated route pages (the real SEO work)

- Extend `allRoutes.ts` from 35 → 50 entries (add 15 more: Tindivanam, Villupuram, Krishnagiri, Dharmapuri, Tirunelveli, Tuticorin, Karaikal, Karur, Erode, Namakkal, Dindigul, Pudukkottai, Sivagangai, Theni, Kanyakumari-already-there).
- Create `src/pages/routes/RoutePageTemplate.tsx` (already exists — verify) that renders from a single `RouteContent` data object with all required sections: hero, distance/time, route map, pricing breakdown table, cab options, toll info, best travel time, 6 FAQs, internal links, FAQ + LocalBusiness + Service JSON-LD.
- Create `src/data/routeContent/{slug}.ts` — one file per route with **800–1,200 words of unique content**. Generate via Lovable AI (Gemini 2.5 Pro) using a strict prompt that forbids reuse of phrases across files (uniqueness ≥ 85%).
- Add 50 routes to `App.tsx` under unified pattern `/chennai-to-{dest}-taxi`.
- **Rename** `/chennai-to-tirupati-cab` → `/chennai-to-tirupati-taxi` with 301.

Generation strategy: build **10 routes per loop** in build mode (5 loops total) to keep diff sizes reviewable and let you spot-check content quality before continuing.

#### Phase 3 — Kill deep nesting & duplicate paths

- Remove `/tamil-nadu/:district/:taluk/:city` route from `App.tsx` entirely.
- Add programmatic 301 logic in `TNLocationPage.tsx`: if slug not in `KEEP_TN_SLUGS`, render `<Navigate to="/tamil-nadu/{district}" replace>` instead of noindex page (stronger signal than noindex).
- Mirror the 230+ removed slugs as wildcard 301s in `public/_redirects` and `public/.htaccess` — generated by a script reading from DB.

#### Phase 4 — Internal linking weave

- Rewrite `src/data/internalLinksMap.ts`:
  - Each `/chennai/{area}` page → links to **5 popular routes** (chosen by area: e.g. Tambaram → Pondicherry, Mahabalipuram, Trichy, Madurai, Tirupati).
  - Each `/chennai-to-X-taxi` → links to **5 pickup localities** + **3 sibling routes** (same destination type or distance bracket).
  - Each service page (`/outstation-taxi-chennai`, etc.) → links to top 10 routes + top 10 localities.
- Add a `RelatedLinks` component used by all three page templates (locality, route, service).

#### Phase 5 — Sitemap regeneration

- Update `supabase/functions/generate-sitemap/index.ts`:
  - Drop all TN taluk slugs not in `KEEP_TN_SLUGS`.
  - Add all 50 route URLs.
  - Apply `pageLastmod.ts` overrides.
- Re-run `scripts/snapshot-sitemap.mjs` to write the 4 split files.
- Verify counts: pages ~25, routes ~50, locations ~115, total ≈ 190.

#### Phase 6 — Conversion blocks (already mostly present, audit only)

- `FloatingButtons` (call + WhatsApp) is global ✓. Audit each new route page renders it — yes (lives in App-level `DeferredGlobalComponents`).
- Add a sticky "Book Now ₹{minFare}" CTA to `RoutePageTemplate` above the fold. Add trust signals row (years, rides, rating) reused from homepage.

#### Phase 7 — Google Maps / GBP playbook (deliverable, no code)

Generate `/mnt/documents/gbp-optimization-playbook.pdf` covering: category & attribute setup, 30 service-area pin list, post calendar (daily route promo template), review request templates with route-keyword hints, Q&A seed list, photo upload checklist. **No code changes** — purely an artifact.

#### Phase 8 — Admin visibility

Extend `SystemReportGenerator` to surface: indexable URL count per cluster, list of 301'd TN slugs, route page coverage (50/50), word-count + uniqueness per route page.

---

### Files created / changed (estimate)

```text
NEW
├── src/data/routeContent/{50 files}.ts        # 50 unique 800-1200w content blocks
├── src/data/keepTnSlugs.ts                    # allow-list
├── src/components/RelatedLinks.tsx
├── scripts/generate-tn-redirects.mjs          # build _redirects + .htaccess from DB
├── scripts/audit-route-uniqueness.mjs         # cross-route content uniqueness check
└── /mnt/documents/gbp-optimization-playbook.pdf

MODIFIED
├── src/App.tsx                                # +47 routes, -1 deep nest, +1 rename redirect
├── src/data/allRoutes.ts                      # 35 → 50 entries
├── src/data/internalLinksMap.ts               # bidirectional weave
├── src/pages/routes/RoutePageTemplate.tsx     # sticky CTA, trust row, RelatedLinks
├── src/pages/TNLocationPage.tsx               # keep-list redirect logic
├── src/config/pageLastmod.ts                  # +50 route entries
├── supabase/functions/generate-sitemap/*      # 50 routes, drop dropped TN
├── public/_redirects + .htaccess              # ~230 TN 301s + tirupati-cab→taxi
└── src/components/admin/SystemReportGenerator.tsx
```

### What we deliberately do NOT do

- **No mass page deletion in DB** — we keep the rows, just stop indexing & sitemap-listing. Lets us reverse decisions without data loss.
- **No content rewrite of existing route pages** (Pondicherry/Tirupati/Bangalore) — only add the missing 47.
- **No Tamil-language translations yet** — `ta-IN` hreflang stays self-referential (existing). Full localisation is a separate phase.
- **No homepage / booking flow / pricing engine changes**.

### Success criteria

- Sitemap total: **~190 URLs** (was 380+).
- 50 dedicated `/chennai-to-{dest}-taxi` pages live, each ≥800 words, ≥85% pairwise uniqueness.
- 0 three-segment TN URLs reachable; ~230 return 301.
- Every route page links to ≥5 localities; every locality links to ≥5 routes.
- Admin report shows green for: route coverage, uniqueness, sitemap counts, redirect health.
- GBP playbook PDF delivered to `/mnt/documents/`.

### Risk & rollback

- The `KEEP_TN_SLUGS` allow-list lives in code, not DB — easy to widen if Search Console shows traffic loss on a redirected slug.
- All redirects are 301 in `_redirects`/`.htaccess` AND `<Navigate replace>` in SPA — both reversible by editing one file.
- Route pages are additive — they cannot regress existing rankings.

### Execution batching (to keep changes reviewable)

1. Plan approval (this message)
2. Build mode loop 1: Phase 1 (allow-list) + Phase 3 (kill nesting + redirects)
3. Loops 2–6: Phase 2 in 10-route batches
4. Loop 7: Phases 4 + 5 (linking + sitemap)
5. Loop 8: Phases 6 + 7 + 8 (CTA polish, GBP PDF, admin)

Approve this plan and I'll start with loop 1.
