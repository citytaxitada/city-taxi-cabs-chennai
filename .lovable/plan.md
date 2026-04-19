## Goal

Generate rich, unique content + FAQs + SEO for all Coimbatore district locations directly via script (bypassing the buggy UI), focused on **one-way drop taxi from Chennai**.

## Current State (verified from logs)

- `generate-location-content` edge function IS working (Valparai, Thondamuthur, Sulur, Pollachi, Mettupalayam, Coimbatore South all succeeded ~minutes ago)
- Lovable AI returns 402 (no credits) → auto-falls back to **Gemini Direct** which works fine
- So the engine works. The UI batch loop is just slow/fragile.

## Approach

Skip the UI. Use a direct Node script that:

1. Queries Supabase for all active Coimbatore-district locations missing quality content (< 700 words OR < 5 FAQs OR no meta_title)
2. For each location, calls the existing `generate-location-content` edge function 3× (content, faqs, seo) with `replaceExisting: true` for thin content
3. Adds a custom `extraContext` field to the prompt emphasizing: *"one-way drop taxi from Chennai to {location}, fixed fare, pay only one-side, no return charges"*
4. Throttles to 1 call / 4s to respect Gemini free tier (15 RPM)
5. Auto-publishes locations that hit ≥700 words + ≥5 FAQs + meta_title
6. Submits published URLs to IndexNow

## Edge function tweak (small)

Add an optional `extraContext` parameter to `generate-location-content` so the script can inject the "one-way drop from Chennai" angle without changing global prompts for other districts.

## Files Changed


| File                                                    | Change                                                                                                                                                                       |
| ------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `supabase/functions/generate-location-content/index.ts` | Accept optional `extraContext` body field, inject into system prompt                                                                                                         |
| `scripts/generate-coimbatore.mjs` (new)                 | Standalone script: queries Coimbatore locations needing work, calls edge function 3× per location with one-way-drop context, throttled, auto-publishes & submits to IndexNow |


## Execution Plan

After you approve:

1. Deploy edge function tweak
2. Run script — expect ~25-35 Coimbatore locations × 3 calls each ≈ 75-105 Gemini calls (well under 1500/day quota), total runtime ~7-10 minutes
3. Report: X generated, Y published, Z URLs submitted to IndexNow
4. Verify a sample location page renders the new content

## Expected Outcome

- All Coimbatore-district locations have 900+ unique words, 5+ FAQs, optimized meta tags
- Content angle prioritizes "one-way drop taxi to and from Chennai → {location}"
- Pages auto-published and submitted to Bing/Yandex via IndexNow
- No reliance on the buggy UI batch button