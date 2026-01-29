
Goal: Fix “Security verification failed” for bookings by making reCAPTCHA v3 token verification reliable across domains (production + preview). Current backend logs show `invalid-input-response`, which strongly indicates the token being sent to Google is malformed/corrupted (most likely due to not URL-encoding the token in the form-encoded request), and/or the client is reusing an old reCAPTCHA script loaded with a different site key.

What I found (from code + logs)
- Backend function `supabase/functions/verify-recaptcha/index.ts` sends Google verification as:
  - `Content-Type: application/x-www-form-urlencoded`
  - `body: \`secret=${secretKey}&response=${token}\``
- reCAPTCHA tokens can contain characters that must be URL-encoded for `application/x-www-form-urlencoded`. If not encoded, `+` becomes a space and `&` would break parsing, producing `invalid-input-response`.
- Frontend `src/components/ReCaptcha.tsx` marks reCAPTCHA “loaded” if any script with `src*="recaptcha"` exists. It does not verify that the script was loaded with the current `render=SITE_KEY`. If an old script exists (old key / different mode), it can lead to generating invalid tokens.

Plan (implementation steps)
1) Fix token encoding in backend verification (primary fix)
   - Edit `supabase/functions/verify-recaptcha/index.ts` to build the POST body using `URLSearchParams`, like:
     - `new URLSearchParams({ secret: secretKey, response: token }).toString()`
   - This ensures the token is always correctly encoded and cannot be corrupted in transit.
   - Optional improvement: include `remoteip` if available (from `x-forwarded-for`) to align with Google’s recommendations.

2) Improve backend diagnostics (to avoid blind “failed”)
   - Keep responses safe (don’t leak the token), but return:
     - `codes: verifyResult["error-codes"]`
     - `hostname`, `action`, and `score` when provided by Google
   - Log token length only (not the token), and log `hostname/action/score` for debugging.
   - Add an “action mismatch” check:
     - If Google returns an `action` and the client supplied an `action`, require them to match (otherwise fail). This prevents token reuse across different actions.

3) Harden the frontend script-loader to avoid stale key/script
   - Edit `src/components/ReCaptcha.tsx`:
     - When a script exists, verify it is the v3 script with the correct `render=${RECAPTCHA_SITE_KEY}`.
     - If it exists but is for a different key, remove it and inject the correct one.
     - Only set `isLoaded=true` inside `grecaptcha.ready(...)` to ensure readiness, not just existence.
   - This prevents “works sometimes” behavior after key rotations or mixed v2/v3 scripts.

4) Make BookingForm show better error context (without confusing users)
   - Edit `src/components/booking/BookingForm.tsx` to:
     - If verification fails and backend returns `codes`, keep the user-facing toast simple (“Security verification failed. Please try again.”),
     - but log the `codes/hostname/action/score` to console to speed up future debugging.

5) Verification checklist (end-to-end)
   - In preview:
     - Open booking flow → submit → confirm:
       - Edge function log shows `Success: true` and includes a numeric `score`.
       - Booking record is inserted.
   - In production/custom domain:
     - Repeat the booking flow.
     - Confirm no `invalid-input-response` in logs.
   - Regression check:
     - Make sure the form still blocks submission when reCAPTCHA hasn’t loaded.
     - Confirm no CORS/preflight issues (function returns correct headers on OPTIONS + errors).

Risks / notes
- If the Google Admin Console domain allowlist is still incomplete, the verification will fail but with different codes (commonly `invalid-input-response` can also happen if the token is generated for a site key that doesn’t match the executing domain). With improved diagnostics, we’ll see the exact reason quickly.
- The backend fix (URLSearchParams) is low-risk and aligns with patterns already used elsewhere in this repo (`submit-google-indexing`).

Files that will be changed (when you approve)
- `supabase/functions/verify-recaptcha/index.ts` (encode request body properly; improve diagnostics)
- `src/components/ReCaptcha.tsx` (reload script if wrong key; ensure readiness)
- `src/components/booking/BookingForm.tsx` (better logging/handling of error codes)

Acceptance criteria
- Booking submission succeeds on production domain without “Security verification failed.”
- `verify-recaptcha` logs show success + score for v3.
- No intermittent failures after hard refresh / navigation across pages.
