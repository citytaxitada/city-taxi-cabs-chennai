

# Resume TN Location Content Generation via Direct Gemini API

## Approach
Use `code--exec` with a Python script that calls the Gemini API directly using the `GEMINI_API_KEY` secret (already configured), bypassing the Lovable AI gateway entirely.

## Script Logic

1. **Query pending locations** via `psql` — find locations missing content, FAQs, or SEO metadata
2. **Call Gemini 2.5 Flash Lite directly** at `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent` with `GEMINI_API_KEY`
3. **Generate 3 types per location**: content items (airports, attractions, connectivity, landmarks), FAQs (8-10 unique), SEO metadata (title, description, hero)
4. **Insert directly into database** via `psql` — populate `tn_location_content`, `tn_location_faqs`, update `tn_locations` meta fields
5. **Rate limit**: 4-second delay between calls (Gemini free tier: 15 RPM)
6. **Auto-stop on 429/quota errors** — exit gracefully, report progress
7. **Batch of 5 locations** per run to stay within execution timeouts

## Content Quality
- District-specific context prompts (temple towns, industrial zones, hill stations)
- Location-type differentiation (District/Taluk/Town/Corporation)
- International NRI keyword targeting
- 700+ word count target
- FAQ deduplication against existing answers
- No template patterns or duplicate content

## Files Modified
None — runtime data task using direct Gemini API and psql.

