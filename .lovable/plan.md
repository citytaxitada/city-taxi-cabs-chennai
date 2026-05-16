# Why every page on cabschennai.in shows the same title/description

## The real picture

The SEO scanner findings are correct and they have **one root cause**:

1. **cabschennai.in is served by Lovable's hosting** — not Hostinger.
  - Response headers prove it: `server: cloudflare` + `x-deployment-id: …` + the docs that just loaded confirm Lovable proxies custom domains through Cloudflare at IP `185.158.133.1`.
  - The Hostinger FTP workflow we've been debugging for weeks is **deploying to a server nobody is reading from**. That's why nothing we ship there ever shows up.
2. **Lovable hosting only serves what's in the published build.** It does *not* process `public/.htaccess`, `public/_redirects`, or any per-host config file. Its SPA fallback rewrites every unknown path to `/index.html`.
3. **The published build does not contain per-route prerendered HTML.**
  - `scripts/vite-plugin-prerender.mjs` *is* wired into `vite.config.ts`, but it only runs during a production `npm run build`. The "Publish" button in Lovable runs its own build pipeline, and there's no evidence the prerender plugin's `dist/<route>/index.html` files survive that pipeline (or that Lovable's edge serves a directory's `index.html` for a clean URL like `/outstation-taxi-chennai`).
  - Live proof: `curl https://cabschennai.in/outstation-taxi-chennai` returns the **homepage title and homepage canonical**. Same for every other route the scanner audited.
4. `**src/components/SEOHead.tsx` only mutates the head client-side via react-helmet.** That is invisible to:
  - SEO scanners (the one in your screenshots)
  - Social-preview crawlers (LinkedIn, Slack, Facebook)
  - Any tool fetching raw HTML
   Googlebot executes JS so it *eventually* sees the right tags, but the scanner is right that the raw HTML is duplicate sitewide — and that's what most third-party SEO tools score against.

## What the screenshots are actually flagging


| Reported issue                                       | Real cause                                                                                                                      |
| ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| 35 pages with identical `<title>`                    | All 35 pages return raw homepage HTML with the homepage `<title>`                                                               |
| 35 pages with identical meta description             | Same — homepage description is the only one being shipped                                                                       |
| 1 page missing `<h1>` and description                | `/404` or `NotFound` route — its raw HTML is also homepage HTML, which then renders `<NotFound>` after hydration with `noindex` |
| "Not enough inbound links from high-quality domains" | Separate problem (off-page SEO / backlink building), unrelated to titles                                                        |


## Three fix paths — pick one

### Path A (recommended): Make Lovable's published build the source of truth

Move SEO meta out of react-helmet and into a **route-aware** generator that runs in Lovable's publish pipeline so that each route ships its real `<title>`, description, canonical, and JSON-LD in the **raw HTML byte-zero**.

Concretely:

- Verify whether Lovable hosting serves `dist/outstation-taxi-chennai/index.html` when `/outstation-taxi-chennai` is requested. Test by publishing once with a known marker string in the prerender output and curling the live URL. If it does → keep the existing `vite-plugin-prerender.mjs` and just publish. If it doesn't → switch strategy to a single `index.html` with route-detection at the edge (not possible on Lovable) OR ship a multi-page build using Vite's `rollupOptions.input` with one HTML entry per route.
- Update `mem://core` to remove "Frontend deployed on Hostinger cPanel" and replace with "Lovable hosting + Cloudflare proxy".
- Delete or archive `.github/workflows/deploy-hostinger.yml`, `public/.htaccess` (Lovable ignores it), and the FTP secrets — they're dead weight and a source of confusion.

Outcome: scanner sees unique titles + descriptions, social previews render per-page, Googlebot doesn't have to rely on JS.

### Path B: Repoint the domain back to Hostinger

Change DNS at the registrar so cabschennai.in resolves to Hostinger again. The existing `.htaccess` + prerendered `dist/` then become live. **You still have to fix the FTP timeout** from prior turns before any new build can land.

Outcome: same SEO result as Path A, but requires (a) abandoning Lovable hosting and (b) finishing the FTP/SFTP work we never closed.

### Path C: Accept JS-rendered SEO and only fix what Google sees

Do nothing about raw HTML. Trust that Googlebot's JS rendering picks up react-helmet's per-page tags. Tell the third-party scanner to render JS before grading.

Outcome: real Google indexing keeps working, but the scanner findings will keep recurring and social previews stay broken.

## Recommendation

Path A. It's the only path that closes both the scanner finding and the social-preview gap, and it removes the Hostinger debt we've been carrying.

Before I write any code I need one decision from you: **A, B, or C**, and if A, do you want me to test prerendered subdir serving with a marker publish first, or jump straight to ripping out Hostinger config? Goahead with A 

## Sub-tasks if you pick A

```
1. Update memory: "Hostinger" → "Lovable hosting + Cloudflare"
2. Publish a marker build to verify Lovable serves dist/<route>/index.html
   - if YES: ensure publish pipeline runs vite-plugin-prerender.mjs; no source change needed
   - if NO:  switch to multi-entry Vite build (one rollup input per top route)
3. Audit raw HTML of 5 representative URLs (curl, no JS) to confirm unique title/canonical/desc
4. Remove .github/workflows/deploy-hostinger.yml, public/.htaccess, FTP secrets
5. Re-run scripts/audit-seo-uniqueness.mjs against cabschennai.in
6. In SEO scanner: mark "duplicate titles / duplicate descriptions" findings fixed
```

Inbound-links finding (Path A item 7, separate workstream) is a link-building problem, not a code problem; out of scope for this fix.