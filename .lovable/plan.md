

## Implementation Plan: Fix Social Share Links, Booking Form Textarea, Invoice Redesign & Confirmation Modal Enhancements

This plan addresses all the identified issues across social sharing, booking form, invoice email design, and confirmation modal.

---

### Issue Summary

| Issue | Location | Problem | Solution |
|-------|----------|---------|----------|
| Wrong YouTube URL | PageStickyNav, SocialShare | Uses `@CityCabsChennai` | Update to `@taxitrends` |
| Wrong Instagram URL | PageStickyNav, SocialShare | Uses `cabschennai` | Update to `city_taxi_chennai` |
| Special Request textarea | BookingForm.tsx | Space typing not allowed (onChange strips spaces via `.trim()`) | Remove premature trimming in onChange |
| Invoice ugly design | send-invoice edge function | Plain text-like, no logo, no colors | Redesign with gradient header, City Cabs logo, colored sections |
| No route map in invoice | send-invoice edge function | Map section exists but may not render due to missing API key | Ensure map renders; add distance info prominently |
| Confirmation modal close button not visible | ConfirmationModal.tsx | Close button exists but may have styling issues | Improve visibility with contrast |
| Internal links missing | ConfirmationModal.tsx | Already present (lines 184-200) but need verification | Verify and enhance visibility |

---

### Part 1: Fix Social Share Links (YouTube & Instagram)

**Files to update:**
1. `src/components/PageStickyNav.tsx`
2. `src/components/SocialShare.tsx`
3. `src/components/Footer.tsx` (already correct for Instagram but YouTube needs update)

**Changes:**

| Platform | Current URL | Correct URL |
|----------|-------------|-------------|
| YouTube | `https://www.youtube.com/@CityCabsChennai` | `https://www.youtube.com/@taxitrends` |
| Instagram | `https://www.instagram.com/cabschennai` | `https://www.instagram.com/city_taxi_chennai/` |

**PageStickyNav.tsx (Lines 87-98):**
```typescript
// YouTube - Change from:
url: "https://www.youtube.com/@CityCabsChennai"
// To:
url: "https://www.youtube.com/@taxitrends"

// Instagram - Change from:
url: "https://www.instagram.com/cabschennai"
// To:
url: "https://www.instagram.com/city_taxi_chennai/"
```

**SocialShare.tsx (Lines 75-86):**
Same changes as above.

**Footer.tsx (Lines 79-83 Schema & Line 136-137):**
Update YouTube link from video URL to channel URL `https://www.youtube.com/@taxitrends`

---

### Part 2: Fix Special Request Textarea Space Issue

**File:** `src/components/booking/BookingForm.tsx`

**Problem (Lines 429-434):**
The onChange handler uses `.trim()` which removes leading/trailing spaces while typing, making it impossible to type spaces at the beginning or end of words properly.

```typescript
// Current problematic code:
onChange={(e) => {
  const flightMatch = notes.match(/Flight:\s*([A-Z0-9-]+)/i);
  const flightPart = flightMatch ? `Flight: ${flightMatch[1]}` : '';
  const newNotes = e.target.value.trim(); // <-- Problem: Trims while typing
  setNotes(flightPart && newNotes ? `${flightPart} | ${newNotes}` : flightPart || newNotes);
}}
```

**Solution:**
Remove `.trim()` from onChange. Only trim on final submission.

```typescript
// Fixed code:
onChange={(e) => {
  const flightMatch = notes.match(/Flight:\s*([A-Z0-9-]+)/i);
  const flightPart = flightMatch ? `Flight: ${flightMatch[1]}` : '';
  const newNotes = e.target.value; // <-- No trim during typing
  setNotes(flightPart ? `${flightPart} | ${newNotes}` : newNotes);
}}
```

---

### Part 3: Redesign Tax Invoice Email (Professional & Colorful)

**File:** `supabase/functions/send-invoice/index.ts`

**Current State (from screenshot):**
- Plain white background
- Simple emoji for logo (🚕)
- Basic text layout
- No City Cabs logo image
- Missing route map (API key issue)
- Dull, unprofessional appearance

**New Design Features:**

1. **Header with Gradient Background & Logo**
   - Blue to red gradient matching brand colors (#4285F4 to #EA4335)
   - City Cabs logo prominently displayed
   - Clean invoice title with white text

2. **Colorful Section Cards**
   - From/To details in styled cards with colored borders
   - Booking details in a blue-accented table
   - Fare breakdown with gradient header rows

3. **Route Map Section**
   - Prominent route map with Google Static Maps API
   - Distance and duration info highlighted
   - Blue bordered container

4. **Payment Status Badges**
   - Green badge for "PAID"
   - Amber badge for "PENDING"

5. **Professional Footer**
   - Terms & conditions
   - Thank you message with brand colors

**Key HTML/CSS Changes:**

```html
<!-- New header with logo and gradient -->
<div style="background: linear-gradient(135deg, #4285F4 0%, #EA4335 100%); padding: 30px; text-align: center; border-radius: 12px 12px 0 0;">
  <img src="https://cabschennai.in/city-cabs-logo-512.png" alt="City Cabs Chennai" width="80" height="80" style="border-radius: 10px; background: white; padding: 8px;" />
  <h1 style="color: white; margin: 15px 0 5px; font-size: 28px;">TAX INVOICE</h1>
  <p style="color: rgba(255,255,255,0.9); font-size: 14px;">Invoice #: ${booking.booking_reference}</p>
</div>

<!-- Colored booking details card -->
<div style="background: linear-gradient(135deg, #f8fafc, #e2e8f0); border-left: 4px solid #4285F4; padding: 20px; margin: 20px 0; border-radius: 8px;">
  ...booking details...
</div>

<!-- Route map with enhanced styling -->
<div style="border: 3px solid #4285F4; border-radius: 12px; padding: 15px; margin: 20px 0;">
  <h3 style="color: #4285F4; text-align: center; margin-bottom: 15px;">📍 Route Map</h3>
  <img src="${mapUrl}" alt="Route Map" style="width: 100%; border-radius: 8px;" />
  <div style="text-align: center; margin-top: 10px; background: #f0f9ff; padding: 10px; border-radius: 8px;">
    <strong>Distance:</strong> ${booking.distance_km} km
  </div>
</div>

<!-- Fare breakdown with gradient header -->
<table style="width: 100%; border-collapse: collapse;">
  <thead>
    <tr style="background: linear-gradient(135deg, #4285F4, #3b82f6);">
      <th style="color: white; padding: 12px; text-align: left;">Description</th>
      <th style="color: white; padding: 12px; text-align: right;">Amount (₹)</th>
    </tr>
  </thead>
  ...
</table>
```

---

### Part 4: Enhance Confirmation Modal

**File:** `src/components/booking/ConfirmationModal.tsx`

**Issues to Fix:**

1. **Close Button Visibility**
   - Current: `bg-background/80` may blend with white header
   - Fix: Add border and stronger contrast

2. **Internal Links**
   - Already present (lines 185-200)
   - Enhance visibility with better styling

**Changes:**

```typescript
// Improve close button visibility (Line 67-75)
<Button
  variant="ghost"
  size="icon"
  onClick={onClose}
  className="absolute right-3 top-3 z-10 h-10 w-10 rounded-full bg-gray-100 hover:bg-gray-200 border border-gray-300 shadow-sm"
>
  <X className="h-5 w-5 text-gray-600" />
  <span className="sr-only">Close</span>
</Button>

// Enhance internal links visibility (Lines 185-200)
<div className="flex flex-wrap justify-center gap-3 pt-3 border-t border-border/50 bg-muted/30 -mx-6 px-6 py-4">
  {navLinks.map((link, index) => (
    <Link 
      key={link.to}
      to={link.to} 
      onClick={onClose}
      className="text-sm text-primary hover:underline font-semibold px-3 py-1 bg-primary/10 rounded-full"
    >
      {link.label}
    </Link>
  ))}
</div>
```

---

### Part 5: Footer Social Links Consistency

**File:** `src/components/Footer.tsx`

**Current YouTube link (Line 136):** Links to a video, not the channel
```typescript
href="https://www.youtube.com/watch?v=KdbiEkFErcQ"
```

**Fix:**
```typescript
href="https://www.youtube.com/@taxitrends"
```

**Schema sameAs (Lines 79-83):**
```typescript
"sameAs": [
  "https://www.facebook.com/www.citytaxi.co.in/",
  "https://x.com/AirportTaxi_Cab",
  "https://www.instagram.com/city_taxi_chennai/",
  "https://www.linkedin.com/in/city-taxi-461053227/",
  "https://www.youtube.com/@taxitrends" // Add this
]
```

---

## Summary of Files to Modify

| File | Changes |
|------|---------|
| `src/components/PageStickyNav.tsx` | Update YouTube URL to `@taxitrends`, Instagram to `city_taxi_chennai` |
| `src/components/SocialShare.tsx` | Update YouTube URL to `@taxitrends`, Instagram to `city_taxi_chennai` |
| `src/components/Footer.tsx` | Update YouTube link to `@taxitrends`, update schema sameAs array |
| `src/components/booking/BookingForm.tsx` | Remove `.trim()` from Special Request textarea onChange |
| `src/components/booking/ConfirmationModal.tsx` | Improve close button visibility, enhance internal links styling |
| `supabase/functions/send-invoice/index.ts` | Complete redesign with gradient header, logo, colored sections, enhanced route map |

---

## Technical Implementation Order

1. **Social Links Fix** - Update all 3 files with correct URLs
2. **Textarea Fix** - Remove trim() from BookingForm
3. **Confirmation Modal** - Improve close button and links
4. **Invoice Redesign** - Complete HTML/CSS overhaul in edge function
5. **Deploy & Test** - Deploy edge function and test invoice email

---

## Invoice Redesign - Complete New Template

The invoice will be redesigned to match the professional look of the booking confirmation modal with:

- Gradient header (#4285F4 → #EA4335) with centered logo
- Card-based layout for From/To sections
- Blue-accented booking details table
- Prominent route map with distance highlight
- Colorful fare breakdown table with gradient header
- Payment status badges with appropriate colors
- Professional footer with brand consistency

