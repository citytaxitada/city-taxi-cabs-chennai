

## Implementation Plan: Google Analytics, reCAPTCHA Fix, Calendar Styling & UX Improvements

This plan addresses your multi-part request covering analytics integration, booking flow fixes, visual improvements, and spacing optimization.

---

### 1. Google Analytics for Ad Performance Tracking

**Goal:** Add tracking code `G-7RMK0VW792` without affecting page speed

**Approach:**
- Add the tracking script to `index.html` using the `defer` attribute and non-blocking loading pattern
- Place it alongside existing GA4 codes (G-D9J5PQYECS and G-3CNEFRGGR7)
- Use `preconnect` for Google Tag Manager domain if not already present

**File:** `index.html`

---

### 2. Fix reCAPTCHA Security Issue

**Problem:** Booking cannot complete due to reCAPTCHA verification failures. The current implementation:
- Uses a specific site key that may have domain restrictions
- In dev/preview domains, the bypass mode should allow bookings to proceed
- Backend has proper verification but frontend may not be handling edge cases

**Root Cause Analysis:**
Looking at the code, when reCAPTCHA verification fails or times out on preview domains, the `DEV_BYPASS_TOKEN` is sent to the backend. However, the backend (`verify-recaptcha` edge function) doesn't recognize this token and returns an error.

**Solution:**
1. Update the `verify-recaptcha` edge function to recognize `DEV_BYPASS_TOKEN` and return success for non-production domains
2. Add proper hostname validation to ensure bypass only works on preview/dev domains
3. Improve frontend error handling and user feedback

**Files:**
- `supabase/functions/verify-recaptcha/index.ts` - Add bypass token handling
- `src/components/ReCaptcha.tsx` - Improve error handling
- `src/components/booking/BookingForm.tsx` - Better error messages

---

### 3. Date Picker Current Date Styling

**Goal:** When a user selects another date, the current day indicator should appear faded

**Current State:** The calendar shows `day_today` with `bg-accent text-accent-foreground` styling regardless of selection state

**Solution:**
Update the `Calendar` component to apply a faded style to today's date when a different date is selected. This requires checking if there's a selected value and if it differs from today.

**File:** `src/components/ui/calendar.tsx`

**Change:** Modify `day_today` styling to be conditional:
- When today IS selected: full accent colors
- When another date is selected: faded/muted version (e.g., `opacity-50` or lighter background)

---

### 4. Invoice Section Location

The invoice functionality is located in the **Admin Dashboard** under the booking details:

1. Go to `/admin` (Admin Dashboard)
2. Navigate to **Bookings** tab
3. Click the **Edit** (pencil icon) on any booking
4. In the booking details dialog, you'll find the **Notifications** section at the bottom
5. The "Send Tax Invoice" checkbox is there
6. **Auto-Invoice:** When a booking status is set to "Completed" AND payment status is "Paid", the invoice is automatically sent

---

### 5. Reduce Unwanted Blank Space Across Pages

**Problem:** Excessive spacing around:
- Breadcrumbs
- Timestamp badges
- Headings
- Social share icons

**Analysis of Current Spacing:**
- `Index.tsx`: Breadcrumb has `pt-20 pb-2`, Timestamp has `pb-2` with centered flex
- `About.tsx`: Breadcrumb has `pt-20 pb-4`, Timestamp has `pt-2 pb-4`
- `Contact.tsx`: Breadcrumb has `pt-20 pb-4`, Timestamp has `pt-2 pb-4`
- `ServicesPage.tsx`: Hero section has `py-16 md:py-24`, then breadcrumb with `py-4`, social share with `py-4`
- `Tariff.tsx`: Similar pattern with `pt-20 pb-4` for breadcrumb

**Proposed Changes:**
Standardize and tighten spacing across all pages:

| Element | Current | Proposed |
|---------|---------|----------|
| Breadcrumb container | `pt-20 pb-4` | `pt-18 pb-1` |
| Timestamp wrapper | `pt-2 pb-4` | `pb-2` (remove top padding) |
| Social Share | `py-4` | `py-2` |
| Section padding (hero/content) | `py-16` | `py-10 md:py-12` |

**Files to Update:**
- `src/pages/Index.tsx`
- `src/pages/About.tsx`
- `src/pages/Contact.tsx`
- `src/pages/ServicesPage.tsx`
- `src/pages/Tariff.tsx`
- `src/pages/FAQPage.tsx`
- `src/pages/TermsConditions.tsx`
- `src/pages/PrivacyPolicy.tsx`
- `src/pages/RefundPolicy.tsx`
- `src/pages/CancellationPolicy.tsx`
- (And other similar page files)

**SocialShare Component:**
- `src/components/SocialShare.tsx` - Reduce `py-4` to `py-2`

---

## Summary of Changes

| Task | Files | Priority |
|------|-------|----------|
| Add GA tracking code | `index.html` | High |
| Fix reCAPTCHA bypass | `verify-recaptcha/index.ts`, `ReCaptcha.tsx`, `BookingForm.tsx` | Critical |
| Date picker today styling | `calendar.tsx` | Medium |
| Reduce page spacing | ~15+ page files, `SocialShare.tsx` | High |

---

## Technical Details

### reCAPTCHA Bypass Fix (Critical)

The edge function will be updated to:

```typescript
// Check for development bypass token
if (token === "DEV_BYPASS_TOKEN") {
  const hostname = req.headers.get('host') || '';
  const isProductionDomain = hostname.includes('cabschennai.in');
  
  if (!isProductionDomain) {
    console.log('🔓 [RECAPTCHA] Dev bypass accepted for:', hostname);
    return new Response(
      JSON.stringify({ success: true, score: 1.0, bypass: true }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
}
```

### Calendar Today Styling Fix

The calendar will check if selected date differs from today and apply conditional styling:

```typescript
day_today: cn(
  "bg-accent text-accent-foreground",
  // When selected and not today, fade today's indicator
  props.selected && !isToday(props.selected as Date) && "bg-accent/30 text-accent-foreground/60"
),
```

This plan ensures smooth booking flow, proper analytics tracking, and improved UX with tighter, more professional spacing throughout the site.

