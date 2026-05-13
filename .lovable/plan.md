
# Auto-Build & Auto-Deploy to Hostinger

## Current state
- GitHub repo `citytaxitada/php-html-helper` is connected to Lovable.
- Lovable **auto-pushes** every code change to `main` — confirmed by the "Connected" status. You don't need to push manually.
- What's **missing**: nothing builds `dist/` automatically. Today you'd still have to run `npm run build` locally and upload to Hostinger by hand.

## Goal
Add two GitHub Actions workflows so every Lovable change → fresh `dist/` → live on Hostinger with zero manual steps.

## Files to add

### 1. `.github/workflows/build.yml` — produces downloadable `dist.zip`
Runs on every push to `main`. Installs deps, runs `npm run build` (which also runs the prebuild sitemap validator + prerender plugin), uploads `dist/` as a downloadable artifact retained 14 days. Manual fallback if FTP fails.

### 2. `.github/workflows/deploy-hostinger.yml` — auto-uploads to Hostinger via FTP
Runs after build succeeds. Uses `SamKirkland/FTP-Deploy-Action` to mirror `dist/` into `public_html/` on Hostinger. Excludes `cgi-bin/`, `.well-known/`, mail folders so nothing important is wiped.

## Secrets you must add in GitHub
Repo → Settings → Secrets and variables → Actions → New repository secret:

| Name | Value | Where to find it |
|---|---|---|
| `FTP_SERVER` | e.g. `ftp.cabschennai.in` | Hostinger hPanel → Files → FTP Accounts |
| `FTP_USERNAME` | full username, e.g. `u123456789.cabschennai` | same screen |
| `FTP_PASSWORD` | the FTP password | reset there if forgotten |
| `FTP_SERVER_DIR` | `/public_html/` | fixed |

Without these, workflow #2 will fail safely without breaking #1 (you can still download `dist.zip` manually).

## What happens after setup
1. You make a change in Lovable → Lovable pushes to GitHub.
2. GitHub Actions runs build → produces `dist/`.
3. FTP workflow uploads only changed files to Hostinger.
4. Cabschennai.in serves new version in ~2 minutes.
5. If anything breaks, the `dist.zip` artifact is still downloadable for manual upload.

## What I will NOT touch
- No source code changes.
- No `.htaccess` changes.
- No sitemap/prerender script changes.
- Pure CI/CD addition.

## After implementation — your one-time tasks
1. Add the 4 GitHub secrets above.
2. Trigger first build: GitHub → Actions tab → "Build dist" → Run workflow.
3. Verify `dist.zip` artifact appears.
4. Verify FTP deploy succeeds (check Actions log for "✅ Deployment finished").
5. Test live site with the curl checks from the previous Hostinger checklist.

## Risks & mitigations
- **FTP credentials wrong** → workflow #2 fails, workflow #1 still gives you `dist.zip`. No site downtime.
- **Hostinger blocks GitHub IPs** → fall back to manual upload of artifact zip.
- **Build fails (sitemap validator)** → both workflows skip, site stays on previous version.
