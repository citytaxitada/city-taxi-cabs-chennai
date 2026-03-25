

# Resume TN Location Content Generation

## Current State Check Needed
First, I'll query the database to determine exactly how many locations still need content, FAQs, and SEO metadata generated.

## Plan

Use `code--exec` with a bash script that:

1. **Query pending locations** — identify locations missing content/FAQs/SEO from `tn_locations`, `tn_location_content`, and `tn_location_faqs` tables
2. **Sequential generation** — invoke the `generate-location-content` edge function for each pending location with 3 call types: `content`, `faqs`, `seo`
3. **Rate limit compliance** — 5-second delay between calls (15 RPM Gemini free tier)
4. **Auto-stop on quota exhaustion** — exit gracefully on 402/429 errors and report progress
5. **Progress logging** — print success/failure per location to stdout

The existing edge function already enforces:
- E-E-A-T optimized, unique content with district-specific context
- Location-type differentiation (District/Taluk/Town)
- International NRI keyword targeting
- FAQ deduplication and 700+ word count validation
- Persistence to `tn_location_content`, `tn_location_faqs`, `tn_locations`

### Files modified
None — runtime data task using existing infrastructure.

