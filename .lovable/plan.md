# Fix: multiple meta descriptions on prerendered pages

## Verification — the report is correct

Confirmed in the source, not assumed:

- `index.html` line 94 carries a route-agnostic fallback `<meta name="description">`.
- `scripts/vite-plugin-prerender.mjs` (`renderHtml`) replaces only the `<title>` tag with its injected head block, which itself contains a second `<meta name="description" ... data-prerender="1">`.
- Nothing removes the fallback tag, so every prerendered `dist/<route>/index.html` ships **two** meta descriptions — exactly what the 13 flagged URLs (`/airport-transfers`, `/tariff`, `/sri-city`, route and locality pages) have in common.

Other head tags are not affected: `og:description`, `twitter:description` and `canonical` exist only in the prerender injection, not in the static template.

## The fix (one file, build-time only)

In `scripts/vite-plugin-prerender.mjs`, inside `renderHtml`, strip the static fallback description from the template before injecting the route-specific head block — replace the existing `<meta name="description" ...>` in place instead of leaving it, so exactly one description tag remains per page.

Same treatment for the runtime meta script path is not needed: it updates the existing tag rather than adding one, and `src/main.tsx` already removes `data-prerender="1"` tags after react-helmet commits.

## Why this is safe

- Build-script change only. No component, route, data, schema, canonical or pricing change.
- The fallback description stays in `index.html` for the dev server and any non-prerendered request, so nothing loses a description.
- Each prerendered page keeps its own unique, route-specific description — the more accurate one of the two.

## Validation

- Build, then count `name="description"` occurrences across `dist/**/index.html` and confirm every file has exactly 1.
- Confirm title, canonical, og and twitter tags per route are unchanged versus the current build.
- Run `scripts/validate-prerender.mjs` to confirm no prerender regression.
