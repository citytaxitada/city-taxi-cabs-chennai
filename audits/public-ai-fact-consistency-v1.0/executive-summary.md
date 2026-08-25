# Executive Summary

- Surfaces audited: 244 prerendered HTML pages + `index.html` shell + `llms.txt` +
  5 sitemaps + `robots.txt` + JSON-LD blocks + MCP-facing authority modules.
- Conflicts found: **28** (1 P0 distance conflict, 10 llms.txt distance drifts,
  17 Kerala over-claim statements incl. 3 schema `areaServed` entries).
- Conflicts fixed: **28**. Remaining: **0 blocking**; see remaining-issues.md for
  non-blocking observations.
- Validators: commercial 41/41 blocking + 0 reported · regional authority 48/48 ·
  MCP fact consistency 76/76 · tests 103/103 · build OK · prerender/canonical OK.
- Performance: unchanged (index.html 44.4 KB, initial-js 103.9 KB, CSS 18.2 KB,
  route-html p95 0.7 KB) — no bundle growth, no new critical-path requests.
- No AI-citation guarantee is claimed. The objective was consistent first-party facts.
