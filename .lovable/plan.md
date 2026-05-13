## Actual failure

The deploy is failing before Hostinger upload starts.

Failed step: **Install dependencies**

Error:

```text
npm ci can only install packages when your package.json and package-lock.json are in sync
```

So this is not a Hostinger FTP problem right now. GitHub stops because `package-lock.json` is outdated compared with `package.json`.

## Plan

1. Regenerate `package-lock.json` from the current `package.json` without changing app code.
2. Keep the existing GitHub workflow using `npm ci`, because once the lockfile is correct it is the safest install command for deployments.
3. Verify the lockfile now contains the missing packages shown in the error, including:
   - `@testing-library/jest-dom`
   - `@testing-library/react`
   - `jsdom`
   - `tsx`
   - `vitest`
   - `xlsx`
4. Leave the FTP hardening already added in place.
5. After the change syncs to GitHub, rerun **Deploy to Hostinger**.

## What you should do after I implement

Go to GitHub Actions → **Deploy to Hostinger** → **Run workflow** again. This time it should pass the dependency install step and move on to build/deploy.