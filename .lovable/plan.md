This Markdown plan specifies how to add GitHub Actions to auto-create a `dist/` build and auto-deploy it to Hostinger via FTP, so Lovable pushes → fresh `dist/` → live site with no manual steps.

- Current state: Lovable pushes to `main`. CI builds and deploys via two workflows.
- Workflows:
  - `.github/workflows/build.yml` — builds and uploads `dist` artifact (14 days).
  - `.github/workflows/deploy-hostinger.yml` — installs, builds, validates `dist/index.html`, then mirrors `dist/` to `public_html/` via FTP.
- Required GitHub repository secrets (Settings → Secrets and variables → Actions):
  - `FTP_SERVER` — Hostinger FTP host
  - `FTP_USERNAME` — Hostinger FTP user
  - `FTP_PASSWORD` — Hostinger FTP password
  - `FTP_SERVER_DIR` — usually `/public_html/`
- Verification: trigger Deploy to Hostinger → expand `deploy` job → confirm build + FTP steps succeed.
