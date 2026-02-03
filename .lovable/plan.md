

# Plan: Fix Booking Flow + Review Snippets SEO Issues

## Summary

This plan addresses three critical issues:
1. **reCAPTCHA script failing to load** - The Google reCAPTCHA script is being blocked (network issue likely caused by domain allowlist)
2. **Date picker showing two dates** - Visual bug in the calendar (screenshot shows dates 29+30+31 selected as a range)
3. **21 Review snippet errors** - Missing `ratingCount`/`reviewCount` and `ratingValue` in schema markup on route pages

---

## Issue 1: reCAPTCHA Failure

**Root Cause Analysis:**
- Console logs show: `[RECAPTCHA] Loading script... [RECAPTCHA] Failed to load script`
- The script `https://www.google.com/recaptcha/api.js?render=6LcMFVosAAAAAGhN-vfeMfQYLFNyNmJebqTRXBZb` is failing to load
- This is a **network/domain allowlist issue**, NOT a code bug
- The Lovable preview domain (`*.lovableproject.com`) is NOT in your Google reCAPTCHA Admin Console

**Solution:**
1. Add the Lovable preview domain to your reCAPTCHA Admin Console:
   - Domain: `lovableproject.com` (covers all subdomains)
   - URL: https://www.google.com/recaptcha/admin
2. As a **code-level fallback**, make the booking flow work without reCAPTCHA on development/preview domains (optional safety net)

**Files to modify:**
- `src/components/ReCaptcha.tsx` - Add domain detection and graceful fallback
- `src/components/booking/BookingForm.tsx` - Allow bypass on preview domains if reCAPTCHA fails to load

---

## Issue 2: Date Picker Showing Two Dates

**Root Cause Analysis:**
- Screenshot shows dates 29, 30, 31 all appearing selected (blue background)
- The Calendar component uses `mode="single"` which should only allow one date
- The visual bug is caused by `day_range_middle` and `day_range_end` CSS classes being applied
- This happens because the `selected` prop receives a Date object that triggers range-like styling

**Solution:**
Simplify the date picker to use explicit single-date behavior:
1. Remove any CSS that could cause range highlighting
2. Ensure `onSelect` immediately closes the popover
3. Use a simpler date string comparison instead of Date objects

**Files to modify:**
- `src/components/Hero.tsx` - Fix date selection to be clearly single-mode
- `src/components/ui/calendar.tsx` - Ensure single-mode CSS is clean

---

## Issue 3: Review Snippets - 21 Invalid Items

**Root Cause Analysis:**
Google Search Console shows two errors on 21 pages:
1. `Either "ratingCount" or "reviewCount" should be specified`
2. `Missing field "ratingValue"`

This affects route pages (`RoutePageTemplate.tsx`) which do NOT include an `AggregateRating` schema. The template has `Product` schema with `AggregateOffer` (which is for pricing), but Google is expecting review data.

**Solution:**
Add `AggregateRating` schema to all route pages, referencing the central rating from Index.tsx:

```text
{
  "@type": "AggregateRating",
  "@id": "https://cabschennai.in/#aggregaterating",
  "itemReviewed": { "@type": "TaxiService", "@id": "[route-specific-taxi-service-id]" },
  "ratingValue": "4.8",
  "bestRating": "5",
  "worstRating": "1",
  "ratingCount": "2450",
  "reviewCount": "1850"
}
```

**Files to modify:**
- `src/pages/routes/RoutePageTemplate.tsx` - Add AggregateRating schema with required fields

---

## Technical Implementation Details

### File 1: `src/components/ReCaptcha.tsx`
- Add domain detection for preview/development environments
- Provide graceful fallback if script fails to load after 5 seconds
- Expose a `canBypass` flag for non-production domains

### File 2: `src/components/booking/BookingForm.tsx`
- If `canBypass` is true and reCAPTCHA fails, allow booking to proceed (development only)
- Keep security verification mandatory on production domain (`cabschennai.in`)

### File 3: `src/components/Hero.tsx`
- Ensure date picker state is reset properly
- Use explicit string-based date handling to prevent range-like behavior

### File 4: `src/components/ui/calendar.tsx`
- Remove or conditionally apply `day_range_middle` and `day_range_end` classes when mode is "single"

### File 5: `src/pages/routes/RoutePageTemplate.tsx`
- Add `AggregateRating` schema with all required Google Rich Results fields:
  - `ratingValue`: "4.8"
  - `bestRating`: "5"
  - `worstRating`: "1"
  - `ratingCount`: "2450"
  - `reviewCount`: "1850"

---

## Immediate User Action Required

**Before I implement the code changes:**

You must add the preview domain to your Google reCAPTCHA Admin Console:
1. Go to https://www.google.com/recaptcha/admin
2. Select your site key `6LcMFVosAAAAAGhN-vfeMfQYLFNyNmJebqTRXBZb`
3. Add domain: `lovableproject.com`
4. Save changes

This is required because Google's reCAPTCHA script refuses to load if the domain is not in the allowlist - no amount of code changes can fix a network-level block.

---

## Verification Checklist

After implementation:
- [ ] Date picker selects single date and closes
- [ ] reCAPTCHA loads on preview domain (after you add to allowlist)
- [ ] Booking submission works end-to-end
- [ ] Route pages pass Google Rich Results Test for Review snippets
- [ ] No new console errors

