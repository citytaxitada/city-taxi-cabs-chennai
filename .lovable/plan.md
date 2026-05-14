## Deploy latest build to Hostinger — step-by-step

The deployment is **fully automated**. Your repo already has `.github/workflows/deploy-hostinger.yml` which:
1. Checks out `main`
2. Runs `npm ci` + `npm run build` (this triggers prebuild → sitemap refresh, sitemap validate, route-content audit, then per-route prerender → 108 static `dist/<route>/index.html` files + the new `.htaccess`)
3. Verifies `dist/index.html` exists
4. Uploads `dist/` to Hostinger over FTP using the secrets `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`, `FTP_SERVER_DIR` (defaults to `/public_html/`)

You only need to **trigger** it. There are two paths.

---

### Path A — Push the latest commit (preferred, fully automatic)

This runs as soon as a commit lands on `main`.

| # | Where | What to do |
|---|-------|-----------|
| 1 | Lovable editor | Click **Publish** (top-right on desktop, or `…` → Publish on mobile) → **Update**. Lovable pushes your latest changes to the connected GitHub repo's `main` branch. |
| 2 | GitHub | Open your repo → **Actions** tab. You should see two workflow runs starting: **Build dist** and **Deploy to Hostinger**. |
| 3 | GitHub → Actions | Wait for **Deploy to Hostinger** to finish (≈3–5 min). Green checkmark = uploaded. |
| 4 | Hostinger File Manager | Optional sanity check: open `public_html/` and confirm new folders exist for routes such as `airport-transfers/`, `tariff/`, `chennai/velachery/`, etc., each containing `index.html`. Confirm `.htaccess` was updated (size/date changed). |
| 5 | Browser | Hard-refresh `https://cabschennai.in/tariff` and view source (`Ctrl+U`). The `<title>` should read **"Tariff & Pricing | Chennai Cabs…"** (not the homepage title) and `<link rel="canonical">` should match `/tariff`. |
| 6 | Sandbox terminal | Re-run `node scripts/audit-seo-uniqueness.mjs`. Expected: **0 canonical mismatches** (down from 108). |
| 7 | Google Search Console | Open the **Soft 404** and **Duplicate without user-selected canonical** issues → click **Validate fix** on each. |

---

### Path B — Manually trigger the deploy workflow (use if Path A's commit already pushed but the deploy didn't run)

| # | Where | What to do |
|---|-------|-----------|
| 1 | GitHub | Repo → **Actions** tab |
| 2 | Sidebar | Click the **Deploy to Hostinger** workflow |
| 3 | Right side | Click **Run workflow** dropdown → branch `main` → **Run workflow** |
| 4 | Same page | Wait for the run to finish, then continue at step 4 of Path A above |

---

### One-time prerequisites (verify only — likely already done)

Before either path works, these GitHub repo secrets must exist (**Repo → Settings → Secrets and variables → Actions**):

- `FTP_SERVER` — Hostinger FTP host (e.g. `ftp.cabschennai.in` or the IP from hPanel → Files → FTP Accounts)
- `FTP_USERNAME` — FTP username from hPanel
- `FTP_PASSWORD` — FTP password
- `FTP_SERVER_DIR` *(optional)* — defaults to `/public_html/`. Set this only if your domain points to a different folder (e.g. `/public_html/cabschennai/`)

If any of those are missing, the workflow fails immediately at the **Verify FTP secrets configured** step with a clear `::error::` message naming the missing one.

---

### Troubleshooting cheatsheet

| Symptom | Likely cause | Fix |
|---------|-------------|------|
| Workflow fails at "Verify FTP secrets" | Secret missing/empty | Add it in GitHub → Settings → Secrets → Actions |
| Workflow fails at "Build" | TypeScript error or audit script failed (e.g. orphan route content) | Click the failed step in GitHub Actions, read the log, fix in Lovable, push again |
| Workflow green but site unchanged | Browser/CDN cache | Hard refresh (`Ctrl+Shift+R`). Wait 2–3 min for Hostinger LiteSpeed cache. Optional: hPanel → Advanced → Cache Manager → Purge All |
| Per-route HTML missing 404 | `.htaccess` rule 5c not deployed (old file kept) | In Hostinger File Manager open `public_html/.htaccess`, confirm it contains the per-route HTML rule. If not, re-trigger Path B with `dangerous-clean-slate` left off (default) |
| Audit still shows 108 mismatches after deploy | DNS or wrong folder | Confirm `FTP_SERVER_DIR` points at the folder that serves `cabschennai.in` |

---

### What I cannot do for you

Pushing the commit (Path A step 1) and triggering/monitoring the GitHub Action (both paths) must happen in your browser — the Lovable agent has no Publish button, no GitHub Actions trigger, and no FTP credentials. Once you click Publish in Lovable (or Run workflow in GitHub Actions), everything else is automated.

---

Approve this plan and I'll switch back to build mode to (a) re-run the local SEO uniqueness audit and report the live status after you confirm the deploy completed, and (b) help diagnose any workflow failure logs you share.