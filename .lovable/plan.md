

# Rate Limit Error Handling & SEO Dashboard Verification Plan

## Summary
This plan addresses three items:
1. **Add improved toast notifications** for Gemini API rate limits during bulk content generation
2. **Verify SEO Dashboard functionality** - the tabs appear correctly implemented
3. **Test content generation** - requires manual verification after changes

---

## Part 1: Enhance Rate Limit Error Handling in BulkContentGenerator

### Current State
The `BulkContentGenerator.tsx` already has some rate limit handling (lines 251-264, 349-362):
- Detects 429 errors and `rate limit` in messages
- Shows a warning toast: "Rate limited. Waiting 30s..."
- Pauses and retries after 30 seconds

### Improvements Needed

#### File: `src/components/admin/BulkContentGenerator.tsx`

**Add dedicated rate limit toast with countdown (around line 352):**

Current:
```typescript
if (!result.success && result.shouldRetry) {
  toast.warning('Rate limited. Waiting 30s...');
  setRateLimitPaused(true);
  setRateLimitCountdown(30);
  pauseRef.current = true;
  await sleep(RATE_LIMIT_BACKOFF);
```

Enhanced:
```typescript
if (!result.success && result.shouldRetry) {
  toast.warning(
    'Gemini API rate limit reached (15 req/min). Auto-resuming in 30 seconds...', 
    { 
      duration: 5000,
      description: 'Free tier limit: 15 requests per minute, 1,500 per day'
    }
  );
  setRateLimitPaused(true);
  setRateLimitCountdown(30);
  pauseRef.current = true;
  await sleep(RATE_LIMIT_BACKOFF);
```

**Add quota exhaustion detection for daily limits:**

Add new error check in the catch block (around line 285):
```typescript
if (error.message?.toLowerCase().includes('quota') || 
    error.message?.toLowerCase().includes('resource_exhausted')) {
  abortRef.current = true;
  toast.error(
    'Gemini daily quota exhausted (1,500 requests). Try again tomorrow.', 
    { duration: 10000 }
  );
}
```

**Update the edge function response handling (around line 262):**
```typescript
if (data && data.success === false) {
  if (data.retryAfter || data.error?.toLowerCase().includes('rate limit')) {
    toast.warning(`Rate limit hit. Waiting ${data.retryAfter || 30}s...`);
    return { success: false, shouldRetry: true };
  }
  if (data.error?.toLowerCase().includes('quota') || 
      data.error?.toLowerCase().includes('resource_exhausted')) {
    throw new Error('Gemini daily quota exhausted');
  }
  throw new Error(data.error);
}
```

---

## Part 2: SEO Dashboard Verification

### Current Implementation Status

The SEO Dashboard (`src/components/admin/SEODashboard.tsx`) is correctly implemented with:

| Tab | Component | Status |
|-----|-----------|--------|
| SEO Issues | `SEOValidator` | Renders correctly with issue detection |
| URL Analysis | `URLIssuesTable` | Renders correctly with per-URL breakdown |
| Keywords | `KeywordsAnalyzer` | Renders correctly with keyword analysis |

**Structure is correct:**
- Uses Radix UI Tabs component
- Each tab has a `key={tabName-${refreshKey}}` for refresh functionality
- Refresh button increments `refreshKey` to force re-render of all tabs

**The SEO Dashboard is working correctly - no code changes needed.**

### Manual Testing Checklist
1. Navigate to `/admin/settings`
2. Scroll to "SEO Dashboard" card
3. Click each tab (SEO Issues, URL Analysis, Keywords)
4. Verify data loads in each tab
5. Click "Refresh All" button
6. Verify all tabs re-fetch data

---

## Part 3: Content Generation Testing

### Testing Steps (Manual)
1. Go to Admin Dashboard → Locations tab
2. Select one location with missing content
3. Click generate to test Gemini API integration
4. Verify:
   - Content generates successfully
   - No 402 errors (those were Lovable AI credits, now using Gemini)
   - Rate limit handling works if triggered

### Edge Function Status
The `generate-location-content` function has been updated to use Gemini directly:
- API endpoint: `generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash`
- Uses `GEMINI_API_KEY` secret (already configured)
- Returns proper 429 responses with `retryAfter` field

---

## Files to Modify

| File | Changes |
|------|---------|
| `src/components/admin/BulkContentGenerator.tsx` | Enhanced rate limit toasts with descriptions |

---

## Technical Notes

### Gemini Free Tier Limits
- **15 requests per minute (RPM)** - triggers 429 error
- **1 million tokens per minute (TPM)**
- **1,500 requests per day (RPD)** - triggers quota exhausted error

### Toast Improvements
Using Sonner's description field for additional context:
```typescript
toast.warning('Main message', { 
  description: 'Additional details',
  duration: 5000 
});
```

