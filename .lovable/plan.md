

# Gemini Migration & Admin Dashboard Cleanup Implementation

## Summary
This implementation will:
1. Migrate the content generation edge function from Lovable AI Gateway to Google Gemini Free Tier API (using existing `GEMINI_API_KEY`)
2. Remove the duplicate Performance tab from Admin Dashboard
3. Consolidate SEO tools into a unified dashboard block
4. Consolidate Content Uniqueness Scanner into a compact block

---

## Phase 1: Migrate Edge Function to Gemini Free Tier

### File: `supabase/functions/generate-location-content/index.ts`

**Current Implementation (Lines 9, 440-453):**
```typescript
const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
// ...
const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
  headers: { 'Authorization': `Bearer ${LOVABLE_API_KEY}` },
  body: JSON.stringify({ model: 'google/gemini-2.5-flash', messages: [...] })
});
```

**New Implementation:**
```typescript
const GEMINI_API_KEY = Deno.env.get('GEMINI_API_KEY');
// ...
const response = await fetch(
  `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`,
  {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ role: 'user', parts: [{ text: systemPrompt + '\n\n' + userPrompt }] }],
      generationConfig: { temperature: 0.7, maxOutputTokens: 8192 }
    })
  }
);
```

**Response Parsing Changes:**
- Old: `aiResponse.choices?.[0]?.message?.content`
- New: `aiResponse.candidates?.[0]?.content?.parts?.[0]?.text`

**Error Handling Updates:**
- Remove 402 (Payment Required) error code handling
- Update rate limit handling for Gemini API format

---

## Phase 2: Remove Performance Tab from Admin Dashboard

### File: `src/pages/Admin.tsx`

**Changes:**
1. Remove the lazy import for PerformanceMonitor (line 22)
2. Remove Activity icon from imports if no longer needed
3. Change `TabsList` from 5 columns to 4 columns (line 322)
4. Remove the Performance `TabsTrigger` (lines 339-342)
5. Remove the Performance `TabsContent` (lines 393-409)

**Before:**
```tsx
<TabsList className="grid w-full grid-cols-5">
  ...
  <TabsTrigger value="performance">
    <Activity className="mr-2 h-4 w-4" />
    Performance
  </TabsTrigger>
</TabsList>
```

**After:**
```tsx
<TabsList className="grid w-full grid-cols-4">
  <TabsTrigger value="bookings">...</TabsTrigger>
  <TabsTrigger value="vehicles">...</TabsTrigger>
  <TabsTrigger value="locations">...</TabsTrigger>
  <TabsTrigger value="users">...</TabsTrigger>
</TabsList>
```

---

## Phase 3: Consolidate SEO Tools into Unified Block

### New File: `src/components/admin/SEODashboard.tsx`

**Unified component containing:**
- Overall SEO score display at top
- Tabbed interface for: Issues | Meta Tags | URL Analysis | Keywords
- Combined data from SEOValidator + URLIssuesTable + KeywordsAnalyzer
- Each section maintains its own refresh button

**Design:**
```
┌────────────────────────────────────────────────────────────┐
│ 🔍 SEO Dashboard                                 [Refresh] │
├────────────────────────────────────────────────────────────┤
│ Score: 85/100  │ 3 Errors │ 12 Warnings │ 5 Info          │
├────────────────────────────────────────────────────────────┤
│ [Issues] [Meta Tags] [URL Analysis] [Keywords]             │
├────────────────────────────────────────────────────────────┤
│                 (Active tab content)                       │
└────────────────────────────────────────────────────────────┘
```

### File: `src/pages/AdminSettings.tsx`

**Changes:**
1. Import new SEODashboard component
2. Remove individual imports for SEOValidator, URLIssuesTable, KeywordsAnalyzer
3. Replace lines 327-337 with single `<SEODashboard />` component

**Before (lines 327-337):**
```tsx
<SEOValidator />
<KeywordsAnalyzer />
<ContentUniquenessScanner />
<URLIssuesTable />
```

**After:**
```tsx
<SEODashboard />
<ContentUniquenessScanner />
```

---

## Phase 4: Consolidate Content Uniqueness Scanner

### File: `src/components/admin/ContentUniquenessScanner.tsx`

**Changes:**
- Make the component more compact by combining header stats with results
- Inline the "Content is 100% Unique!" badge into the card header when applicable
- Maintain refresh button within the component

**New compact layout:**
```
┌────────────────────────────────────────────────────────────┐
│ 📝 Content Uniqueness    ✅ 100% Unique!         [Refresh] │
├────────────────────────────────────────────────────────────┤
│ Total FAQs: 1,234  │ Unique: 1,234  │ Duplicates: 0       │
│                                                            │
│ (Duplicate listings if any, otherwise empty)               │
└────────────────────────────────────────────────────────────┘
```

---

## Files Summary

| File | Action | Description |
|------|--------|-------------|
| `supabase/functions/generate-location-content/index.ts` | Modify | Migrate from Lovable AI to Gemini Free Tier |
| `src/pages/Admin.tsx` | Modify | Remove Performance tab (keep 4 tabs) |
| `src/components/admin/SEODashboard.tsx` | Create | Unified SEO tools block |
| `src/pages/AdminSettings.tsx` | Modify | Use SEODashboard, remove separate components |
| `src/components/admin/ContentUniquenessScanner.tsx` | Modify | Make compact with inline results |

---

## Technical Notes

### Gemini Free Tier Limits
- 15 requests per minute (RPM)
- 1 million tokens per minute (TPM)
- 1,500 requests per day (RPD)

### Gemini API Request Format
```typescript
{
  contents: [
    { role: 'user', parts: [{ text: combinedPrompt }] }
  ],
  generationConfig: {
    temperature: 0.7,
    maxOutputTokens: 8192
  }
}
```

### Response Format
```typescript
const text = response.candidates?.[0]?.content?.parts?.[0]?.text;
```

