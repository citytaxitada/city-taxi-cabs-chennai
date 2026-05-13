## What is happening

Your screenshot shows the workflow failed in the `deploy` job, but the summary page hides the real cause. The warning about Node.js 20 deprecation is not the failure. The actual error is inside the `deploy` job log.

## Immediate user step

1. In the screenshot, click the red **deploy** job in the left sidebar under **All jobs**.
2. Scroll to the first red failed step.
3. Expand that step and copy/screenshot the exact error lines.

## Code change plan

I will update `.github/workflows/deploy-hostinger.yml` to make deployment more reliable on Hostinger/cPanel FTP:

1. Keep the build and validation steps unchanged.
2. Add a longer FTP timeout so slow Hostinger FTP connections do not fail early.
3. Add standard/verbose FTP logging so the next failure shows the exact file/FTP command.
4. Add a stable FTP sync state file name so reruns do not retry everything unnecessarily.
5. Add `concurrency` so multiple deploy runs cannot upload at the same time and trigger Hostinger rate limits.
6. Optionally reduce upload pressure by excluding source maps if they are generated.

## Technical details

Likely workflow-level hardening:

```yaml
concurrency:
  group: hostinger-deploy
  cancel-in-progress: true
```

Likely FTP action additions:

```yaml
timeout: 180000
log-level: standard
state-name: .ftp-deploy-sync-state.json
```

If the copied job log shows the issue is actually missing secrets, bad `FTP_SERVER_DIR`, authentication failure, or wrong FTP host, I will adjust the plan before editing.