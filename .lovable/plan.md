
# Comprehensive SEO & Accessibility Fix Plan

## Issues Identified from Reports

### 1. Hreflang Duplicate Issue
**Current Problem**: `SEOHead.tsx` has many hreflang tags (22 tags), but `index.html` already has 3 hreflang tags (`en-IN`, `en`, `x-default`). This creates **duplicates** when the page renders because both are applied.

**Files Affected**:
- `index.html` (lines 7-9)
- `src/components/SEOHead.tsx` (lines 29, 60, 63)

**Fix**: Remove duplicate hreflang tags from `SEOHead.tsx` that are already in `index.html` OR consolidate all hreflang tags in one place (SEOHead.tsx) and remove from index.html.

---

### 2. Schema.org SpeakableSpecification Errors (from Screenshot image-75.png)
**Current Problem**: The speakable cssSelector in Index.tsx references:
- `h1` - May not find element depending on render timing
- `.hero-description` - Class exists in Hero.tsx line 240
- `#booking h2` - ID exists in Hero.tsx line 275, but selector format may be wrong

**File Affected**: `src/pages/Index.tsx` (line 282)

**Fix**: Update cssSelector to match actual DOM elements with correct selectors and add IDs where needed.

---

### 3. Contrast Ratio Issue (from Screenshot image-76.png)
**Current Problem**: "View Tariff" link uses `bg-muted text-muted-foreground` which has insufficient contrast ratio.

**File Affected**: `src/components/Hero.tsx` (lines 265-270)

**Fix**: Change from `bg-muted text-muted-foreground` to `bg-muted text-foreground` for better contrast.

---

### 4. Links Without Discernible Name (from Screenshot image-76.png)
**Current Problem**: `<a href="/auth">` in Header.tsx wraps a button but the link itself has no aria-label.

**File Affected**: `src/components/Header.tsx` (lines 164-169)

**Fix**: Add `aria-label="Admin login"` to the Link component.

---

### 5. Touch Targets Too Small (from Screenshot image-77.png)
**Current Problem**: Three elements have touch targets smaller than 48x48px:
1. Cookie consent close button
2. WhatsApp button (w-12 h-12 = 48px, but spacing may be the issue)
3. Call button

**Files Affected**:
- `src/components/CookieConsent.tsx`
- `src/components/FloatingButtons.tsx`

**Fix**: Ensure all touch targets are at least 48x48px with proper spacing between adjacent targets.

---

### 6. Reduce Unused JavaScript (from Screenshot image-78.png)
**Current Problem**: Large JavaScript bundles:
- charts-*.js (107.2 KiB, savings: 86.3 KiB)
- supabase-*.js (40.8 KiB, savings: 32.9 KiB)
- motion-*.js (36.3 KiB, savings: 27.0 KiB)
- ui-core-*.js (27.2 KiB, savings: 21.7 KiB)

**Current Status**: vite.config.ts already has code splitting configured. These are lazy-loaded chunks.

**Fix**: Ensure lazy loading is working correctly. Consider removing recharts from homepage if not used.

---

### 7. Reduce Unused CSS (from Screenshot image-78.png)
**Current Problem**: 15 KiB of unused CSS

**Fix**: This is from Tailwind CSS - ensure PurgeCSS is enabled (it is by default in Vite). Consider reviewing unused utility classes.

---

### 8. SEO Score 66% (from Screenshot image-79.png)
**Issues**:
- Meta information: 93% (Good)
- Page quality: 52% (Needs improvement)
- Page structure: 58% (Needs improvement)
- Link structure: 0% (Critical - SPA issue)
- External factors: 3% (Backlinks - requires manual action)

**Already Addressed**: noscript fallback in index.html provides static content for crawlers.

---

## Implementation Tasks

### Task 1: Fix Hreflang Duplicates
**File**: `src/components/SEOHead.tsx`

Remove duplicate entries that are already in index.html:
- Remove `en-IN` (line 29) - already in index.html
- Remove `en` (line 60) - already in index.html  
- Remove `x-default` (line 63) - already in index.html

Or alternatively, remove hreflang from index.html and keep all in SEOHead.tsx. The recommended approach is to keep them in SEOHead.tsx for consistency across all pages.

**Change**: Remove lines 7-9 from index.html since SEOHead.tsx handles hreflang for all pages dynamically.

---

### Task 2: Fix Schema.org SpeakableSpecification
**File**: `src/pages/Index.tsx` (line 282)

Change from:
```javascript
"cssSelector": ["h1", ".hero-description", "#booking h2"]
```

To:
```javascript
"cssSelector": [".hero-title", ".hero-description", ".booking-title"]
```

**Additional changes needed**:
- `src/components/Hero.tsx` (line 237): Add class `hero-title` to h1
- `src/components/Hero.tsx` (line 276): Add class `booking-title` to h2

---

### Task 3: Fix View Tariff Contrast
**File**: `src/components/Hero.tsx` (lines 265-270)

Change from:
```jsx
className="... bg-muted hover:bg-muted/80 text-muted-foreground ..."
```

To:
```jsx
className="... bg-muted hover:bg-muted/80 text-foreground ..."
```

---

### Task 4: Fix Link Without Discernible Name
**File**: `src/components/Header.tsx` (line 164)

Change from:
```jsx
<Link to="/auth">
```

To:
```jsx
<Link to="/auth" aria-label="Admin login page">
```

---

### Task 5: Fix Touch Target Spacing
**File**: `src/components/FloatingButtons.tsx`

Current buttons are w-12 h-12 (48px), which meets minimum. The issue is likely the spacing between adjacent buttons (bottom-24, bottom-40, bottom-72).

Current spacing:
- WhatsApp: bottom-24 (96px from bottom)
- Call: bottom-40 (160px from bottom)
- Translate: bottom-72 (288px from bottom)

Gap between WhatsApp (96px) and Call (160px) = 64px - 48px = 16px gap. This is sufficient.

The real issue may be the Cookie consent button. Check CookieConsent.tsx:
- Close button is `h-10 w-10` (40px) - needs to be 48px minimum

**Fix**: Change cookie consent close button to `h-12 w-12` (48px).

---

### Task 6: Chatbot AI Service Status
**Current Implementation**: Using Google Gemini API with user's own `GEMINI_API_KEY`. This has a free tier:
- 15 requests per minute
- 1 million tokens per day (Gemini 2.5 Flash)

**Status**: This is a good free solution. The chatbot will work within free tier limits.

**Voice Assistance**: Already using free browser-native Web Speech API and SpeechSynthesis API. No changes needed.

---

## Summary of Files to Modify

| File | Changes |
|------|---------|
| `index.html` | Remove hreflang lines 7-9 (duplicates) |
| `src/pages/Index.tsx` | Update speakable cssSelector (line 282) |
| `src/components/Hero.tsx` | Add hero-title class, booking-title class, fix View Tariff contrast |
| `src/components/Header.tsx` | Add aria-label to auth link (line 164) |
| `src/components/CookieConsent.tsx` | Increase close button size to 48px |

---

## No Code Changes Needed

1. **Voice Assistant**: Already free (Web Speech API)
2. **Chatbot**: Using Gemini free tier with user's API key
3. **JavaScript Bundles**: Already code-split in vite.config.ts
4. **Unused CSS**: Tailwind CSS purging is enabled by default

---

## User Action Required (Not Automatable)

1. **Backlinks (External factors: 3%)**: Requires manual submission to Google My Business, business directories, and content marketing
2. **Content freshness**: Update `index.html` date meta tags periodically
