

# Use Lovable AI Gateway for Bulk Content Generation

## What's Happening Now
The edge function (`generate-location-content`) currently **prefers Gemini Direct API** (free tier: 15 RPM, 1,500 RPD) and only falls back to Lovable AI when Gemini is rate-limited. This is why generation keeps hitting daily limits after ~50 locations.

## The Fix
**Swap the priority**: Make Lovable AI Gateway the **primary** method, with Gemini as fallback. Lovable AI has higher rate limits and uses your workspace credits.

### Step 1: Update Edge Function
Modify `supabase/functions/generate-location-content/index.ts`:
- Change `USE_GEMINI_DIRECT` logic to prefer Lovable AI when `LOVABLE_API_KEY` is available
- Keep Gemini as fallback if Lovable AI fails
- No other changes needed — all prompts, DB persistence, and validation stay the same

### Step 2: Run Bulk Generation Script
Execute a Python script (`/tmp/bulk_gen_lovable.py`) that:
- Queries all locations with `content_word_count < 700` or `< 5` FAQs (~320 locations)
- Calls the updated edge function for each location (content + FAQs)
- 3-second delay between requests (20 RPM, respecting Lovable AI limits)
- Auto-stops on 429 (rate limit) or 402 (credits exhausted)
- Tracks progress for resuming

### Expected Results
- Much higher throughput than Gemini free tier
- ~100-150 locations per batch (depending on workspace credits)
- Same content quality — same prompts, same district-specific context

### Technical Detail
Single line change in edge function:
```typescript
// Before: const USE_GEMINI_DIRECT = !!GEMINI_API_KEY;
// After:  const USE_GEMINI_DIRECT = !LOVABLE_API_KEY && !!GEMINI_API_KEY;
```
This makes Lovable AI primary when available, Gemini fallback only.

