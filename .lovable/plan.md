

# Switch to Lovable AI Gateway + Run All 7 Phases

## Credits Estimate

| Item | Count |
|------|-------|
| Locations | 352 |
| Calls per location | 3 (content + FAQs + SEO) |
| **Total API calls** | **1,056** |

Each call sends a large prompt (~1,500-3,000 tokens) and receives ~1,000-4,000 tokens back. Rough total: **~5-8M tokens** across all calls.

Lovable AI includes some free monthly usage. Beyond that, credits are usage-based (charged per token). Exact cost depends on your plan and current balance — check **Settings → Workspace → Usage** for your current credit status.

Using `google/gemini-3-flash-preview` (default, cheapest viable model) will minimize cost while maintaining quality.

## Implementation

### Step 1: Update Edge Function — Switch from Direct Gemini to Lovable AI Gateway

In `supabase/functions/generate-location-content/index.ts`:

- Replace the direct `generativelanguage.googleapis.com` call with `https://ai.gateway.lovable.dev/v1/chat/completions`
- Use `LOVABLE_API_KEY` (already available as a secret) instead of `GEMINI_API_KEY`
- Model: `google/gemini-3-flash-preview`
- Convert the single `contents` Gemini format to OpenAI-compatible `messages` format (system + user)
- Keep all existing error handling (rate limit, quota) but adapt status codes (429 → rate limit, 402 → payment required)
- No streaming needed — this is a non-streaming JSON response

### Step 2: No Other File Changes Needed

The `BulkContentGenerator.tsx` and `LocationsManager.tsx` already have the generation and publishing logic. The edge function is the only file that changes.

### Step 3: After Deployment — Run All 7 Phases

After the edge function is updated, I'll invoke it for all 352 locations (content + FAQs + SEO) in district batches with delays between calls to avoid rate limiting. Progress will be reported as each phase completes.

**Rate limit mitigation**: 2-3 second delay between calls, batch by district, pause on 429.

---

### File Modified

| File | Change |
|------|--------|
| `supabase/functions/generate-location-content/index.ts` | Replace Gemini direct API with Lovable AI Gateway |

