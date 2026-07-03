# 19 · Security Report

## Findings

### SEC1 · RLS posture (Requires Manual Verification)
`user_roles` pattern per `mem://features/admin-authentication-options` + `has_role` security-definer expected. Verify every public table has RLS + GRANT statements per project directives.

### SEC2 · Edge-function `verify_jwt` (Mixed)
`supabase/config.toml`:
- `log-seo-mismatch` — `verify_jwt = false` (OK, receives client telemetry)
- `resubmit-sitemap` — `verify_jwt = false` (**Medium** — anyone can hit it; add rate limit or shared secret)

Other 17 functions default to JWT-verified.

### SEC3 · Secrets in client (OK)
`.env` contains only `VITE_SUPABASE_PUBLISHABLE_KEY` + `VITE_GOOGLE_MAPS_API_KEY` (publishable). No service-role key present.

### SEC4 · Console log leakage (Low)
`ReCaptcha.tsx` and `main.tsx` log to console but no secret values leaked.

### SEC5 · CSP headers (Requires Manual Verification)
Lovable hosting handles headers. Confirm HSTS + CSP posture in production response headers.

### SEC6 · Dependency vulnerabilities (Requires Manual Verification)
Run `code--dependency_scan` before ship.

### SEC7 · Google Maps API key restrictions (Medium)
`VITE_GOOGLE_MAPS_API_KEY` is publishable → must be restricted by HTTP referer in Google Cloud Console. Requires Manual Verification.

### SEC8 · reCAPTCHA v3 config (OK)
`mem://technical/security/recaptcha-v3-configuration` — non-blocking 5s timeout, bypassed on preview.

## Severity Roll-up
Critical 0 · High 0 · Medium 2 (SEC2, SEC7) · Low 1 (SEC4)
