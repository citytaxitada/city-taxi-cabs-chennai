# Project rules

- Static pages using the STATIC_PAGE_META prerender fallback must register a shared hero (src/data/staticPageHeroes.ts) or be listed in audit Check 47 — why: a prerender intro that differs from the React intro causes a late, larger LCP.
- Sullurupeta → Chennai Central / Chennai Airport facts live only in src/data/sullurupetaFacts.ts; pages, prerender, pins and pinnedFare read from it — why: owner-confirmed fixed fares must never drift between surfaces.
