# Project rules

- Static pages using the STATIC_PAGE_META prerender fallback must register a shared hero (src/data/staticPageHeroes.ts) or be listed in audit Check 47 — why: a prerender intro that differs from the React intro causes a late, larger LCP.
