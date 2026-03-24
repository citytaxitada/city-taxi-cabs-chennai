

# Resume TN Location Content Generation

## Current State
- 151 of 352 locations have content (43%)
- ~201 locations remaining
- Last session hit 402 (credits exhausted) during Karur district
- Uses `generate-location-content` edge function with Gemini API (free tier: 15 RPM, 1,500 RPD)

## Plan

Use `code--exec` with a Python script that:

1. **Query pending locations** from the database (locations missing content/FAQs/SEO)
2. **Call the edge function** for each location sequentially with 5-second delays between calls
3. **Generate 3 types per location**: content, FAQs, SEO metadata
4. **Stop on 402/429 errors** (quota exhausted) and report progress
5. **Log results** to stdout showing success/failure per location

The edge function already handles:
- Unique, E-E-A-T optimized content with district-specific context
- Location-type differentiation (District/Taluk/Town)
- International NRI targeting keywords
- FAQ deduplication
- Word count validation (700+ target)
- Content persistence to `tn_location_content`, `tn_location_faqs`, and `tn_locations` tables

### Script approach
- Use `psql` to get pending location IDs/names
- Use `curl` to invoke the edge function for each (content → FAQs → SEO)
- 5-second delay between calls to respect 15 RPM limit
- Exit gracefully on 402/429, printing summary

### Files modified
None — this is a runtime data task using existing infrastructure.

