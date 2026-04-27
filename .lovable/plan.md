# Security Hardening + Redirect Cleanup

Two parallel fixes: lock down database policies flagged by the security scanner, and promote the remaining client-side redirects to true server-side 301s.

## (a) Database Security Fixes

### A1. `seo_fixes` — restrict to admins only
Currently all 4 policies (SELECT/INSERT/UPDATE/DELETE) use `USING true` on `{authenticated}` — any logged-in user can read or modify SEO fix records. Migration will drop the 4 open policies and replace with admin-gated ones using `has_role(auth.uid(), 'admin')`.

### A2. `bookings` — tighten role scope
Three policies (`Authenticated users can view their own bookings`, `Admins can view all bookings`, `Managers can view all bookings`) are scoped to `{public}` instead of `{authenticated}`. This is harmless today (auth.uid() returns NULL for anon, has_role returns false), but the scanner flags it as defense-in-depth gap. Migration will recreate them on `{authenticated}` only.

The `Anyone can create bookings` INSERT policy stays as-is — anonymous booking enquiry is a core feature. No WITH CHECK validation added at DB layer (form-level zod validation already covers this; adding DB constraints would break the public quote flow).

## (b) Promote Remaining Redirects to .htaccess 301s

Currently `/book`, `/booking`, `/shop` use React `<Navigate>` → returns 200 OK to Googlebot. Move to `.htaccess` so Hostinger issues real 301 headers.

**`public/.htaccess`** — add after line 32:
```apache
# 4b) Generic booking shortcuts -> homepage booking section
RewriteRule ^book/?$     /#home [R=301,L,NE]
RewriteRule ^booking/?$  /#home [R=301,L,NE]
RewriteRule ^shop/?$     / [R=301,L,NE]
```

**`src/App.tsx`** — remove the 3 `<Route>` definitions for `/book`, `/booking`, `/shop` (lines 208–214) and the surrounding comment block.

## Files Touched

1. New migration: drops + recreates `seo_fixes` and `bookings` SELECT policies
2. `public/.htaccess` — 3 new RewriteRules
3. `src/App.tsx` — remove 3 Navigate routes + comment cleanup

## Validation After Deploy

```
curl -I https://cabschennai.in/book      # expect 301 → /#home
curl -I https://cabschennai.in/booking   # expect 301 → /#home
curl -I https://cabschennai.in/shop      # expect 301 → /
```

In Lovable Cloud security panel, both findings should clear after the migration runs.
