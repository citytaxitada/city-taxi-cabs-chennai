# Deep analysis — GitHub Actions failure vs PageSpeed

## Important clarification first

Your live site (`cabschennai.in`) is **hosted by Lovable**, served via Cloudflare (185.158.133.1). Lovable runs its own build pipeline on every publish — it does **not** read from GitHub Actions.

The GitHub Actions workflow `.github/workflows/build.yml` only builds a `dist` artifact and uploads it for download/audit. It is **not connected to deployment**. So this red ❌ in GitHub has **zero impact on PageSpeed Insights, on your live site, or on indexing**. It is purely a CI hygiene issue.

That said, I did find the GH Actions root cause AND I need to clarify what you mean by "page speed not loading" before I can fix the real problem.

---

## Root cause of the GitHub Actions failure (confirmed)

I reproduced it locally. `vite build` succeeds in 17s on Lovable's sandbox, but GH Actions fails in 13s during `npm ci` with:

```
npm error Missing: glob@7.2.3 from lock file
```

The `package-lock.json` checked into the repo is out of sync with `package.json`. GH Actions uses `npm ci --no-audit --no-fund` which refuses to install when the lockfile is stale (this is the correct strict behavior). Lovable's sandbox installs with Bun (`bun.lockb`), which is why local builds pass.

### Fix options for GH Actions (pick one)

```text
Option A — Match Lovable's runtime (recommended)
  Update .github/workflows/build.yml to install with Bun:
    - uses: oven-sh/setup-bun@v2
    - run: bun install --frozen-lockfile
    - run: bun run build
  This makes CI match what Lovable actually runs.

Option B — Keep npm, regenerate lockfile
  Run `npm install` locally → commit the updated package-lock.json.
  Lockfile will drift again every time Bun adds a package, so this
  is a recurring chore.

Option C — Delete the workflow
  If you don't actually use the dist artifact, delete
  .github/workflows/build.yml. The red ❌ goes away forever.
  Nothing on the live site changes.
```

My recommendation: **Option C**, because you're already getting dist builds from Lovable's pipeline on publish, and the artifact has 14-day retention with no consumer that I can see.

---

## "Page speed is not loading" — I need to know which of these you mean

I cannot fix this part of the request without one more answer from you, because the phrase maps to three very different problems:

1. **PageSpeed Insights tool refuses to load `cabschennai.in**` (timeout / "Lighthouse returned error")
2. **PageSpeed score is low** (e.g. mobile score < 90)
3. **The site itself feels slow** for real visitors

If it's (1), it's usually one of: Cloudflare bot challenge blocking Lighthouse's user-agent, the page hitting Lighthouse's 60s budget, or an edge function timing out during the run. Fix is at the Cloudflare/site level, not GitHub.

If it's (2) or (3), I'd run a live audit (LCP, CLS, INP, blocking JS) and target the biggest offender — likely the `exceljs.min` (938 kB) or `AdminSidebar` (400 kB) chunks if they're being loaded on public pages.

---

## What I will do after you answer

1. Apply the chosen GH Actions fix (A, B, or C) — small, isolated change.
2. Based on your PageSpeed answer:
  - (1) → Inspect Cloudflare rules + check edge functions called during page load + verify SSR prerender output for the URL Lighthouse hits.
  - (2/3) → Profile the homepage in the browser tool, identify top blocking resources, propose chunk-splitting / lazy-loading fixes. Confirm `exceljs`/`jspdf`/admin chunks are not in the public bundle.
3. Re-test and report metrics.  
  
"Unable to resolve [https://cabschennai.in/](https://cabschennai.in/). Try checking the URL for validity."  
This is the response i am getting

## Technical notes

- Local repro: `npm ci --dry-run` → `Missing: glob@7.2.3 from lock file`.
- Local `vite build` succeeds; prerender writes 117 HTML files; PWA precaches 399 entries (9.1 MB) — that precache size is worth reviewing later for INP.
- Memory rule reaffirmed: Lovable serves `dist/` directly; no `.htaccess` / `_redirects` involvement; GH Actions is decorative.