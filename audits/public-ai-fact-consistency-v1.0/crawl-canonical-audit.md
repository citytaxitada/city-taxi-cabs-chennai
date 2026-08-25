# Crawl / Canonical Audit

- 172 indexable URLs checked: HTTP-equivalent build output present for all,
  0 redirected, 0 canonical mismatch, 0 www/non-www issues, 0 thin bodies,
  0 non-2xx (`scripts/audit-sitemap-canonicals.mjs`).
- 244 prerendered HTML files written; 0 skipped; no duplicate titles/descriptions;
  all titles ≤ 60 chars.
- Exactly one `<link rel="canonical">` per page; homepage canonical
  `https://cabschennai.in/` carries `data-prerender="1"` and is stripped on hydration.
- Exactly one `<title>` and one `<h1>` per page after hydration.
- No accidental `noindex` on indexable routes; retired TN slugs continue to
  redirect (256) as designed.
- Slugs unchanged — no defect required a slug change.
