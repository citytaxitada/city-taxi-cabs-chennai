## SEO Architecture & Sitemap Refactor

Goal: bring `cabschennai.in` in line with Google Search Central guidelines — eliminate fragment URLs, duplicate paths, stale `lastmod`, and consolidate cannibalised landing pages — **without rewriting working pages or losing existing rankings**.

### What we found in the current codebase

| Issue | Evidence |
|---|---|
| 30 fragment URLs in `sitemap.xml` | `/routes#chennai-nellore`, `/routes#chennai-coimbatore`, etc. (generate-sitemap `routeHubAnchors`) |
| 134 deeply-nested `/tamil-nadu/{district}/{taluk}` URLs | App route `/tamil-nadu/:district/:taluk[/:city]` + DB slugs like `ariyalur/sendurai` |
| Duplicate cab-booking pages | `/book-reliable-cab-in-chennai` + `/reliable-cab-booking-service` |
| Same `lastmod` for every URL | Static pages all stamped with `today` instead of real edit dates |
| Sitemap not split | Only one `sitemap.xml`; `generate-sitemap-index` function exists but no static snapshots |
| Sitemap index points to non-existent files | `/sitemap-static.xml`, `/sitemap-routes.xml`, etc. are listed but never written to `public/` |
| Hreflang missing `ta-IN` | `hreflangLocales.ts` ships 17 English variants only |

We will NOT touch: working dedicated route pages, locality content, TN page templates, booking flow, admin UI.

---

### Phase 1 — URL structure & redirects (no content rewrites)

1. **Drop fragment URLs from sitemap.** Remove the `routeHubAnchors` block from `supabase/functions/generate-sitemap/index.ts`. The 30 destinations stay discoverable via the `/routes` hub page (already crawlable).
2. **Consolidate duplicate cab-booking pages.**
   - Add new route `/cab-booking-chennai` in `App.tsx` rendering the stronger of the two existing components (keep `BookReliableCab.tsx`, point its canonical to `/cab-booking-chennai`).
   - Add `<Navigate replace>` 301-style redirects in `App.tsx`:
     - `/book-reliable-cab-in-chennai` → `/cab-booking-chennai`
     - `/reliable-cab-booking-service` → `/cab-booking-chennai`
   - Mirror these in `public/_redirects` and `public/.htaccess` with real 301 status for non-SPA crawlers.
   - Remove the two old paths from sitemap; add the new one.
3. **Resolve `/tamil-nadu/{district}/{taluk}` duplication.**
   - Keep the DB & route handler intact (no breaking change), but in `TNLocationPage.tsx` set `<link rel="canonical">` to the **flat district-level URL** `/tamil-nadu/{district}` for taluk pages whose word-count is `<600`. Pages ≥600 words and unique stay self-canonical (legitimate destinations).
   - In sitemap generator, emit only:
     - `/tamil-nadu/{district}` (always)
     - `/tamil-nadu/{district}/{taluk}` only when `word_count >= 600 AND content_status = 'published' AND uniqueness_score >= threshold` (already partly enforced — tighten to 600 words to match the user's programmatic-SEO rule).
   - 3-segment URLs (`/tamil-nadu/d/t/city`) get `noindex,follow` via `SEOHead noIndex` prop and are excluded from sitemap entirely.
4. **Flat Chennai canonical** is already correct (`/chennai/{area}`) — no action.

### Phase 2 — Sitemap split & metadata accuracy

5. **Split `generate-sitemap` into 4 outputs** that match the existing `sitemap-index` plan:
   - `sitemap-pages.xml` — core + service + landing (~25 URLs)
   - `sitemap-routes.xml` — dedicated `/chennai-to-*` route pages only (~3, growing)
   - `sitemap-locations.xml` — 30 Chennai localities + qualifying TN pages
   - `sitemap-index.xml` — references the three above
6. **Real `lastmod` dates.** Add a `LASTMOD_MAP` constant in the edge function keyed by route → ISO date, sourced from a new `src/config/pageLastmod.ts` we maintain manually for static pages. DB-driven pages already use `updated_at`. Stop stamping `today` on everything.
7. **Snapshot to `public/`.** Update `scripts/snapshot-sitemap.mjs` to fetch all four files and write them to `public/sitemap-pages.xml`, `public/sitemap-routes.xml`, `public/sitemap-locations.xml`, `public/sitemap-index.xml`. Update `public/robots.txt` Sitemap directive to point at `sitemap-index.xml`.
8. **Cap each sitemap at 200 high-quality URLs** (already well under). Document the 600-word + published gate in a comment block.

### Phase 3 — International SEO

9. **Add `ta-IN` hreflang** to `src/config/hreflangLocales.ts` (alongside existing `en-*` variants). Keep self-referencing URL until Tamil translations exist; this satisfies the user's `ta-in` requirement and signals India targeting without creating thin duplicate pages.
10. **Verify `LocalBusiness`, `Service`, `FAQPage` JSON-LD** is already emitted (it is, via `pageGraph.ts`). Add a one-time admin validator run note — no code change unless gaps found.

### Phase 4 — Internal linking & orphan check

11. **Locality → Routes → Services → Locations weave**: extend `internalLinksMap.ts` so every Chennai locality page links to ≥3 outstation routes and ≥2 services; every route page links back to ≥3 popular pickup localities. Audit for any page reachable in >3 clicks via a new admin script `scripts/audit-link-depth.mjs` (read-only, prints orphans).

### Phase 5 — Admin visibility

12. Extend `src/components/admin/SystemReportGenerator.tsx` to surface:
    - Sitemap URL counts per file (4 splits)
    - List of redirected old URLs
    - List of `noindex` TN pages
    - Pages still missing `lastmod` overrides

### Files touched (estimate ~12)

```text
supabase/functions/generate-sitemap/index.ts          (split + drop fragments)
supabase/functions/generate-sitemap-index/index.ts    (point to real files, 600-word gate)
scripts/snapshot-sitemap.mjs                          (write 4 files)
scripts/audit-link-depth.mjs                          (new, read-only)
src/App.tsx                                           (new /cab-booking-chennai + 2 redirects)
src/pages/TNLocationPage.tsx                          (canonical + noindex logic)
src/config/hreflangLocales.ts                         (add ta-IN)
src/config/pageLastmod.ts                             (new — manual lastmod map)
src/data/internalLinksMap.ts                          (denser cross-linking)
src/components/admin/SystemReportGenerator.tsx       (visibility additions)
public/_redirects                                     (2 new 301s)
public/.htaccess                                      (mirror redirects)
public/robots.txt                                     (point at sitemap-index.xml)
```

### Out of scope (intentionally)

- Rewriting any page content, FAQs, or templates (separate task).
- Removing or merging Chennai locality pages — all 30 are above the quality gate already.
- Adding a Tamil-language content layer — only the hreflang signal is added now; full `ta-IN` URLs are a future phase.
- Touching booking flow, admin auth, or pricing engine.

### Success criteria

- 0 `#` URLs in any sitemap.
- 0 duplicate canonical clusters (verified by crawling sitemap and comparing canonicals).
- `sitemap-index.xml` resolves; all 3 child sitemaps return 200 with valid XML.
- `lastmod` varies per URL based on real change date.
- Old `/book-reliable-cab-in-chennai` and `/reliable-cab-booking-service` return 301 to `/cab-booking-chennai`.
- Admin SystemReport shows the new metrics.
