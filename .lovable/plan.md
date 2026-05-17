# HTTPS Audit Plan — All 462 URLs

## What I already verified (no code needed)

Static audit of the codebase + live probes against `cabschennai.in`:

| Check | Result |
|---|---|
| All URLs in `sitemap-pages.xml`, `sitemap-routes.xml`, `sitemap-locations.xml` | **100% `https://`** (108 static + dynamic TN locations added at build time) |
| Canonical base in `seoConfig.ts`, `SEOHead.tsx`, both `generate-sitemap*` edge functions | `https://cabschennai.in` only |
| Any `http://cabschennai.in` strings in source | **None** (only XML namespace `http://www.sitemaps.org/...`, which is required and not a crawlable URL) |
| `http://cabschennai.in/` → redirect | `301` → `https://cabschennai.in/` ✓ |
| `http://cabschennai.in/<deep-path>` → redirect | `301` → `https://...` preserving path ✓ |
| `https://` response | `HSTS: max-age=31536000; includeSubDomains` ✓ (Cloudflare edge) |
| `http://www.cabschennai.in/` → redirect | `302` → **`http://cabschennai.in/`** then 301 → HTTPS (double-hop, lands on HTTPS but not optimal) |

**Bottom line:** Every URL Google sees in the sitemap is already HTTPS. There is no HTTPS gap in the 462 indexable URLs. The only finding is a cosmetic double-hop on the `http://www.` variant — Google's HTTPS report will still pass, but we can clean it up.

## What this plan adds

### 1. Permanent HTTPS audit script — `scripts/audit-https.mjs`

Crawls every URL declared in:
- `public/sitemap-pages.xml`
- `public/sitemap-routes.xml`
- `public/sitemap-locations.xml`
- Dynamic TN location URLs fetched via the `generate-sitemap` edge function (so the count matches the live 462)

For each URL it asserts:
1. URL scheme is `https://`
2. Host is `cabschennai.in` (no `www`, no other hosts)
3. `HEAD` request returns `200` over HTTPS (no mixed-redirect chain)
4. Response carries `strict-transport-security` header
5. Final canonical (after redirects) equals the requested URL

Output: `https-audit-report.json` + console table. Exit code `1` if any URL fails — wirable into CI later.

Run with:
```bash
node scripts/audit-https.mjs --base=https://cabschennai.in
```

### 2. One-time live probe (no code) — I run it from the sandbox and paste results

I'll execute the script once during implementation against the live domain and include the full pass/fail report in the build response, so you have evidence for Search Console.

### 3. Memory note

Add `mem://seo/https-enforcement.md` documenting:
- 462 URL inventory is 100% HTTPS
- HSTS active via Cloudflare edge
- HTTP → HTTPS 301 verified for apex and deep paths
- Known cosmetic: `http://www.` does a 302→301 double-hop (acceptable, not a Search Console blocker)

## Out of scope (and why)

- **Fixing the `http://www.` double-hop**: handled by Lovable's edge / Cloudflare config, not the project codebase. If you want it as a single 301 to `https://cabschennai.in`, that requires a DNS / Lovable hosting setting change — I'd flag it and you'd action it in the Lovable dashboard. Not blocking GSC.
- **Adding `upgrade-insecure-requests` CSP**: site has no mixed content (verified — no `http://` asset references). Skipping to avoid breaking third-party embeds (Google Maps, reCAPTCHA, Translate).

## Technical notes

- Script uses native `fetch` with `redirect: 'manual'` to inspect every hop, not just the final URL.
- TN location URLs are pulled from the live `generate-sitemap` function so the audit always matches the current indexable set, not a stale local copy.
- Concurrency capped at 10 to avoid Cloudflare rate-limiting on the audit run.

## Deliverable after you approve

1. New file: `scripts/audit-https.mjs`
2. New memory: `mem://seo/https-enforcement.md`
3. Pasted live audit report covering all 462 URLs with PASS/FAIL per check
