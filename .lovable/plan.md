

# Resume TN Location Content Generation — Batch 3

## Current State Check
First, query the database to determine exactly how many locations still need content, FAQs, and SEO metadata.

## Approach
Use `code--exec` with a Python script that:

1. **Queries pending locations** — cross-reference `tn_locations` with `tn_location_content`, `tn_location_faqs`, and missing `meta_title` to find gaps
2. **Calls Gemini 2.5 Flash Lite directly** at `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent` using the `GEMINI_API_KEY` secret
3. **Generates 3 types per location**: content items (airports, attractions, connectivity, landmarks — 700+ words), FAQs (8-10 unique), SEO metadata (title, description, hero)
4. **Inserts into database** via `psql` for `tn_location_content` and `tn_location_faqs`; uses Supabase insert tool for `tn_locations` meta updates
5. **Rate limit**: 5-second delay between API calls (15 RPM free tier)
6. **Auto-stop on 429/quota errors** — exit gracefully, report progress
7. **Batch of 5 locations** per execution to stay within timeouts
8. **Content type mapping** — map AI output types to valid DB values (temple, industrial, attraction, etc.)

## Content Quality (Enforced in Prompts)
- District-specific context (temple towns, industrial zones, hill stations, coastal areas)
- Location-type differentiation (District/Taluk/Town/Corporation)
- International NRI keyword targeting (airport transfer, pre-book taxi India)
- 700+ word count target per location
- FAQ deduplication against existing answers
- No template patterns or duplicate content

## Files Modified
None — runtime data task using direct Gemini API and psql/insert tools.

