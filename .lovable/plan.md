# Redirect Architecture Investigation (read-only)

## A. Verdict
The CRM Redirect Manager rule `/www.cabschennai.in → /cabschennai.in` is a **database row with no runtime consumer**. It is not the production www redirect, cannot intercept a hostname, and has zero effect on crawling, indexing or performance. Classification: **ISOLATED** (dormant/inert). The real `www` redirect is a Lovable hosting platform 302.

## B. Where the CRM redirect is implemented
- Storage: Postgres table `public.redirects` (created in `supabase/migrations/20260129104853_...sql`; columns `from_path`, `to_path`, `status_code`, `is_active`, `hit_count`, `last_hit_at`). RLS: admin manage, public read of active rows.
- Row confirmed by direct query: 1 row, `from_path=/www.cabschennai.in`, `to_path=/cabschennai.in`, 301, active, `hit_count=0`, `last_hit_at=null`, created 2026-05-23.
- Readers of that table in the entire codebase:
  1. `src/components/admin/RedirectManager.tsx` — admin CRUD UI only.
  2. `src/hooks/useReportDataSources.ts` + `src/components/admin/SystemReportGenerator.tsx` — read-only reporting/PDF.
- No router, no middleware, no edge function, no build script reads it. `scripts/vite-plugin-prerender.mjs` builds its redirect set from `routeTable.redirects`, which is parsed from `<Navigate>` elements in `src/App.tsx` (`scripts/lib/route-inventory.mjs`) — never from the database.
- Not present in any generated redirect manifest, static HTML, sitemap or META_MANIFEST.
- `hit_count` is only ever written by a manual UPDATE; nothing increments it. The displayed 0 hits therefore does **not** represent production traffic measurement — it is a never-used counter.

## C. Does it affect the real www hostname?
**No.** Semantics are option A: the value is a URL *path*. `RedirectManager.addRedirect()` normalises input by prefixing `/`, which is why the hostname text became the path `/www.cabschennai.in`. Even conceptually it could only ever match `https://cabschennai.in/www.cabschennai.in`. Requesting that URL in production returns **404** (Lovable treats dotted paths as asset requests, so no SPA fallback), confirming nothing consumes the rule.

## D. Actual production redirect architecture
Measured with `curl`:
- `https://www.cabschennai.in/` → **302** → `https://cabschennai.in/`
- `https://cabschennai.in/` → **200** (no redirect)

This matches Lovable Support's statement: the www→apex redirect is issued at the hosting/CDN layer.

- CRM redirect involved: **NO**
- Lovable hosting redirect involved: **YES**
- Both involved: **NO**
- Redirect chain length: **1 hop** (302), terminating in a 200
- Chain or loop: **none**

## E. Chain / loop analysis
Only one DB row exists, so no duplicates and no conflicting destinations are possible. Its `from_path` (`/www.cabschennai.in`) does not appear in the route inventory, the sitemaps, internal links, the `<Navigate>` redirect set, or the retired TN slug map — so it cannot chain with, or loop against, any prerender-generated redirect.

## F. SEO / PageSpeed / Core Web Vitals impact
- Google crawling/indexing: none — the rule is never served and the path is not linked or sitemapped.
- Canonical URLs: none.
- Sitemap URLs (172): none — the path is absent from all sitemap files.
- Internal links: none — no link points to `/www.cabschennai.in`.
- PageSpeed / TTFB / CWV: none — no runtime lookup happens on any page render; the table is queried only inside the admin area.
- AI crawlers: none, for the same reasons.

## G. Conflicts with existing redirect/prerender architecture
None found: no conflict with the authoritative route inventory, META_MANIFEST, prerender-emitted redirects, the 172 sitemap URLs, or the 256 retired TN slug redirects.

## H. Final classification
**ISOLATED** — a valid-but-inert application-layer record, unrelated to the real www-domain redirect. Leave unchanged.

(If a future cleanup pass is wanted, deleting the single row would also be safe — it has no readers and 0 hits — but that is not required and is not proposed here.)

## I. Proposed change
Not applicable — classification is ISOLATED, no change proposed.

## J. Files / configuration inspected
- `supabase/migrations/20260129104853_4edfef7f-4324-4a6f-ba45-a38d45611951.sql`
- `public.redirects` table contents (read-only SELECT)
- `src/components/admin/RedirectManager.tsx`
- `src/hooks/useReportDataSources.ts`, `src/components/admin/SystemReportGenerator.tsx`
- `src/App.tsx` (`<Navigate>` redirect declarations), `src/main.tsx`
- `scripts/vite-plugin-prerender.mjs`, `scripts/lib/route-inventory.mjs`, `scripts/lib/tn-retired-slugs.mjs`
- `public/sitemap*.xml`
- Production response headers for `www.cabschennai.in`, `cabschennai.in`, `/www.cabschennai.in`

## K. Evidence
1. Codebase-wide search: only three files reference the `redirects` table, all admin UI/reporting.
2. Prerender redirect source is `routeTable.redirects` (parsed from `src/App.tsx`), not the database.
3. DB row shows `hit_count=0`, `last_hit_at=null` since 2026-05-23; no code path increments it.
4. `curl` shows the www redirect is a platform 302 and `/www.cabschennai.in` is a 404.

## L. Confirmation
No files, settings, redirects, routing, deployment or production configuration were changed.
