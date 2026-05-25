# Three GSC fixes — deep audit + structural fix

## Issue 1 — `/chennai-to-pudukkottai-taxi` Soft 404 (affects all routes silently)

**Root cause:** Lovable hosting's SPA fallback serves `dist/index.html` for every extension-less URL — it does NOT serve the prerendered `dist/chennai-to-pudukkottai-taxi.html` file the build script writes. The HTML Googlebot receives contains only a JS manifest injector (`'+esc(m.d)+'` literals visible) and the homepage H1 "City Cabs Chennai". Confirmed by `curl`. Pudukkottai is flagged first because GSC inspected it most recently, but **every route page has the same thin first-pass HTML** — the others are queued behind it.

**Fix:** Stop relying on per-route HTML files Lovable won't serve. Inline the per-route critical content directly into `dist/index.html` via a script that, before React mounts, reads the URL and writes the right `<title>`, `<meta description>`, `<link canonical>`, **and an SSR-style content block (h1 + intro paragraph + highlights + FAQ headings)** into the DOM. Then mirror the same content into a `<noscript>` block so JS-less crawlers see it too.

Concretely, in `scripts/vite-plugin-prerender.mjs`:

- Extend `META_MANIFEST` to also store `h1`, `intro`, `highlights[]`, `faqs[]` (not just title/desc/canonical).
- Replace the current title-only injector with one that also writes a hidden-but-crawlable `<div id="prerender-content">` containing `<h1>`, intro `<p>`, highlights `<ul>`, and FAQ Q&A — appended to `<body>` before React hydrates (React replaces `#root`, leaving this block intact under it).
- Add a `<noscript>` mirror of the same block in the root template for non-JS crawlers.
- Keep the per-route `.html` files (cheap, harmless) for any crawler that does request them directly.

**Audit:** run `node scripts/audit-seo-uniqueness.mjs` after build to confirm every route serves unique title + canonical + visible H1 in raw HTML.

---

## Issue 2 — `/book-reliable-cab-in-chennai` (and siblings) referring to `/cab-booking-chennai`

**Root cause:** Legacy slugs were consolidated to canonical `/cab-booking-chennai`, but several places still link to or list the legacy URLs, so Google keeps discovering them and reporting "Duplicate, Google chose different canonical."

**Deep-audit findings (already grep'd):**


| File                                             | Lines    | What it does                                                                                        |
| ------------------------------------------------ | -------- | --------------------------------------------------------------------------------------------------- |
| `src/pages/Sitemap.tsx`                          | 333, 336 | Visible footer-sitemap links to `/book-reliable-cab-in-chennai` and `/reliable-cab-booking-service` |
| `scripts/generate-sitemaps.mjs`                  | 236–237  | Includes legacy slugs in the auto-generated URL list                                                |
| `src/components/admin/SystemReportGenerator.tsx` | 89       | Internal admin report (no SEO impact, leave)                                                        |


I will also grep for any other Navigate-redirect targets across `src/App.tsx` and remove all public-facing links/sitemap entries pointing at any URL that is a redirect rather than a real page. Same scan will be applied to route URLs (any `Navigate` from a legacy route name).

**Fix:**

1. In `src/pages/Sitemap.tsx`, replace both legacy links with a single link to `/cab-booking-chennai` (label: "Book a Reliable Cab").
2. In `scripts/generate-sitemaps.mjs`, remove the two legacy entries from the URL list. Regenerate `public/sitemap-*.xml`.
3. Re-verify `public/sitemap-pages.xml`, `sitemap-priority.xml`, `sitemap-long-tail.xml`, `sitemap-routes.xml` contain **zero** legacy/redirect URLs.
4. Keep the `<Navigate>` aliases in `App.tsx` so any external backlink still 200s through the canonical (this is correct; Google will eventually drop the duplicates once nothing links to them).

---

## Issue 3 — Blog has only 3 stub cards, zero real articles

**Root cause:** `src/pages/Blog.tsx` declares 3 BlogPosting JSON-LD entries pointing at `/blog/top-10-tourist-destinations-near-chennai`, `/blog/essential-tips-outstation-travel`, `/blog/chennai-airport-transfer-guide` — but **those URLs don't exist** (no routes registered), so structured-data validation passes but every "Read More" button is dead and the linked URLs return the SPA homepage shell → soft 404 risk and AI-search/citation invisibility.

**Fix — build 6 full long-form articles** (1,500–2,000 words each, AEO/GEO/AI-search-optimized):

1. `/blog/top-10-tourist-destinations-near-chennai`
2. `/blog/essential-tips-outstation-travel-from-chennai`
3. `/blog/chennai-airport-transfer-guide`
4. `/blog/chennai-to-tirupati-one-day-trip-guide-2026`
5. `/blog/best-time-to-visit-pondicherry-from-chennai`
6. `/blog/chennai-airport-to-omr-cab-fare-guide`

Each article page (one shared `BlogArticle.tsx` template + 6 content modules in `src/data/blogPosts.ts`) ships:

- Unique `<title>` ≤60 chars, meta description ≤160, self canonical
- Single `<h1>`, semantic `<article>` with H2/H3 outline, table of contents
- Article schema (headline, author, datePublished, dateModified, image, wordCount, articleSection)
- BreadcrumbList schema (Home › Blog › Article)
- FAQPage schema (5–8 Q&A per article)
- SpeakableSpecification (for Google Assistant / AI voice answers)
- HowTo schema where relevant (e.g. airport-transfer guide)
- Geo meta tags + LocalBusiness reference
- Internal links to related route pages (e.g. `/chennai-to-tirupati-cab`) and locality hubs
- Open Graph + Twitter card with article-specific image
- Inline images with descriptive alt text, lazy-loaded, width/height set
- "Last updated" visible timestamp
- Author byline ("City Cabs Editorial Team") with author page reference  
relevat CTA and internal links and external links as per the seo standard

**Route + sitemap changes:**

- Register 6 new routes in `src/App.tsx` (lazy-loaded).
- Add 6 URLs to `public/sitemap-pages.xml` (or a new `sitemap-blog.xml` referenced from `sitemap-index.xml`).
- Extend `STATIC_PAGE_META` in `scripts/vite-plugin-prerender.mjs` with the 6 article meta entries so the prerender injector serves correct first-pass HTML.
- Update `src/pages/Blog.tsx` so each card links to its real URL, and add the 3 new cards.

---

## Files to change

- `scripts/vite-plugin-prerender.mjs` — extend manifest + injector to include H1/intro/highlights/FAQ, add `<noscript>` mirror
- `src/pages/Sitemap.tsx` — remove legacy alias links
- `scripts/generate-sitemaps.mjs` — drop legacy entries from URL list
- `public/sitemap-pages.xml`, `public/sitemap-long-tail.xml` (regenerate)
- `src/data/blogPosts.ts` (new) — 6 long-form articles + schema metadata
- `src/pages/BlogArticle.tsx` (new) — shared article template with full schema graph
- `src/pages/Blog.tsx` — wire up 6 real article cards
- `src/App.tsx` — register 6 blog article routes
- `public/sitemap-pages.xml` — add 6 blog URLs
- `sitemap-index.xml` — bump lastmod

## What the user needs to do after deploy

1. Search Console → Sitemaps → resubmit `sitemap-index.xml`.
2. URL Inspection → "Request Indexing" for `/chennai-to-pudukkottai-taxi` and the 6 new blog URLs (10/day limit).
3. Wait 1–3 weeks for soft-404 / duplicate-canonical errors to clear on the next recrawl.