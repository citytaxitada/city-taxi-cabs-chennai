## What the 23 reports actually mean

The `Canonical Mismatches (last 7 days)` card reads from `public.seo_canonical_mismatches` — a log table populated by `src/lib/canonicalGuard.ts` when a real visitor loads a page and the canonical tag disagrees with the URL. **The card does NOT re-test URLs.** Old rows linger for 7 days even after the underlying bug is fixed.

So "23 reports" answers a historical question ("did this fail in the last week?"), not a live one ("is it broken right now?").

## Reading the screenshot

Two distinct issues are mixed together:

**A. Prerender fallthrough (the one we already worked on)** — rows where `Actual = correct URL` but `Initial (prerender) = https://cabschennai.in/`. Examples: `/chennai/omr`, `/airport-transfers`, `/contact`, `/services`, `/chennai/pallikaranai`, `/chennai/medavakkam`, `/chennai/nungambakkam`, `/chennai-to-coimbatore-taxi`, `/book`. These match the symptom the `dist/<slug>.html` flat-file change in `scripts/vite-plugin-prerender.mjs` was designed to fix.

**B. Bad/malformed URLs** — rows with `Actual: —` and URLs like `/chennai-to-chennai-krishnagiri-taxi`, `/chennai-to-chennai-nagapattinam-taxi`, etc. These are double-`chennai` paths that shouldn't be valid routes; plus `/tamil-nadu/chennai` (which is intentionally noindex, but the guard reported it anyway from before the noindex-skip was added to `canonicalGuard.ts`).

## What to do

### Step 1 — Confirm the prerender fix is actually deployed live

Run live `curl` probes against the affected paths and check the raw HTML for `<link rel="canonical">`:

```bash
for p in /chennai/omr /airport-transfers /contact /services /chennai-to-coimbatore-taxi /book; do
  echo "=== $p ==="
  curl -s "https://cabschennai.in$p" | grep -oE '<link rel="canonical"[^>]*>' | head -1
done
```

Pass criterion: each canonical equals `https://cabschennai.in<path>`, NOT `https://cabschennai.in/`. If any still return the homepage canonical, the deploy didn't pick up the prerender change and we need to republish.

### Step 2 — Check whether NEW reports are still arriving

Query the log table for entries newer than the deploy time (need to confirm exact publish time, but anything in the last hour is the signal):

```sql
SELECT url, expected_canonical, actual_canonical, initial_canonical, occurred_at
FROM seo_canonical_mismatches
WHERE occurred_at > now() - interval '2 hours'
ORDER BY occurred_at DESC;
```

- Zero rows in the last 2 hours = fix is holding, the 23 old rows are stale history.
- New rows still arriving = fix didn't land or there's a second cause.

### Step 3 — Handle the "Actual: —" rows (malformed routes)

The `/chennai-to-chennai-<district>-taxi` paths look like a content-generation or internal-link bug producing impossible slugs. Need to:
- Search the codebase for the source of these slugs (`rg "chennai-to-chennai-" src/`).
- Either fix the generator so they're never produced, or add server-side 410/404 handling so they don't get logged as canonical mismatches.

### Step 4 — Clear the historical noise

Once Step 1 confirms the fix is live, prune stale rows so the card reflects current health. Two options:

**Option A — Auto-expire (recommended).** Add a daily cleanup that deletes rows older than 7 days (since the card only queries 7 days anyway, this just keeps the table small):

```sql
DELETE FROM seo_canonical_mismatches WHERE occurred_at < now() - interval '7 days';
```

**Option B — One-time clear.** Delete the 23 historical rows now to give a clean baseline:

```sql
DELETE FROM seo_canonical_mismatches WHERE occurred_at < now();
```

Option B is faster but loses the audit trail. Option A is safer.

### Step 5 — Add a "fix deployed at" marker to the card (optional)

To prevent this confusion in future, add a small note to `CanonicalMismatchCard.tsx` explaining "rows are kept for 7 days; only rows newer than your last deploy indicate active issues" and show a count split by `occurred_at > $LAST_DEPLOY`.

## Direct answer to your question

**Pending, not completed.** The prerender code change is in the repo, but until Step 1 verifies the live HTML serves the correct canonical AND Step 2 confirms no new reports are arriving, we can't call it done. The 23 visible rows are old data, not proof of an ongoing failure.

## What I need from you to proceed

1. Confirm you've published the project since the `scripts/vite-plugin-prerender.mjs` flat-file change was made (so the fix is actually live).
2. Approve which cleanup option you want (A: auto-expire, B: one-time clear, or skip cleanup).
3. Approve whether to investigate the `chennai-to-chennai-*` malformed slugs now or defer.
