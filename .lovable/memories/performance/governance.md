---
name: Performance Governance
description: Performance is a governed engineering discipline; additive changes must pass all three gates.
type: preference
---
Every additive change (new page, new registry, new MCP tool, new script tag) must:
1. Keep `bun run build` green (perf-budget + validate-prerender + governance dashboard all pass).
2. Never introduce a static import chain from src/App.tsx to a Radix/Query/Sonner primitive — those live in src/components/DeferredProviders.tsx (idle-loaded).
3. Never re-inline the prerender manifest — it MUST stay in /prerender-manifest.js (deferred external).
4. Never duplicate a JSON-LD @id across index.html and any route file (Organization, LocalBusiness, Brand, GeoShape#servicearea are owned by index.html).

**Why:** the Jul 2026 regression from PSI 97 → 45 was caused by every additive phase adding JSON/JS to the critical path with no size gate. These rules are the reason the recovery holds.

**How to apply:** when adding any new component or provider, ask "does this belong on `/` at first paint?" If not, lazy-load or route-scope it.
