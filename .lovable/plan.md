## Diagnosis — why GSC numbers dropped

I crawled the live site exactly the way Googlebot's first-pass indexer does (raw `GET`, no JS) and the result is the same on every URL I tested (`/sri-city`, `/chennai-to-pondicherry-taxi`, `/chennai/adyar`):

```
<title>City Cabs Chennai — Outstation, Airport & One-Way Drop Taxi</title>
words on page: 66
```

That is the smoking gun. All four GSC drops are downstream effects of the same root cause:


| Report                                                                  | Number             | What's really happening                                                                                                                                                                                                                                             |
| ----------------------------------------------------------------------- | ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| HTTPS coverage                                                          | 104 → 90           | Tracks "indexed HTTPS pages". Drops when pages get de-indexed, not an HTTPS bug. Our `https-audit-report.json` is still 445/445 passing.                                                                                                                            |
| Page indexing                                                           | 107 → 97 (102 now) | 12 pages are flagged **Soft 404**. Googlebot's first pass sees a 66-word shell with the SAME title on hundreds of URLs → "Duplicate without user-selected canonical" → soft-404.                                                                                    |
| Review snippets                                                         | 582 → 520          | `AggregateRating` is emitted on every indexed page; review count moves 1:1 with index count.                                                                                                                                                                        |
| FAQ valid                                                               | 100 → 89           | Same index movement **plus** Google's own banner: "As of May 7 2026, FAQ rich results are no longer appearing in Google Search. Report removed June 2026." This metric is being deprecated by Google — partial drops here are now permanent regardless of our code. |
| CTR / impressions flat, only `/sri-city`, `/tada`, `/mugappair` ranking | —                  | Same cause: only the routes whose URL slug *uniquely contains* the destination keyword survive duplicate-detection on the shell-title pass.                                                                                                                         |


The prerender plugin (`scripts/vite-plugin-prerender.mjs`) does inject a per-route manifest, but it sets the title via `document.write()` — that requires JS execution. Googlebot's first indexing pass uses the raw HTML; the per-route title only appears after the much-later render pass. Pages that don't survive the first pass never get rendered.

I also confirmed `/sri-city.html` (flat file) returns 200 with the right title, but `/sri-city` (canonical) returns the shell. Lovable's SPA fallback serves `dist/index.html` for every extension-less path, ignoring the nested `dist/sri-city/index.html` we generate.

## Plan (4 phases, ~prioritised)

### Phase 1 — Stop the title leak at the source (biggest single-day win)

Make the static `<title>` / `<meta description>` / `<link rel="canonical">` in `dist/index.html` **route-aware on the server side** without needing a server:

1. Inside `scripts/vite-plugin-prerender.mjs`, in addition to the existing manifest, write **one `dist/<path>/index.html` per indexable URL** where the `<title>`, `<meta description>`, `<link rel="canonical">`, OG tags and the visible `<h1>` + 250-word intro are baked into the static HTML.
2. Move those nested files into `public/<path>/index.html` so Lovable serves them as static assets **before** falling back to the SPA shell (this *is* supported — `public/google2fb31ccb3f04a51f.html` already proves static nested files are served). Add `scripts/validate-prerender.mjs` to assert every sitemap URL has a matching static file at build time.
3. Replace the `document.write()` injector with a no-op fallback (kept only for routes that don't have a flat file yet).

Result: Googlebot's first-pass HTML for `/sri-city` returns `<title>Chennai to Sri City Taxi ₹3,000 | 24/7 One Way Cab</title>` and ~700 words of unique copy — the same content the JS-rendered page eventually shows.

### Phase 2 — Cure the 12 Soft 404 pages

Pull the exact 12 URLs from GSC's "Soft 404" panel (I'll add a one-click export in the admin SEO dashboard), then:  
[https://cabschennai.in/tempo-traveller-chennai](https://cabschennai.in/tempo-traveller-chennai)  
[https://cabschennai.in/chennai/koyambedu](https://cabschennai.in/chennai/koyambedu)  
[https://cabschennai.in/chennai-to-arakkonam-taxi](https://cabschennai.in/chennai-to-arakkonam-taxi)  
[https://cabschennai.in/chennai-to-dharmapuri-taxi](https://cabschennai.in/chennai-to-dharmapuri-taxi)  
[https://cabschennai.in/chennai-to-erode-taxi](https://cabschennai.in/chennai-to-erode-taxi)  
[https://cabschennai.in/chennai-to-dindigul-taxi](https://cabschennai.in/chennai-to-dindigul-taxi)  
[https://cabschennai.in/chennai-to-vellore-taxi](https://cabschennai.in/chennai-to-vellore-taxi)  
[https://cabschennai.in/chennai-to-kanchipuram-taxi](https://cabschennai.in/chennai-to-kanchipuram-taxi)  
[https://cabschennai.in/chennai-to-rameswaram-taxi](https://cabschennai.in/chennai-to-rameswaram-taxi)  
[https://cabschennai.in/chennai/medavakkam](https://cabschennai.in/chennai/medavakkam)  
[https://cabschennai.in/contact](https://cabschennai.in/contact)  
[https://cabschennai.in/chennai/porur](https://cabschennai.in/chennai/porur)

- Audit each against the 700-word minimum (memory rule).
- If the route is genuinely thin (e.g. a near-duplicate of another route) → 301 it to the strong sibling and remove it from `sitemap-*.xml`.
- If it's salvageable → run it through `BulkContentGenerator` to lift word count, add a unique TLDR block, route-specific FAQ, and a `heroImage`.

### Phase 3 — Acknowledge the FAQ deprecation, harden Review/AggregateRating

- Keep FAQ JSON-LD (still used by AI Overviews / Perplexity / ChatGPT Search) but stop tracking the FAQ rich-result number — it's going to zero by design.
- Add `reviewCount` alongside `ratingCount` on every page emitting `AggregateRating` (the "Review snippets" panel screenshot shows GSC has started passing/failing on this rule). Today only `ratingCount` is set in `src/config/ratingConfig.ts`.
- Run the SEO dashboard rescan to push fresh structured data to GSC.

### Phase 4 — Long-tail crawl-budget cleanup

- Consolidate `sitemap-long-tail.xml` (93 URLs) — most of these are the duplicate cohort. Keep only entries that already pass the 700-word audit.
- Drop `/cab-booking-chennai`, `/sitemap` and any other utility routes from `sitemap-pages.xml`.
- Re-run `node scripts/audit-live-titles.mjs` after Phase 1 deploys and assert **zero** generic-shell titles before resubmitting the sitemap index.

## Technical notes (skip if not needed)

- Building the per-route static files at `public/<path>/index.html` keeps the SPA bundle untouched — the React app still hydrates on top of the prerendered HTML, so client navigation and the booking form behave identically. The hydration warning risk is mitigated because the prerendered DOM only contains the head + a static "above-the-fold" snapshot that matches what `RoutePageTemplate.tsx` / `LocalityPage.tsx` render on first mount.
- Source of truth for each route's title/description/H1/intro is already in `STATIC_PAGE_META` (pages) + `src/data/allRoutes.ts` + `src/data/chennaiLocalities.ts`. No new content authoring is required for Phase 1.
- Phase 1 is zero-risk for ranked pages (Sri City, Tada, Mugappair) — they already pass; they'll just get faster first-pass title detection.
- Expected timeline: Phase 1 deploy → 7–14 days for Google to recrawl the 49 not-indexed URLs → indexing count should climb back past 107 and continue.

## Question

Do you want me to do **Phase 1 only** (highest-impact, ~1 build cycle) and queue Phases 2–4 after we see the recrawl impact in GSC, or push **Phases 1 + 2 together** so the soft-404 cohort is fixed in the same crawl pass? go ahead carefully at one stretch.