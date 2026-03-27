

# Resume TN Location Content Generation via Direct Gemini API

## Approach
Use `code--exec` with a Python script that calls the Gemini API directly (using the `GEMINI_API_KEY` secret from environment variables), bypassing the Lovable AI gateway entirely. This avoids the 402 credit limit issue.

## Script Logic

1. **Query pending locations** via `psql` — find locations missing content, FAQs, or SEO metadata by cross-referencing `tn_locations`, `tn_location_content`, and `tn_location_faqs`
2. **Call Gemini 2.5 Flash Lite directly** at `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent` with the `GEMINI_API_KEY`
3. **Generate 3 types per location**: content items, FAQs, SEO metadata — using district-specific context prompts matching the edge function's E-E-A-T standards
4. **Insert directly into database** via `psql` — populate `tn_location_content`, `tn_location_faqs`, and update `tn_locations` meta fields
5. **Rate limit compliance** — 4-second delay between calls (15 RPM free tier)
6. **Auto-stop on 429/quota errors** — exit gracefully and report progress
7. **Process in batches of 5** to stay within execution timeouts

## Content Quality Standards (Matching Edge Function)
- District-specific context (temple towns, industrial zones, hill stations, etc.)
- Location-type differentiation (District/Taluk/Town/Corporation)
- International NRI keyword targeting for global SEO
- 700+ word count target per location
- FAQ deduplication against existing answers
- No template patterns or duplicate content

## Files Modified
None — runtime data task using direct Gemini API and psql.

