# Fix: 24 canonical mismatches on cabschennai.in

## What the dashboard is showing

The "Canonical Mismatches (last 7 days) — 24 reports" panel is **correct and important**. Real visitors hitting `/book`, `/chennai/pallikaranai`, `/airport-transfers`, `/services`, `/chennai-to-chennai-krishnagiri-taxi`, etc. all received raw HTML whose canonical is `https://cabschennai.in/` (the homepage). The browser-side guard flagged the mismatch and beaconed it home. This is the same root cause as the 35 duplicate-title scanner findings.

## Why it's happening (confirmed just now)

Live probe of `cabschennai.in`:


| Request                               | Title returned                | Canonical returned        |
| ------------------------------------- | ----------------------------- | ------------------------- |
| `/outstation-taxi-chennai`            | homepage title                | `https://cabschennai.in/` |
| `/outstation-taxi-chennai/`           | homepage title                | `https://cabschennai.in/` |
| `/outstation-taxi-chennai/index.html` | **correct** prerendered title | **correct** canonical     |


Conclusion:

- `scripts/vite-plugin-prerender.mjs` runs correctly in Lovable's publish build.
- `dist/<route>/index.html` files **are deployed** to the edge.
- **Lovable's edge does not auto-serve directory `index.html` for clean URLs.** Its SPA fallback intercepts `/outstation-taxi-chennai` first and returns root `index.html` before checking for the subdirectory file.

That's why every scanner, every social-preview crawler, and every first-paint visitor sees the homepage `<title>` and homepage `<link rel="canonical">` regardless of the URL.

## Fix

Change `scripts/vite-plugin-prerender.mjs` so that for each URL it writes **two** files:

```
dist/outstation-taxi-chennai.html      <-- flat .html at root  (NEW)
dist/outstation-taxi-chennai/index.html <-- existing subdir file (kept as belt-and-braces)
```

Flat `.html` files at the root of `dist/` are matched by Lovable's edge as "real file paths" before the SPA fallback runs, the same way `/robots.txt` and `/sitemap.xml` get served today. This is the standard "clean URL" pattern (Vercel `cleanUrls`, Netlify pretty URLs, S3+CloudFront default-root).

Then republish and re-probe.

### Sub-tasks

1. Edit `scripts/vite-plugin-prerender.mjs` so for every pathname it writes `dist/<flat>.html` *in addition to* `dist/<flat>/index.html`. Keep `/` writing to `dist/index.html` only.
2. Handle nested paths (`/chennai/pallikaranai`, `/tamil-nadu/coimbatore`, `/chennai-to-chennai-krishnagiri-taxi`) by writing `dist/chennai/pallikaranai.html`, etc. — same nested directory, flat `.html` file.
3. After republish, run a 5-URL probe (`curl` `/book`, `/airport-transfers`, `/chennai/pallikaranai`, `/outstation-taxi-chennai`, `/chennai-to-pondicherry-taxi`). Each must return its own `<title>` and canonical.
4. If step 3 passes → the 24 admin reports and the 35 scanner findings will both clear on next scan. Mark SEO findings fixed.
5. If step 3 still returns homepage HTML for clean URLs → Lovable's edge ignores root `.html` for extensionless paths too. In that case the only remaining options are (a) move hosting off Lovable to a platform with subdir/clean-URL support, or (b) accept JS-only SEO and silence the canonical guard. We'd come back and pick one.

## Technical notes

- The plugin already iterates `sitemap-{pages,routes,locations}.xml` and produces unique meta per URL. No content logic changes — only the **output file path** changes.
- No source-code changes in `src/`. No build-config changes in `vite.config.ts`. No new dependencies.
- The existing `dist/<route>/index.html` outputs stay in place so anything that *does* know to ask for them (the direct `.../index.html` request above proved this works) keeps working.
- The browser-side canonical guard at `src/lib/canonicalGuard.ts` stays as-is — it's doing its job; we want it to keep alarming if a regression ships.

## Decision needed before I implement

Confirm you want to try the flat-`.html`-at-root fix first (low risk, single-file change, no source-code impact). If it doesn't work after republish, I'll come back with the hosting-migration vs JS-only-SEO decision rather than guessing.  
  
Choose the one which is best. I couldnt take any decesion 